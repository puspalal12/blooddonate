import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faClock, faTimes } from '@fortawesome/free-solid-svg-icons';

export default function CentersList() {
  const donationCenters = [
    { 
      id: 1, 
      name: 'Red Cross Mahendranagar', 
      address: 'Mahendranagr Kanchanpur', 
      phone: '(555) 123-4567',
      hours: {
        monday: '8:00 AM - 6:00 PM',
        tuesday: '8:00 AM - 6:00 PM',
        wednesday: '9:00 AM - 7:00 PM',
        thursday: '8:00 AM - 6:00 PM',
        friday: '8:00 AM - 5:00 PM',
        saturday: '9:00 AM - 3:00 PM',
        sunday: 'Closed'
      }
    },
    { 
      id: 2, 
      name: 'Sreepur Health Post', 
      address: 'Belauri kanchanpur', 
      phone: '(555) 987-6543',
      hours: {
        monday: '7:00 AM - 7:00 PM',
        tuesday: '7:00 AM - 7:00 PM',
        wednesday: '7:00 AM - 7:00 PM',
        thursday: '7:00 AM - 7:00 PM',
        friday: '7:00 AM - 5:00 PM',
        saturday: '8:00 AM - 4:00 PM',
        sunday: 'Closed'
      }
    },
    { 
      id: 3, 
      name: 'Mahakali Hospital', 
      address: '10900 Kanchanpur', 
      phone: '(555) 456-7890',
      hours: {
        monday: '10:00 AM - 4:00 PM',
        tuesday: '10:00 AM - 4:00 PM',
        wednesday: '12:00 PM - 6:00 PM',
        thursday: '10:00 AM - 4:00 PM',
        friday: '10:00 AM - 2:00 PM',
        saturday: 'Closed',
        sunday: 'Closed'
      }
    },
  ];

  const [selectedCenter, setSelectedCenter] = useState(null);

  const openModal = (center) => {
    setSelectedCenter(center);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
  };

  const closeModal = () => {
    setSelectedCenter(null);
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  };

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-bloodRed mb-6 flex items-center">
        <FontAwesomeIcon icon={faLocationDot} className="mr-2" /> Donation Centers
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {donationCenters.map(center => (
          <div key={center.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <h3 className="text-xl font-bold text-bloodRed mb-2">{center.name}</h3>
              <p className="text-gray-600 mb-3 flex items-start">
                <FontAwesomeIcon icon={faLocationDot} className="mr-2 mt-1 flex-shrink-0" />
                <span>{center.address}</span>
              </p>
              <p className="text-gray-600 flex items-center">
                <FontAwesomeIcon icon={faPhone} className="mr-2" />
                {center.phone}
              </p>
            </div>
            <div className="bg-gray-100 px-6 py-3">
              <button 
                onClick={() => openModal(center)}
                className="text-bloodRed font-semibold hover:text-darkRed w-full text-left"
              >
                View Details & Hours →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal/Popup */}
      {selectedCenter && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-bloodRed">{selectedCenter.name}</h3>
                <button 
                  onClick={closeModal}
                  className="text-gray-500 hover:text-bloodRed"
                >
                  <FontAwesomeIcon icon={faTimes} size="lg" />
                </button>
              </div>
              
              <div className="mb-4">
                <p className="text-gray-600 mb-2 flex items-start">
                  <FontAwesomeIcon icon={faLocationDot} className="mr-2 mt-1 flex-shrink-0" />
                  <span>{selectedCenter.address}</span>
                </p>
                <p className="text-gray-600 flex items-center">
                  <FontAwesomeIcon icon={faPhone} className="mr-2" />
                  {selectedCenter.phone}
                </p>
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <h4 className="text-lg font-semibold text-bloodRed mb-3 flex items-center">
                  <FontAwesomeIcon icon={faClock} className="mr-2" />
                  Opening Hours
                </h4>
                <ul className="space-y-2">
                  {Object.entries(selectedCenter.hours).map(([day, hours]) => (
                    <li key={day} className="flex justify-between">
                      <span className="font-medium capitalize">{day}:</span>
                      <span>{hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-6">
                <button
                  onClick={closeModal}
                  className="w-full bg-bloodRed hover:bg-darkRed text-white font-bold py-2 px-4 rounded-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}