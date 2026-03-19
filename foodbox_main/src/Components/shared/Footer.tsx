import { Link } from 'react-router-dom';
import logo from "../../assets/logo_meal24x7.png"
const Footer = () => {
  const userType = typeof window !== 'undefined' ? localStorage.getItem('userType') : null;
  const complaintsPath = userType === 'admin' ? '/admin/complaints' : '/complaints';

  return (
    <footer className="bg-[#111] text-white font-inter px-6 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* About */}
        <div>
        <Link className="navbar-brand" to="/">
              <img
                src={logo}
                alt="meal24x7 Logo"
                className="h-8 w-auto" 
              />
                {/* MEAL.<span>24X7</span> */}
              </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Discover the best food around you. Order from top restaurants and get it delivered fresh to your doorstep.
            <br/>We’re here to bring you wholesome food, quick delivery, and a hassle-free experience—making sure good food is always just a click away.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white border-b-2 border-red-600 pb-2 mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="text-gray-300 hover:text-red-400">Home</Link></li>
            <li><Link to="/restaurants" className="text-gray-300 hover:text-red-400">Restaurants</Link></li>
            <li><Link to="/about" className="text-gray-300 hover:text-red-400">About Us</Link></li>
            <li><Link to="/contact-us" className="text-gray-300 hover:text-red-400">Contact</Link></li>
            <li><Link to="/faq" className="text-gray-300 hover:text-red-400">FAQs</Link></li>
            <li><Link to="/ourteam" className="text-gray-300 hover:text-red-400">Our Team</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-lg font-semibold text-white border-b-2 border-red-600 pb-2 mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/privacy-policy" className="text-gray-300 hover:text-red-400">Privacy Policy</Link></li>
            <li><Link to="/term-of-use" className="text-gray-300 hover:text-red-400">Terms of Service</Link></li>
            <li><Link to="/refund-policy" className="text-gray-300 hover:text-red-400">Refund Policy</Link></li>
            <li><Link to={complaintsPath} className="text-gray-300 hover:text-red-400">  Complaints</Link></li>
            <li><Link to="/cookie-policy" className="text-gray-300 hover:text-red-400">Cookie Policy</Link></li>
            <li><Link to="/food-safety-compliance" className="text-gray-300 hover:text-red-400">Food Safety Compliance</Link></li>
          </ul>
        </div>


        {/* Contact & Social */}
        <div>
          <h4 className="text-lg font-semibold text-white border-b-2 border-red-600 pb-2 mb-4">Contact</h4>
          <address className="not-italic text-gray-400 text-sm mb-4 space-y-2">
            <p><i className="fas fa-map-marker-alt text-red-500 mr-2"></i> 123 Food Street, Noida, Uttar Pradesh</p>
            <p><i className="fas fa-phone text-red-500 mr-2"></i> +91 - 9876543210</p>
            <p><i className="fas fa-envelope text-red-500 mr-2"></i> support@meal24x7.com</p>
          </address>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="text-gray-400 hover:text-red-500"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="text-gray-400 hover:text-red-500"><i className="fab fa-twitter"></i></a>
            <a href="#" className="text-gray-400 hover:text-red-500"><i className="fab fa-instagram"></i></a>
            <a href="#" className="text-gray-400 hover:text-red-500"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        <p>
          &copy; {new Date().getFullYear()} <span className="text-red-500 font-semibold">Urban Eats</span>. All rights reserved.
        </p>
        <p className="mt-2">
          Developed by{' '}
          <a href="https://Urbaneatss.com" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:underline">
            Urbaneats s
          </a>
        </p>
        <p className="mt-2">
          <Link to="/cookie-policy" className="text-gray-400 hover:underline">
            Cookie Policy
          </Link>
        </p>
      </div>

      
    </footer>
  );
};

export default Footer;
