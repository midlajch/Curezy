'use client'; // This line makes it a Client Component

import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

const AppointmentConfirmationModal = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-gray-900 rounded-lg p-8 text-center">
        <div className="rounded-full bg-green-500 text-white inline-flex items-center justify-center w-16 h-16 mb-4">
          <FaCheckCircle size={40} />
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">Your appointment request has been</h2>
        <h2 className="text-xl font-semibold text-green-500 mb-4">successfully submitted!</h2>
        <p className="text-gray-400 mb-4">We'll be in touch shortly to confirm.</p>
        <button
          onClick={onClose}
          className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Close
        </button>
      </div>
    </div>
  );
};

const AppointmentSubmittedPage = () => {
  return <AppointmentConfirmationModal isOpen={true} onClose={() => {
    console.log('Close button clicked on confirmation page');
  }} />;
};

export default AppointmentSubmittedPage;