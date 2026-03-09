import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Heart, Package, Users, Plus } from 'lucide-react';

export default function HospitalDashboard() {
  const { user, token } = useAuth();
  const [requests, setRequests] = useState([]);
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    fetchRequests();
    fetchInventory();
  }, []);

  const fetchRequests = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/hospitals/requests', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchInventory = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/hospitals/inventory', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await res.json();
      setInventory(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Hospital Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-50 p-4 rounded-lg">
            <Heart className="w-8 h-8 text-red-600 mb-2" />
            <div className="text-2xl font-bold text-red-600">{requests.length}</div>
            <div className="text-gray-600">Active Requests</div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <Package className="w-8 h-8 text-blue-600 mb-2" />
            <div className="text-2xl font-bold text-blue-600">{inventory.reduce((sum: number, item: any) => sum + item.unitsAvailable, 0)}</div>
            <div className="text-gray-600">Total Units</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <Users className="w-8 h-8 text-green-600 mb-2" />
            <div className="text-2xl font-bold text-green-600">85%</div>
            <div className="text-gray-600">Satisfaction Rate</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Blood Requests</h2>
            <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center gap-2">
              <Plus className="w-4 h-4" /> New Request
            </button>
          </div>
          <div className="space-y-4">
            {requests.map((request: any) => (
              <div key={request._id} className="border rounded-lg p-4">
                <h3 className="font-semibold">{request.patientName}</h3>
                <p className="text-gray-600">{request.bloodGroup} - {request.status}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Blood Inventory</h2>
          <div className="space-y-4">
            {inventory.map((item: any) => (
              <div key={item._id} className="flex justify-between items-center">
                <span className="font-medium">{item.bloodGroup}</span>
                <span className="text-gray-600">{item.unitsAvailable} units</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}