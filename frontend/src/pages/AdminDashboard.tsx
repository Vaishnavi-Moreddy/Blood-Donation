import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { Users, Heart, Package, TrendingUp, MapPin, Bell, Activity } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface AnalyticsData {
  totalDonors: number;
  totalHospitals: number;
  activeRequests: number;
  completedDonations: number;
  totalBloodUnits: number;
  bloodGroupStats: { [key: string]: number };
  monthlyDonations: { month: string; count: number }[];
  requestStatusStats: { status: string; count: number }[];
}

export default function AdminDashboard() {
  const { token } = useAuth();
  const { notifications, isConnected } = useSocket();
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalDonors: 0,
    totalHospitals: 0,
    activeRequests: 0,
    completedDonations: 0,
    totalBloodUnits: 0,
    bloodGroupStats: {},
    monthlyDonations: [],
    requestStatusStats: []
  });
  const [users, setUsers] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      fetchAllData();
    }

    // Listen for real-time updates
    const handleDashboardUpdate = () => {
      fetchAllData();
    };

    window.addEventListener('dashboardUpdate', handleDashboardUpdate);
    return () => window.removeEventListener('dashboardUpdate', handleDashboardUpdate);
  }, [token]);

  const fetchAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      await Promise.all([
        fetchAnalytics(),
        fetchUsers(),
        fetchRecentActivity()
      ]);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/admin/analytics', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      setAnalytics(data);
    } catch (err) {
      console.error('Error fetching analytics:', err);
      throw err;
    }
  };

  const fetchUsers = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/admin/users', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users:', err);
      throw err;
    }
  };

  const fetchRecentActivity = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/admin/recent-activity', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      setRecentActivity(data);
    } catch (err) {
      console.error('Error fetching recent activity:', err);
      throw err;
    }
  };

  const approveHospital = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${id}/approve`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      // Refresh users list
      await fetchUsers();
    } catch (err) {
      console.error('Error approving hospital:', err);
      setError('Failed to approve hospital');
    }
  };

  const bloodGroupChartData = {
    labels: Object.keys(analytics.bloodGroupStats),
    datasets: [{
      label: 'Blood Units Available',
      data: Object.values(analytics.bloodGroupStats),
      backgroundColor: [
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(75, 192, 192, 0.6)',
        'rgba(153, 102, 255, 0.6)',
        'rgba(255, 159, 64, 0.6)',
        'rgba(199, 199, 199, 0.6)',
        'rgba(83, 102, 255, 0.6)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
        'rgba(199, 199, 199, 1)',
        'rgba(83, 102, 255, 1)',
      ],
      borderWidth: 1,
    }],
  };

  const monthlyDonationsData = {
    labels: analytics.monthlyDonations.map(item => item.month),
    datasets: [{
      label: 'Monthly Donations',
      data: analytics.monthlyDonations.map(item => item.count),
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
      tension: 0.1,
    }],
  };

  const requestStatusData = {
    labels: analytics.requestStatusStats.map(item => item.status),
    datasets: [{
      data: analytics.requestStatusStats.map(item => item.count),
      backgroundColor: [
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(75, 192, 192, 0.6)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
      ],
      borderWidth: 1,
    }],
  };

  return (
    <div className="space-y-8">
      {/* Connection Status */}
      <div className={`p-4 rounded-lg ${isConnected ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} border`}>
        <div className="flex items-center">
          <Activity className={`w-5 h-5 mr-2 ${isConnected ? 'text-green-600' : 'text-red-600'}`} />
          <span className={`font-medium ${isConnected ? 'text-green-800' : 'text-red-800'}`}>
            {isConnected ? 'Real-time updates active' : 'Disconnected - updates paused'}
          </span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-lg text-white">
          <Users className="w-8 h-8 mb-2 opacity-90" />
          <div className="text-3xl font-bold">{analytics.totalDonors}</div>
          <div className="text-red-100">Total Donors</div>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
          <Heart className="w-8 h-8 mb-2 opacity-90" />
          <div className="text-3xl font-bold">{analytics.activeRequests}</div>
          <div className="text-blue-100">Active Requests</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
          <Package className="w-8 h-8 mb-2 opacity-90" />
          <div className="text-3xl font-bold">{analytics.completedDonations}</div>
          <div className="text-green-100">Completed Donations</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-lg text-white">
          <MapPin className="w-8 h-8 mb-2 opacity-90" />
          <div className="text-3xl font-bold">{analytics.totalHospitals}</div>
          <div className="text-purple-100">Total Hospitals</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Blood Group Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Blood Group Distribution</h3>
          <div className="h-80">
            <Doughnut
              data={bloodGroupChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom' as const,
                  },
                },
              }}
            />
          </div>
        </div>

        {/* Monthly Donations Trend */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Monthly Donations Trend</h3>
          <div className="h-80">
            <Line
              data={monthlyDonationsData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Request Status Overview */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Request Status Overview</h3>
        <div className="h-80 flex justify-center">
          <div className="w-80">
            <Doughnut
              data={requestStatusData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom' as const,
                  },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Recent Activity & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {recentActivity.map((activity: any, index) => (
              <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                <Activity className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{new Date(activity.timestamp).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Notifications */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Bell className="w-5 h-5 mr-2" />
            Real-time Notifications
          </h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {notifications.slice(0, 10).map((notification) => (
              <div key={notification.id} className="flex items-center p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <Bell className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.timestamp.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Management */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">User Management</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Name</th>
                <th className="text-left py-2">Email</th>
                <th className="text-left py-2">Role</th>
                <th className="text-left py-2">Status</th>
                <th className="text-left py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user: any) => (
                <tr key={user._id} className="border-b">
                  <td className="py-2">{user.name}</td>
                  <td className="py-2">{user.email}</td>
                  <td className="py-2 capitalize">{user.role}</td>
                  <td className="py-2">
                    {user.role === 'hospital' ? (user.isApproved ? 'Approved' : 'Pending') : 'Active'}
                  </td>
                  <td className="py-2">
                    {user.role === 'hospital' && !user.isApproved && (
                      <button
                        onClick={() => approveHospital(user._id)}
                        className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                      >
                        Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}