import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeartPulse, faPhone, faLocationDot } from '@fortawesome/free-solid-svg-icons';

export default function Footer({ setActiveTab }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-darkRed text-white p-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <FontAwesomeIcon icon={faHeartPulse} className="mr-2" /> BloodDonate
            </h3>
            <p>Connecting donors with those in need since {currentYear}. Our mission is to make blood donation simple and accessible to everyone.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><button onClick={() => setActiveTab('donate')} className="hover:underline">Donate Blood</button></li>
              <li><button onClick={() => setActiveTab('request')} className="hover:underline">Request Blood</button></li>
              <li><button onClick={() => setActiveTab('centers')} className="hover:underline">Find a Center</button></li>
              <li><button onClick={() => setActiveTab('about')} className="hover:underline">About Us</button></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <p className="flex items-center mb-2">
              <FontAwesomeIcon icon={faPhone} className="mr-2" /> (800) DONATE-NOW
            </p>
            <p className="flex items-center">
              <FontAwesomeIcon icon={faLocationDot} className="mr-2" /> 1234 Blood Drive Ave, Health City, HC 12345
            </p>
          </div>
        </div>
        <div className="border-t border-lightRed mt-8 pt-6 text-center">
          <p>&copy; {currentYear} BloodDonate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}