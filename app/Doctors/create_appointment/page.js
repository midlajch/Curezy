'use client';
import Sidebar from '@/components/sidebar';
import { useState } from 'react';

export default function CreateAppointmentPage() {
  const [form, setForm] = useState({
    patient: '',
    date: '',
    time: '',
    reason: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Appointment:', form);
    // Later: send to backend API
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-6">Create Appointment</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-slate-800 p-6 rounded-xl shadow space-y-6 max-w-xl"
        >
          <div>
            <label className="block text-sm mb-1">Select Patient</label>
            <input
              type="text"
              name="patient"
              value={form.patient}
              onChange={handleChange}
              placeholder="Enter patient name or ID"
              className="w-full px-4 py-2 rounded-md bg-slate-700 text-white focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md bg-slate-700 text-white focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Time</label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md bg-slate-700 text-white focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">Reason for Appointment</label>
            <textarea
              name="reason"
              value={form.reason}
              onChange={handleChange}
              placeholder="Describe the purpose of the appointment..."
              rows="4"
              className="w-full px-4 py-2 rounded-md bg-slate-700 text-white focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 transition px-6 py-2 rounded-md text-white font-medium"
          >
            Create Appointment
          </button>
        </form>
      </div>
    </div>
  );
}
