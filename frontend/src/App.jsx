import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ClipLoader } from 'react-spinners';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';

function App() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContacts = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get('/api/contacts');
      setContacts(response.data.contacts);
      setError(null);
    } catch (err) {
      setError('Failed to fetch contacts.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = async (contactData) => {
    try {
      const response = await axios.post('/api/contacts', contactData);
      setContacts([response.data, ...contacts]);
    } catch (err) {
      console.error('Failed to add contact:', err);
      alert(err.response?.data?.message || 'An error occurred while adding the contact.');
    }
  };

  const deleteContact = async (id) => {
      try {
        await axios.delete(`/api/contacts/${id}`);
        setContacts(contacts.filter((contact) => contact._id !== id));
      } catch (err) {
        console.error('Failed to delete contact:', err);
        alert('Failed to delete the contact.');
      }
    };

  return (
    <div className="max-w-3xl mx-auto my-8 p-4">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Contact Book
      </h1>
      
      <ContactForm onAddContact={addContact} />
      
      <hr className="my-8 border-gray-200" />
      
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Contacts</h2>
      
      {isLoading ? (
        <div className="flex justify-center">
          <ClipLoader color={"#3498db"} loading={isLoading} size={50} />
        </div>
      ) : error ? (
        <p className="text-center text-red-500 bg-red-100 p-3 rounded-md">{error}</p>
      ) : (
        <ContactList contacts={contacts} onDeleteContact={deleteContact}/>
      )}
    </div>
  );
}

export default App;