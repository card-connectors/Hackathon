
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-12 border-t border-gray-400" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gray-200 rounded-lg">
                <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">About</h3>
            </div>
            <nav aria-label="About links">
              <ul className="space-y-2">
                <li><Link to="/about-us" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">About Us</Link></li>
                <li><Link to="/our-team" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Our Team</Link></li>
                <li><Link to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Contact Us</Link></li>
                <li><Link to="/careers" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Careers</Link></li>
                <li><Link to="/help" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Help Center</Link></li>
                <li><Link to="/privacy" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Privacy</Link></li>
                <li><Link to="/accessibility" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Accessibility</Link></li>
              </ul>
            </nav>
          </div>

          {/* Quick Links Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gray-200 rounded-lg">
                <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Quick Links</h3>
            </div>
            <nav aria-label="Quick links">
              <ul className="space-y-2">
                <li><Link to="/faqs" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">FAQs</Link></li>
                <li><Link to="/policies" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Our Policies</Link></li>
                <li><Link to="/terms" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Terms of Use</Link></li>
                <li><Link to="/offers" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Offers</Link></li>
                <li><Link to="/security" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Security</Link></li>
                <li><Link to="/report-fraud" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Report Fraud</Link></li>
              </ul>
            </nav>
          </div>

          {/* Services Section */}
          <div className="space-y-4">

            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gray-200 rounded-lg">
                <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 14V6c0-1.1-.9-2-2-2H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zm-9-1c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm13-6v11c0 1.1-.9 2-2 2H4v-2h17V7h2z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Services</h3>
            </div>
            <nav aria-label="Services links">
              <ul className="space-y-2">
                <li><Link to="/limit-transfer" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Instant UPI-to-Cash</Link></li>
                <li><Link to="/user-roles" className="text-gray-600 hover:text-blue-600 transition-colors duration-200"> Cash-to-UPI Transfer</Link></li>
                <li><Link to="/risk-management" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Browse Credit Card Partners</Link></li>
                <li><Link to="/risk-management" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Join as a Credit Card Partner’.</Link></li>
                
              </ul>
            </nav>
          </div>

          {/* Contact Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gray-200 rounded-lg">
                <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Contact</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <svg className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1zM12 3v10l3-3h6V3h-9z"/>
                </svg>
                <div>
                  <div className="text-sm text-gray-500">Support (Toll-free)</div>
                  <a href="tel:+1-800-555-1234" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">+1-800-555-1234</a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <svg className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <div>
                  <div className="text-sm text-gray-500">Call us</div>
                  <a href="tel:+1-555-123-4567" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">+91 99887 76655</a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <svg className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <a href="mailto:support@gmail.com" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">support@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <svg className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <div>
                  <div className="text-sm text-gray-500">Office</div>
                  <div className="text-gray-700">123 K.K.Nagar,<br />Chennai, India</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-600 text-sm">
            © 2025 CreDate. All rights reserved.
          </div>
          <div className="flex space-x-4">
            <a href="https://facebook.com" aria-label="Facebook" className="text-gray-500 hover:text-blue-600 transition-colors duration-200">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://instagram.com" aria-label="Instagram" className="text-gray-500 hover:text-pink-600 transition-colors duration-200">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn" className="text-gray-500 hover:text-blue-700 transition-colors duration-200">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;