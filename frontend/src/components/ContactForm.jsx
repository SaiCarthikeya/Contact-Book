import React, { useState } from 'react';

function ContactForm({ onAddContact }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const { name, email, phone } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert('Please fill out all fields.');
      return;
    }
    const phoneRegex = /^\d{10}$/; // Regex for exactly 10 digits
    if (!phoneRegex.test(phone)) {
      alert('Phone number must be exactly 10 digits.');
      return; 
    }
    onAddContact(formData);
    setFormData({ name: '', email: '', phone: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Add New Contact</h2>
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-600 mb-1 font-medium">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          value={name}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-600 mb-1 font-medium">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          value={email}
          onChange={handleChange}
          title="Phone number must be 10 digits."
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="phone" className="block text-gray-600 mb-1 font-medium">Phone</label>
        <input
          type="tel"
          name="phone"
          id="phone"
          value={phone}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
      >
        Add Contact
      </button>
    </form>
  );
}

export default ContactForm;