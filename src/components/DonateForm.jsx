import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faPhone, faDroplet, faCalendar } from '@fortawesome/free-solid-svg-icons';

export default function DonateForm() {
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bloodType: 'A+',
    date: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name} for registering to donate blood! We'll contact you soon.`);
    setFormData({
      name: '',
      email: '',
      phone: '',
      bloodType: 'A+',
      date: ''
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
        <FontAwesomeIcon icon={faDroplet} className="mr-2" /> Donate Blood
      </h2>
      <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="name">
              <FontAwesomeIcon icon={faUser} className="mr-2" /> Full Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="phone">
              <FontAwesomeIcon icon={faPhone} className="mr-2" /> Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="bloodType">
              <FontAwesomeIcon icon={faDroplet} className="mr-2" /> Blood Type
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
            <label className="block text-gray-700 mb-2" htmlFor="date">
              <FontAwesomeIcon icon={faCalendar} className="mr-2" /> Preferred Donation Date
            </label>
            <input
              type="date"
              id="date"
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-bloodRed hover:bg-darkRed text-white font-bold py-3 px-4 rounded-lg"
          >
            Register to Donate
          </button>
        </form>
      </div>
    </section>
  );
}