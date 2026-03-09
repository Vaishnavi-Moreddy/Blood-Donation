import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Search, MapPin, Phone, Navigation } from 'lucide-react';
import { Wrapper, Status } from '@googlemaps/react-wrapper';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

interface Donor {
  _id: string;
  name: string;
  bloodGroup: string;
  location: string;
  phone: string;
  availability: boolean;
  latitude?: number;
  longitude?: number;
  totalDonations: number;
  lastDonationDate?: Date;
}

const MapComponent: React.FC<{ donors: Donor[]; center: google.maps.LatLngLiteral }> = ({ donors, center }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current || !window.google) return;

    // Initialize map
    googleMapRef.current = new window.google.maps.Map(mapRef.current, {
      center,
      zoom: 12,
      styles: [
        {
          featureType: 'poi',
          stylers: [{ visibility: 'off' }]
        }
      ]
    });

    return () => {
      // Cleanup markers
      markersRef.current.forEach(marker => marker.setMap(null));
      markersRef.current = [];
    };
  }, [center]);

  useEffect(() => {
    if (!googleMapRef.current || !window.google) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];

    // Add markers for donors
    donors.forEach((donor) => {
      if (donor.latitude && donor.longitude) {
        const marker = new window.google.maps.Marker({
          position: { lat: donor.latitude, lng: donor.longitude },
          map: googleMapRef.current,
          title: `${donor.name} - ${donor.bloodGroup}`,
          icon: {
            url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
              <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="18" fill="${donor.availability ? '#10B981' : '#6B7280'}" stroke="white" stroke-width="3"/>
                <text x="20" y="25" text-anchor="middle" fill="white" font-size="12" font-weight="bold">${donor.bloodGroup}</text>
              </svg>
            `)}`,
            scaledSize: new window.google.maps.Size(40, 40)
          }
        });

        // Add info window
        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div style="max-width: 200px;">
              <h3 style="font-weight: bold; margin-bottom: 8px;">${donor.name}</h3>
              <p style="margin: 4px 0;"><strong>Blood Group:</strong> ${donor.bloodGroup}</p>
              <p style="margin: 4px 0;"><strong>Phone:</strong> ${donor.phone}</p>
              <p style="margin: 4px 0;"><strong>Status:</strong> ${donor.availability ? 'Available' : 'Not Available'}</p>
              <p style="margin: 4px 0;"><strong>Total Donations:</strong> ${donor.totalDonations}</p>
            </div>
          `
        });

        marker.addListener('click', () => {
          infoWindow.open(googleMapRef.current, marker);
        });

        markersRef.current.push(marker);
      }
    });

    // Fit bounds to show all markers
    if (markersRef.current.length > 0) {
      const bounds = new window.google.maps.LatLngBounds();
      markersRef.current.forEach(marker => {
        bounds.extend(marker.getPosition()!);
      });
      googleMapRef.current.fitBounds(bounds);

      // Don't zoom in too much for single marker
      const listener = googleMapRef.current.addListener('idle', () => {
        if (googleMapRef.current!.getZoom()! > 15) {
          googleMapRef.current!.setZoom(15);
        }
        window.google.maps.event.removeListener(listener);
      });
    }
  }, [donors]);

  return <div ref={mapRef} style={{ height: '400px', width: '100%' }} />;
};

const MapWrapper: React.FC<{ donors: Donor[] }> = ({ donors }) => {
  const render = (status: Status) => {
    switch (status) {
      case Status.LOADING:
        return <div className="h-96 flex items-center justify-center">Loading map...</div>;
      case Status.FAILURE:
        return <div className="h-96 flex items-center justify-center text-red-500">Failed to load map</div>;
      case Status.SUCCESS:
        return <MapComponent donors={donors} center={{ lat: 40.7128, lng: -74.0060 }} />;
    }
  };

  return (
    <Wrapper apiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'} render={render}>
      <MapComponent donors={donors} center={{ lat: 40.7128, lng: -74.0060 }} />
    </Wrapper>
  );
};

export default function DonorSearchPage() {
  const { token } = useAuth();
  const [searchParams, setSearchParams] = useState({
    bloodGroup: '',
    location: '',
    latitude: null as number | null,
    longitude: null as number | null,
  });
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  // Get user's current location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setSearchParams(prev => ({
            ...prev,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }));
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const handleSearch = async () => {
    if (!token || !searchParams.bloodGroup) return;

    setLoading(true);
    try {
      const query = new URLSearchParams({
        bloodGroup: searchParams.bloodGroup,
        location: searchParams.location,
        latitude: searchParams.latitude?.toString() || '',
        longitude: searchParams.longitude?.toString() || '',
      }).toString();

      const res = await fetch(`http://localhost:5000/api/donors/search?${query}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await res.json();
      setDonors(data);
    } catch (err) {
      console.error('Search error:', err);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Find Blood Donors</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Blood Group *</label>
            <select
              value={searchParams.bloodGroup}
              onChange={(e) => setSearchParams({ ...searchParams, bloodGroup: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">Select Blood Group</option>
              {BLOOD_GROUPS.map(group => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              value={searchParams.location}
              onChange={(e) => setSearchParams({ ...searchParams, location: e.target.value })}
              placeholder="Enter city or area"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={getCurrentLocation}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              <Navigation className="w-4 h-4" />
              Use My Location
            </button>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleSearch}
              disabled={loading || !searchParams.bloodGroup}
              className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-center mb-4">
          <div className="bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                viewMode === 'list' ? 'bg-white text-gray-900 shadow' : 'text-gray-500'
              }`}
            >
              List View
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                viewMode === 'map' ? 'bg-white text-gray-900 shadow' : 'text-gray-500'
              }`}
            >
              Map View
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {donors.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Found {donors.length} Donor{donors.length !== 1 ? 's' : ''}
            </h2>
            <span className="text-sm text-gray-500">
              {donors.filter(d => d.availability).length} currently available
            </span>
          </div>

          {viewMode === 'map' ? (
            <MapWrapper donors={donors} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {donors.map((donor) => (
                <div key={donor._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg">{donor.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      donor.availability
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {donor.availability ? 'Available' : 'Unavailable'}
                    </span>
                  </div>

                  <p className="text-red-600 font-bold text-xl mb-2">{donor.bloodGroup}</p>

                  <div className="space-y-1 text-sm text-gray-600 mb-3">
                    <p className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {donor.location}
                    </p>
                    <p className="flex items-center gap-1">
                      <Phone className="w-4 h-4" /> {donor.phone}
                    </p>
                  </div>

                  <div className="text-xs text-gray-500">
                    <p>Total Donations: {donor.totalDonations}</p>
                    {donor.lastDonationDate && (
                      <p>Last Donation: {new Date(donor.lastDonationDate).toLocaleDateString()}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {donors.length === 0 && !loading && searchParams.bloodGroup && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No donors found</h3>
            <p className="text-gray-500">
              Try searching with different criteria or check back later.
              Consider expanding your search area or blood group compatibility.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}