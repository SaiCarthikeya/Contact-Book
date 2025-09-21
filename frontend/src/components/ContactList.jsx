import React from 'react';
import ContactItem from './ContactItem';

function ContactList({ contacts, onDeleteContact }) {
  if (!contacts || contacts.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No contacts found. Add one to get started!
      </p>
    );
  }

  return (
    <div>
      {contacts.map((contact) => (
        <ContactItem key={contact._id} contact={contact} onDeleteContact={onDeleteContact} />
      ))}
    </div>
  );
}

export default ContactList;