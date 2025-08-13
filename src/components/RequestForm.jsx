import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDroplet, faLocationDot, faSearch } from '@fortawesome/free-solid-svg-icons';

export default function RequestForm() {
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const [formData, setFormData] = useState({
    bloodType: 'A+',
    location: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Searching for ${formData.bloodType} blood in ${formData.location || 'your area'}...`);
    setFormData({
      bloodType: 'A+',
      location: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-bloodRed mb-6 flex items-center">
        <FontAwesomeIcon icon={faSearch} className="mr-2" /> Request Blood
      </h2>
      <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="bloodType">
              <FontAwesomeIcon icon={faDroplet} className="mr-2" /> Blood Type Needed
            </label>
            <select
              id="bloodType"
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={formData.bloodType}
              onChange={handleChange}
            >
              {bloodTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="location">
              <FontAwesomeIcon icon={faLocationDot} className="mr-2" /> Location (optional)
            </label>
            <input
              type="text"
              id="location"
              className="w-full p-2 border border-gray-300 rounded-lg"
              placeholder="City or ZIP code"
              value={formData.location}
              onChange={handleChange}
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-bloodRed hover:bg-darkRed text-white font-bold py-3 px-4 rounded-lg"
          >
            Search for Donors
          </button>
        </form>
      </div>
    </section>
  );
}