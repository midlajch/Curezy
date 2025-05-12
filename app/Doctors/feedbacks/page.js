'use client';
import { useState } from 'react';
import Sidebar from '../../../components/sidebar'; // Sidebar import

const feedbacks = [
  { id: 1, patient: 'John Doe', message: 'Great experience, the doctor was very helpful!', date: '2025-04-28' },
  { id: 2, patient: 'Jane Smith', message: 'The waiting time was a bit long, but the doctor was good.', date: '2025-04-27' },
  { id: 3, patient: 'Robert Brown', message: 'Very professional and informative, would recommend.', date: '2025-04-25' },
  { id: 4, patient: 'Emily White', message: 'The consultation was average. Could improve the communication.', date: '2025-04-22' }
];

export default function Feedbacks() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFeedbacks, setFilteredFeedbacks] = useState(feedbacks);

  // Handle Search
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value === '') {
      setFilteredFeedbacks(feedbacks); // If search is empty, show all feedback
    } else {
      setFilteredFeedbacks(
        feedbacks.filter(
          (feedback) =>
            feedback.patient.toLowerCase().includes(value.toLowerCase()) ||
            feedback.message.toLowerCase().includes(value.toLowerCase())
        )
      );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col p-6">
        <h1 className="text-2xl font-bold mb-6">Feedbacks</h1>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search by patient name or feedback"
            className="w-full p-3 rounded-md bg-slate-800 text-white placeholder-slate-400 focus:outline-none"
          />
        </div>

        {/* Feedbacks Table */}
        <div className="bg-slate-800 rounded-xl shadow p-6">
          <table className="w-full table-auto text-sm text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="py-2 px-4">Patient</th>
                <th className="py-2 px-4">Feedback</th>
                <th className="py-2 px-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredFeedbacks.map((feedback) => (
                <tr key={feedback.id} className="border-b border-gray-700 hover:bg-slate-700">
                  <td className="py-3 px-4">{feedback.patient}</td>
                  <td className="py-3 px-4">{feedback.message}</td>
                  <td className="py-3 px-4">{feedback.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
