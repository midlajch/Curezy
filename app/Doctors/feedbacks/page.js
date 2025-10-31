'use client';
import { useState, useEffect } from 'react';
import Sidebar from '../../../Components/sidebar';

export default function Feedbacks() {
  const [searchTerm, setSearchTerm] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);
  const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const doctor = JSON.parse(localStorage.getItem("doctor"));
        if (!doctor || !doctor.email) {
          console.error("Doctor not found in localStorage");
          return;
        }

        const res = await fetch(`/api/doctor/fetchfeedback?email=${doctor.email}`);
        if (!res.ok) throw new Error('Failed to fetch feedback');
        const data = await res.json();
        setFeedbacks(data);
        setFilteredFeedbacks(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchFeedbacks();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value === '') {
      setFilteredFeedbacks(feedbacks);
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

        <div className="mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search by patient name or feedback"
            className="w-full p-3 rounded-md bg-slate-800 text-white placeholder-slate-400 focus:outline-none"
          />
        </div>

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
              {filteredFeedbacks.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-3 px-4 text-center text-gray-400">
                    No feedbacks found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
