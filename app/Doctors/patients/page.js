'use client';
import { useState, useEffect } from 'react';
import Sidebar from '../../../Components/sidebar';
import { Trash } from 'lucide-react';

export default function Patients() {
  const [searchTerm, setSearchTerm] = useState('');
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);

  // Fetch patients on page load
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const doctor = JSON.parse(localStorage.getItem('doctor'));
        if (!doctor?.id) return;

        const res = await fetch('/api/doctor/patients', {
          headers: { doctorid: doctor.id }
        });

        const data = await res.json();
        if (data?.patients) {
          setPatients(data.patients);
        }
      } catch (error) {
        console.error('Error fetching patients:', error);
      }
    };

    fetchPatients();
  }, []);

  // Filter whenever searchTerm or patient list changes
  useEffect(() => {
    const filtered = patients.filter((patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPatients(filtered);
  }, [searchTerm, patients]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDelete = (id) => {
    const updated = patients.filter((p) => p.id !== id);
    setPatients(updated); // Also triggers re-filter via useEffect
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col p-6">
        <h1 className="text-2xl font-bold mb-6">Patients</h1>

        {/* Search Bar */}
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          placeholder="Search by name or email"
          className="mb-6 w-full p-3 rounded-md bg-slate-800 text-white placeholder-slate-400 focus:outline-none"
        />

        {/* Patients Table */}
        <div className="bg-slate-800 rounded-xl shadow p-6 overflow-auto">
          <table className="w-full table-auto text-sm text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="py-2 px-4">Name</th>
                <th className="py-2 px-4">Age</th>
                <th className="py-2 px-4">Contact</th>
                <th className="py-2 px-4">Email</th>
                <th className="py-2 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => (
                  <tr key={patient.id} className="border-b border-gray-700 hover:bg-slate-700">
                    <td className="py-3 px-4">{patient.name}</td>
                    <td className="py-3 px-4">{patient.age || 'N/A'}</td>
                    <td className="py-3 px-4">{patient.contact}</td>
                    <td className="py-3 px-4">{patient.email}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleDelete(patient.id)}
                        className="bg-red-600 p-2 rounded-md hover:bg-red-500"
                      >
                        <Trash size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="py-4 text-center text-gray-400">
                    No patients found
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
