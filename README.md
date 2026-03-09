# Blood Donation Management System

A comprehensive, production-ready MERN stack application for managing blood donations, connecting donors, hospitals, and recipients with real-time features and advanced analytics.

## 🚀 Features

### Core Features
- **Multi-Role Authentication**: JWT-based authentication with role-based access (Donor, Hospital, Admin)
- **Real-Time Notifications**: Socket.io-powered instant alerts for blood requests and donations
- **Google Maps Integration**: Location-based donor search and hospital mapping
- **Comprehensive Dashboards**: Dynamic analytics with charts and real-time updates
- **Blood Inventory Management**: Hospital-specific blood stock tracking by blood group
- **Smart Donor Matching**: Location-aware donor search with availability status

### Advanced Features
- **Real-Time Dashboard Updates**: Live statistics and activity feeds
- **Interactive Maps**: Visual donor and hospital location mapping
- **Analytics & Charts**: Blood group distribution, monthly trends, request status analytics
- **Emergency Alerts**: Instant notifications for critical blood needs
- **Donation History Tracking**: Complete donor contribution records
- **Hospital Approval System**: Admin-controlled hospital onboarding
- **Responsive Design**: Mobile-first design with Tailwind CSS

## 🛠 Tech Stack

### Frontend
- **React.js** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Chart.js** for analytics visualization
- **Google Maps React** for location services
- **Socket.io Client** for real-time communication
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **Socket.io** for real-time features
- **JWT** for authentication
- **bcrypt** for password hashing
- **express-validator** for input validation

### DevOps & Tools
- **Vite** for frontend build tooling
- **ESLint** for code linting
- **MongoDB Atlas** for cloud database
- **Vercel/Render** for deployment

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account or local MongoDB
- npm or yarn package manager
- Google Maps API key (for map features)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd blood-donation-management-system
```

### 2. Environment Setup

#### Backend Environment Variables
Create `.env` file in `backend/` directory:
```env
MONGO_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/blood_donation?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-here
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
PORT=5000
NODE_ENV=development
```

#### Frontend Environment Variables
Create `.env` file in `frontend/` directory:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

### 3. Database Seeding

Populate the database with demo data:
```bash
cd backend
npm install
node seed.js
```

This creates:
- 1 Admin user (admin@blooddonation.com / admin123)
- 50 Donors (donor1@example.com to donor50@example.com / donor123)
- 10 Hospitals with approval status
- 30 Blood requests with various statuses
- 100 Donation history records
- Blood inventory for all hospitals

### 4. Installation & Running

#### Backend
```bash
cd backend
npm install
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

### 5. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Admin Login**: admin@blooddonation.com / admin123
- **Donor Login**: donor1@example.com / donor123

## 📊 Dashboard Features

### Admin Dashboard
- **Real-Time Metrics**: Live donor, hospital, and request counts
- **Interactive Charts**:
  - Blood group distribution (Doughnut chart)
  - Monthly donation trends (Line chart)
  - Request status overview (Bar chart)
- **Activity Feed**: Real-time donation and request activities
- **User Management**: Hospital approval system
- **Connection Status**: Socket.io connection monitoring

### Hospital Dashboard
- **Blood Inventory Management**: Stock levels by blood group
- **Active Requests**: Current blood requests with status
- **Donation History**: Hospital-specific donation records
- **Quick Request Creation**: Emergency blood request forms

### Donor Dashboard
- **Profile Management**: Update availability and contact info
- **Nearby Requests**: Location-based blood request alerts
- **Donation History**: Personal contribution tracking
- **Real-Time Alerts**: Instant notifications for matching requests

## 🗺️ Google Maps Integration

### Features
- **Donor Search Map**: Visual donor locations with blood group markers
- **Hospital Mapping**: Hospital locations with contact information
- **Geolocation**: Automatic location detection for better matching
- **Interactive Markers**: Click markers for detailed donor/hospital info

### Setup
1. Get Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Enable Maps JavaScript API
3. Add API key to environment variables
4. Maps will automatically load with donor search results

## 🔄 Real-Time Features

### Socket.io Events
- **Blood Request Alerts**: Instant notifications to nearby donors
- **Donation Completions**: Real-time updates to hospital dashboards
- **Dashboard Updates**: Live statistics refresh
- **Connection Status**: Real-time connection monitoring

### Real-Time Notifications
- Emergency blood requests
- Donation confirmations
- Hospital approvals
- System announcements

## 📈 Analytics & Reporting

### Available Metrics
- Total donors, hospitals, and requests
- Blood group distribution statistics
- Monthly donation trends
- Request fulfillment rates
- Hospital performance metrics
- Donor contribution analytics

### Chart Types
- **Bar Charts**: Request status distribution
- **Line Charts**: Monthly donation trends
- **Doughnut Charts**: Blood group availability
- **Area Charts**: Historical data visualization

## 🚀 Deployment

### Backend Deployment (Render)

