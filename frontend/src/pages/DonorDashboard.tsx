import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { Heart, Users, Droplet, MapPin, Bell, Activity } from 'lucide-react';

interface BloodRequest {
  _id: string;
  patientName: string;
  bloodGroup: string;
  unitsRequired: number;
  location: string;
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  status: string;
  requestedBy: { name: string };
  createdAt: string;
}

interface DonorStats {
  totalDonations: number;
  availableRequests: number;
  lastDonationDate?: string;
}

export default function DonorDashboard() {
  const { user, token } = useAuth();
  const { notifications } = useSocket();
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [stats, setStats] = useState<DonorStats>({
    totalDonations: 0,
    availableRequests: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && token) {
      fetchNearbyRequests();
      fetchUserStats();
    }
  }, [user, token]);

  const fetchNearbyRequests = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/donors/requests?location=${user?.location || ''}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      setRequests(data);
      setStats(prev => ({ ...prev, availableRequests: data.length }));
    } catch (err) {
      console.error('Error fetching requests:', err);
      setError('Failed to load nearby requests');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserStats = async () => {
    if (!token || !user) return;
    try {
      const res = await fetch('http://localhost:5000/api/donors/profile', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const userData = await res.json();
      setStats(prev => ({
        ...prev,
        totalDonations: userData.totalDonations || 0,
        lastDonationDate: userData.lastDonationDate
      }));
    } catch (err) {
      console.error('Error fetching user stats:', err);
    }
  };

  const acceptRequest = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`http://localhost:5000/api/donors/requests/${id}/accept`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      // Update the request status locally
      setRequests(prev => prev.map(req =>
        req._id === id ? { ...req, status: 'accepted' } : req
      ));

      // Refresh data
      fetchNearbyRequests();
    } catch (err) {
      console.error('Error accepting request:', err);
      setError('Failed to accept request');
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Activity className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-600">Please log in to view your dashboard</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user.name}!</h1>
            <p className="text-gray-600">Blood Group: <span className="font-semibold text-red-600">{user.bloodGroup}</span></p>
          </div>
          <div className="text-right">
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              user.availability ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
            }`}>
              <div className={`w-2 h-2 rounded-full mr-2 ${user.availability ? 'bg-green-500' : 'bg-gray-500'}`}></div>
              {user.availability ? 'Available' : 'Unavailable'}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-lg text-white">
          <Heart className="w-8 h-8 mb-2 opacity-90" />
          <div className="text-3xl font-bold">{stats.totalDonations}</div>
          <div className="text-red-100">Total Donations</div>
          {stats.lastDonationDate && (
            <div className="text-sm text-red-200 mt-1">
              Last: {new Date(stats.lastDonationDate).toLocaleDateString()}
            </div>
          )}
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
          <Droplet className="w-8 h-8 mb-2 opacity-90" />
          <div className="text-3xl font-bold">{stats.availableRequests}</div>
          <div className="text-blue-100">Available Requests</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
          <Bell className="w-8 h-8 mb-2 opacity-90" />
          <div className="text-3xl font-bold">{notifications.length}</div>
          <div className="text-green-100">Notifications</div>
        </div>
      </div>

      {/* Nearby Blood Requests */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Nearby Blood Requests</h2>
          <button
            onClick={fetchNearbyRequests}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex items-center">
              <div className="text-red-600 font-medium">Error: {error}</div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No nearby requests</h3>
            <p className="text-gray-500">There are currently no blood requests in your area.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {requests.map((request) => (
              <div key={request._id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{request.patientName}</h3>
                    <p className="text-sm text-gray-600">Requested by: {request.requestedBy?.name || 'Hospital'}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(request.urgencyLevel)}`}>
                    {request.urgencyLevel.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Droplet className="w-4 h-4 mr-2 text-red-500" />
                    <span className="font-medium text-red-600">{request.bloodGroup}</span>
                    <span className="ml-2">• {request.unitsRequired} units needed</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                    {request.location}
                  </div>
                  <div className="text-xs text-gray-500">
                    Posted: {new Date(request.createdAt).toLocaleDateString()}
                  </div>
                </div>

                {request.status === 'pending' ? (
                  <button
                    onClick={() => acceptRequest(request._id)}
                    className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition font-medium"
                  >
                    Accept Request
                  </button>
                ) : (
                  <div className="w-full bg-green-100 text-green-800 py-2 px-4 rounded-lg text-center font-medium">
                    ✓ Request Accepted
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Notifications */}
      {notifications.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Notifications</h2>
          <div className="space-y-3">
            {notifications.slice(0, 5).map((notification, index) => (
              <div key={index} className="flex items-center p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <Bell className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.timestamp.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
            <div className="text-2xl font-bold text-blue-600">5</div>
            <div className="text-gray-600">Lives Saved</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <Droplet className="w-8 h-8 text-green-600 mb-2" />
            <div className="text-2xl font-bold text-green-600">{user?.bloodGroup}</div>
            <div className="text-gray-600">Blood Group</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Nearby Blood Requests</h2>
        <div className="space-y-4">
          {requests.map((request: any) => (
            <div key={request._id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{request.patientName}</h3>
                  <p className="text-gray-600">{request.bloodGroup} - {request.hospitalName}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {request.location}
                  </p>
                </div>
                <button
                  onClick={() => acceptRequest(request._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Accept
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}