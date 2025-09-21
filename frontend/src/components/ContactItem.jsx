import React from 'react';

function ContactItem({ contact, onDeleteContact }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-4 flex justify-between items-center">
      <div>
        <h4 className="text-lg font-semibold text-gray-900">{contact.name}</h4>
        <p className="text-gray-600">{contact.email}</p>
        <p className="text-gray-600">{contact.phone}</p>
      </div>
      <button onClick={() => onDeleteContact(contact._id)} className="bg-red-500 text-white font-bold py-2 px-4 rounded-md hover:bg-red-600 transition-colors">
        Delete
      </button>
    </div>
  );
}

export default ContactItem;