1. **Create Render Account**: Sign up at [render.com](https://render.com)

2. **Connect Repository**:
   - New → Web Service
   - Connect your GitHub repository
   - Set build settings:
     ```
     Build Command: npm install
     Start Command: npm start
     ```

3. **Environment Variables**:
   - Add all environment variables from `.env`
   - Set `NODE_ENV=production`

4. **Database**:
   - Use MongoDB Atlas for production
   - Update `MONGO_URI` with production connection string

### Frontend Deployment (Vercel)

1. **Create Vercel Account**: Sign up at [vercel.com](https://vercel.com)

2. **Deploy**:
   ```bash
   cd frontend
   npm install -g vercel
   vercel --prod
   ```

3. **Environment Variables**:
   - Set `VITE_API_URL` to your Render backend URL
   - Add Google Maps API key

### Production Checklist

- [ ] Update MongoDB URI to production cluster
- [ ] Set strong JWT secret
- [ ] Configure email service for notifications
- [ ] Enable Google Maps API for production
- [ ] Set up monitoring and logging
- [ ] Configure CORS for production domain
- [ ] Set up SSL certificates
- [ ] Configure rate limiting
- [ ] Set up backup strategies

## 📡 API Documentation

### Authentication Endpoints
```
POST /api/auth/register  - User registration
POST /api/auth/login     - User login
GET  /api/auth/profile   - Get user profile
```

### Donor Endpoints
```
GET    /api/donors/profile           - Get donor profile
PUT    /api/donors/profile           - Update donor profile
GET    /api/donors/requests          - Get nearby requests
PUT    /api/donors/requests/:id/accept - Accept blood request
GET    /api/donors/search            - Search donors (location-based)
```

### Hospital Endpoints
```
POST   /api/hospitals/requests       - Create blood request
GET    /api/hospitals/requests       - Get hospital requests
PUT    /api/hospitals/inventory      - Update blood inventory
GET    /api/hospitals/inventory      - Get blood inventory
GET    /api/hospitals/dashboard      - Hospital dashboard data
```

### Admin Endpoints
```
GET    /api/admin/users              - Get all users
PUT    /api/admin/users/:id/approve  - Approve hospital
GET    /api/admin/analytics          - Get analytics data
GET    /api/admin/recent-activity    - Get recent activities
GET    /api/admin/dashboard-stats    - Get dashboard statistics
```

### Blood Request Endpoints
```
GET    /api/blood-requests            - Get all requests
POST   /api/blood-requests            - Create new request
PUT    /api/blood-requests/:id        - Update request
GET    /api/blood-requests/search-donors - Search compatible donors
```

## 🗃️ Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: ['donor', 'hospital', 'admin'],
  bloodGroup: String (optional for donors),
  phone: String,
  location: String,
  latitude: Number,
  longitude: Number,
  availability: Boolean,
  isApproved: Boolean,
  totalDonations: Number,
  lastDonationDate: Date
}
```

### Hospital Model
```javascript
{
  name: String,
  address: String,
  location: String,
  latitude: Number,
  longitude: Number,
  contactNumber: String,
  email: String,
  isApproved: Boolean,
  totalRequests: Number,
  totalDonations: Number
}
```

### BloodRequest Model
```javascript
{
  patientName: String,
  bloodGroup: String,
  unitsRequired: Number,
  hospitalId: ObjectId (ref: Hospital),
  location: String,
  latitude: Number,
  longitude: Number,
  urgencyLevel: ['low', 'medium', 'high', 'critical'],
  status: ['pending', 'accepted', 'completed', 'cancelled'],
  requestedBy: ObjectId (ref: User),
  acceptedBy: ObjectId (ref: User),
  completedAt: Date,
  notes: String
}
```

### BloodInventory Model
```javascript
{
  hospitalId: ObjectId (ref: Hospital),
  bloodGroup: String,
  unitsAvailable: Number,
  lastUpdated: Date
}
```

### DonationHistory Model
```javascript
{
  donorId: ObjectId (ref: User),
  hospitalId: ObjectId (ref: Hospital),
  bloodGroup: String,
  unitsDonated: Number,
  donationDate: Date,
  status: ['completed', 'pending', 'cancelled'],
  notes: String
}
```

## 🔧 Development

### Available Scripts

#### Backend
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
npm test         # Run tests
npm run lint     # Run ESLint
```

#### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Code Quality
- **ESLint**: Configured for both frontend and backend
- **Prettier**: Code formatting (optional)
- **TypeScript**: Strict type checking enabled

### Testing
```bash
# Backend tests
cd backend
npm test

# Frontend tests (if implemented)
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

### Development Guidelines
- Follow existing code style and patterns
- Add TypeScript types for new features
- Update documentation for API changes
- Test new features thoroughly
- Ensure responsive design on mobile devices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React and Node.js communities
- MongoDB for the excellent database
- Tailwind CSS for the beautiful styling
- All contributors and donors who make this possible

## 📞 Support

For support, email support@blooddonation.com or create an issue in the repository.

---

**Made with ❤️ for saving lives through efficient blood donation management**