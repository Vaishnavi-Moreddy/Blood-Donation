const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Hospital = require('./models/Hospital');
const BloodRequest = require('./models/BloodRequest');
const BloodInventory = require('./models/BloodInventory');
const DonationHistory = require('./models/DonationHistory');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://bushrafarhinshaik_db_user:Sp8aj5ue6wIYOM3t@cluster0.r8dy7ib.mongodb.net/?appName=Cluster0');
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Hospital.deleteMany({});
    await BloodRequest.deleteMany({});
    await BloodInventory.deleteMany({});
    await DonationHistory.deleteMany({});

    console.log('Existing data cleared');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = new User({
      name: 'System Admin',
      email: 'admin@blooddonation.com',
      password: adminPassword,
      role: 'admin',
      phone: '+1234567890',
      location: 'System Admin',
      isApproved: true
    });
    await admin.save();
    console.log('Admin user created');

    // Create hospitals (10)
    const hospitals = [];
    const hospitalData = [
      { name: 'City General Hospital', address: '123 Main St, City, State', location: 'City Center', lat: 40.7128, lng: -74.0060, contact: '+1234567891', email: 'info@citygeneral.com' },
      { name: 'Metro Medical Center', address: '456 Health Ave, Metro, State', location: 'Metro District', lat: 34.0522, lng: -118.2437, contact: '+1234567892', email: 'contact@metromedical.com' },
      { name: 'Regional Hospital', address: '789 Care Blvd, Region, State', location: 'Regional Area', lat: 41.8781, lng: -87.6298, contact: '+1234567893', email: 'info@regionalhospital.com' },
      { name: 'Community Health Center', address: '321 Wellness Dr, Community, State', location: 'Community Zone', lat: 29.7604, lng: -95.3698, contact: '+1234567894', email: 'contact@communityhealth.com' },
      { name: 'St. Mary\'s Hospital', address: '654 Faith St, Saint City, State', location: 'Saint District', lat: 33.4484, lng: -112.0740, contact: '+1234567895', email: 'info@stmarys.com' },
      { name: 'University Medical Center', address: '987 Education Ave, University, State', location: 'University Area', lat: 32.7767, lng: -96.7970, contact: '+1234567896', email: 'contact@universitymed.com' },
      { name: 'Children\'s Hospital', address: '147 Kids Way, Child City, State', location: 'Children\'s District', lat: 37.7749, lng: -122.4194, contact: '+1234567897', email: 'info@childrenshospital.com' },
      { name: 'Veterans Medical Center', address: '258 Hero Blvd, Veteran City, State', location: 'Veteran District', lat: 39.7392, lng: -104.9903, contact: '+1234567898', email: 'contact@veteransmed.com' },
      { name: 'Emergency Care Hospital', address: '369 Urgent St, Emergency City, State', location: 'Emergency Zone', lat: 25.7617, lng: -80.1918, contact: '+1234567899', email: 'info@emergencycare.com' },
      { name: 'Specialty Care Center', address: '741 Expert Ave, Specialty City, State', location: 'Specialty District', lat: 47.6062, lng: -122.3321, contact: '+1234567800', email: 'contact@specialtycare.com' }
    ];

    for (const data of hospitalData) {
      const hospital = new Hospital({
        name: data.name,
        address: data.address,
        location: data.location,
        latitude: data.lat,
        longitude: data.lng,
        contactNumber: data.contact,
        email: data.email,
        isApproved: true
      });
      hospitals.push(await hospital.save());
    }
    console.log('10 hospitals created');

    // Create donors (50)
    const donors = [];
    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const donorNames = [
      'John Smith', 'Emma Johnson', 'Michael Brown', 'Olivia Davis', 'William Wilson',
      'Sophia Martinez', 'James Anderson', 'Isabella Garcia', 'Benjamin Thomas', 'Mia Rodriguez',
      'Lucas Jackson', 'Charlotte White', 'Henry Harris', 'Amelia Clark', 'Alexander Lewis',
      'Harper Robinson', 'Daniel Walker', 'Evelyn Hall', 'Matthew Young', 'Abigail King',
      'Jackson Wright', 'Emily Lopez', 'Sebastian Hill', 'Elizabeth Green', 'Aiden Adams',
      'Sofia Baker', 'Carter Gonzalez', 'Avery Nelson', 'Jayden Carter', 'Scarlett Mitchell',
      'Grayson Perez', 'Victoria Roberts', 'Leo Turner', 'Aria Phillips', 'Julian Campbell',
      'Hannah Parker', 'Levi Evans', 'Chloe Edwards', 'Jack Collins', 'Penelope Stewart',
      'Owen Sanchez', 'Nora Morris', 'Wyatt Rogers', 'Madison Reed', 'Luke Cook',
      'Lily Morgan', 'Dylan Bell', 'Zoey Murphy', 'Lincoln Bailey', 'Mila Rivera'
    ];

    for (let i = 0; i < 50; i++) {
      const password = await bcrypt.hash('donor123', 10);
      const donor = new User({
        name: donorNames[i],
        email: `donor${i + 1}@example.com`,
        password: password,
        role: 'donor',
        bloodGroup: bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
        phone: `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`,
        location: `Location ${i + 1}`,
        latitude: 40.7128 + (Math.random() - 0.5) * 10,
        longitude: -74.0060 + (Math.random() - 0.5) * 10,
        availability: Math.random() > 0.3,
        totalDonations: Math.floor(Math.random() * 10),
        lastDonationDate: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000) : null
      });
      donors.push(await donor.save());
    }
    console.log('50 donors created');

    // Create blood inventory for hospitals
    for (const hospital of hospitals) {
      for (const bloodGroup of bloodGroups) {
        const inventory = new BloodInventory({
          hospitalId: hospital._id,
          bloodGroup: bloodGroup,
          unitsAvailable: Math.floor(Math.random() * 20) + 1,
          lastUpdated: new Date()
        });
        await inventory.save();
      }
    }
    console.log('Blood inventory created for all hospitals');

    // Create blood requests (30)
    const urgencyLevels = ['low', 'medium', 'high', 'critical'];
    const statuses = ['pending', 'accepted', 'completed'];
    const patientNames = [
      'Alice Johnson', 'Bob Smith', 'Carol Williams', 'David Brown', 'Eva Davis',
      'Frank Miller', 'Grace Wilson', 'Henry Moore', 'Ivy Taylor', 'Jack Anderson',
      'Kate Thomas', 'Liam Jackson', 'Maya White', 'Noah Harris', 'Olivia Martin',
      'Peter Thompson', 'Quinn Garcia', 'Ryan Martinez', 'Sara Robinson', 'Tom Clark',
      'Uma Lewis', 'Victor Lee', 'Wendy Walker', 'Xavier Hall', 'Yara Young',
      'Zach King', 'Anna Wright', 'Brian Lopez', 'Cathy Hill', 'Dean Green'
    ];

    for (let i = 0; i < 30; i++) {
      const hospital = hospitals[Math.floor(Math.random() * hospitals.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const request = new BloodRequest({
        patientName: patientNames[i],
        bloodGroup: bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
        unitsRequired: Math.floor(Math.random() * 5) + 1,
        hospitalId: hospital._id,
        location: hospital.location,
        latitude: hospital.latitude,
        longitude: hospital.longitude,
        urgencyLevel: urgencyLevels[Math.floor(Math.random() * urgencyLevels.length)],
        status: status,
        requestedBy: admin._id,
        acceptedBy: status !== 'pending' ? donors[Math.floor(Math.random() * donors.length)]._id : null,
        completedAt: status === 'completed' ? new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) : null,
        notes: `Urgent blood requirement for ${patientNames[i]}`
      });
      await request.save();
    }
    console.log('30 blood requests created');

    // Create donation history (100 records)
    for (let i = 0; i < 100; i++) {
      const donor = donors[Math.floor(Math.random() * donors.length)];
      const hospital = hospitals[Math.floor(Math.random() * hospitals.length)];
      const donation = new DonationHistory({
        donorId: donor._id,
        hospitalId: hospital._id,
        bloodGroup: donor.bloodGroup,
        unitsDonated: 1,
        donationDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
        status: 'completed',
        notes: 'Regular blood donation'
      });
      await donation.save();
    }
    console.log('100 donation history records created');

    console.log('Database seeded successfully!');
    console.log('Admin login: admin@blooddonation.com / admin123');
    console.log('Donor login: donor1@example.com / donor123');

  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => {
  seedData();
});