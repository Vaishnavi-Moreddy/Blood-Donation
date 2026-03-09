const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');
const User = require('./models/User');
const BloodRequest = require('./models/BloodRequest');
const DonationHistory = require('./models/DonationHistory');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://bushrafarhinshaik_db_user:Sp8aj5ue6wIYOM3t@cluster0.r8dy7ib.mongodb.net/?appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Join user-specific room
  socket.on('join', (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined room`);
  });

  // Handle blood request creation
  socket.on('newBloodRequest', async (requestData) => {
    try {
      // Notify nearby donors
      const nearbyDonors = await User.find({
        role: 'donor',
        bloodGroup: requestData.bloodGroup,
        availability: true,
        latitude: { $exists: true },
        longitude: { $exists: true }
      });

      nearbyDonors.forEach(donor => {
        io.to(donor._id.toString()).emit('bloodRequestAlert', {
          message: `Urgent ${requestData.bloodGroup} blood needed at ${requestData.location}`,
          requestId: requestData._id,
          urgencyLevel: requestData.urgencyLevel
        });
      });
    } catch (error) {
      console.error('Error handling new blood request:', error);
    }
  });

  // Handle donation completion
  socket.on('donationCompleted', async (donationData) => {
    try {
      // Update donor's donation count
      await User.findByIdAndUpdate(donationData.donorId, {
        $inc: { totalDonations: 1 },
        lastDonationDate: new Date()
      });

      // Notify hospital admin
      io.to(donationData.hospitalId).emit('donationUpdate', {
        message: `New donation completed by ${donationData.donorName}`,
        bloodGroup: donationData.bloodGroup,
        units: donationData.units
      });

      // Broadcast to all connected clients for real-time dashboard updates
      io.emit('dashboardUpdate', {
        type: 'donation',
        hospitalId: donationData.hospitalId,
        bloodGroup: donationData.bloodGroup
      });
    } catch (error) {
      console.error('Error handling donation completion:', error);
    }
  });

  // Handle blood request status updates
  socket.on('requestStatusUpdate', async (updateData) => {
    try {
      io.emit('dashboardUpdate', {
        type: 'request',
        requestId: updateData.requestId,
        status: updateData.status,
        hospitalId: updateData.hospitalId
      });
    } catch (error) {
      console.error('Error handling request status update:', error);
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/donors', require('./routes/donors'));
app.use('/api/hospitals', require('./routes/hospitals'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/blood-requests', require('./routes/bloodRequests'));
app.use('/api/inventory', require('./routes/inventory'));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Export io for use in routes
module.exports = { io };