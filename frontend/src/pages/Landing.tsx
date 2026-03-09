import { Link } from 'react-router-dom';
import { Droplet, Heart, Users, Guitar as Hospital, Search, TrendingUp, Shield, Clock } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="Blood Donation Platform" className="h-8 w-auto" />
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-gray-700 hover:text-red-600 transition font-medium"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative bg-gradient-to-br from-red-50 via-white to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Save Lives Through
                <span className="text-red-600"> Blood Donation</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Connect donors, hospitals, and patients in a seamless platform designed to make blood donation easier and more efficient than ever before.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/register"
                  className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition font-medium text-lg flex items-center gap-2"
                >
                  <Heart className="w-5 h-5" />
                  Become a Donor
                </Link>
                <Link
                  to="/login"
                  className="bg-white text-gray-900 px-8 py-3 rounded-lg border-2 border-gray-200 hover:border-gray-300 transition font-medium text-lg"
                >
                  Request Blood
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-red-600 mb-2">10K+</div>
                    <div className="text-gray-600">Active Donors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-red-600 mb-2">500+</div>
                    <div className="text-gray-600">Hospitals</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-red-600 mb-2">25K+</div>
                    <div className="text-gray-600">Lives Saved</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-red-600 mb-2">50+</div>
                    <div className="text-gray-600">Cities</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform makes blood donation simple, efficient, and accessible
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Register</h3>
              <p className="text-gray-600 leading-relaxed">
                Sign up as a donor or hospital and complete your profile with essential information
              </p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Connect</h3>
              <p className="text-gray-600 leading-relaxed">
                Search for available donors or respond to blood requests in your area
              </p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Save Lives</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete the donation and help save lives while tracking your impact
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need for efficient blood donation management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <Clock className="w-10 h-10 text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Real-time Updates</h3>
              <p className="text-gray-600">
                Get instant notifications for matching blood requests
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <Search className="w-10 h-10 text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Smart Search</h3>
              <p className="text-gray-600">
                Find donors by blood group and location quickly
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <Hospital className="w-10 h-10 text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Inventory Management</h3>
              <p className="text-gray-600">
                Hospitals can track and manage blood bank inventory
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <TrendingUp className="w-10 h-10 text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Track Impact</h3>
              <p className="text-gray-600">
                Monitor your donations and see your life-saving impact
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <Shield className="w-10 h-10 text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Secure & Private</h3>
              <p className="text-gray-600">
                Your data is protected with enterprise-grade security
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <Users className="w-10 h-10 text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Community</h3>
              <p className="text-gray-600">
                Join a community of life-savers and heroes
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <Heart className="w-10 h-10 text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Emergency Alerts</h3>
              <p className="text-gray-600">
                Priority notifications for critical blood needs
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <Droplet className="w-10 h-10 text-red-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">All Blood Types</h3>
              <p className="text-gray-600">
                Support for all blood groups and types
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Join thousands of donors and help save lives in your community
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-red-600 px-8 py-4 rounded-lg hover:bg-red-50 transition font-bold text-lg"
          >
            Get Started Today
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-red-600 p-2 rounded-lg">
                  <Droplet className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">LifeBlood</span>
              </div>
              <p className="text-gray-400">
                Connecting donors and hospitals to save lives
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li>For Donors</li>
                <li>For Hospitals</li>
                <li>How It Works</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>FAQs</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>2024 LifeBlood. Saving lives together.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
