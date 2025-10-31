'use client';
import { useState, useEffect } from 'react';
import Sidebar from '../../../Components/sidebar';

export default function Appointments() {
  const [showHistory, setShowHistory] = useState(false);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [pastAppointments, setPastAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const toggleHistory = () => setShowHistory(!showHistory);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      case 'completed': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const formatDateTime = (datetimeString) => {
    const dateObj = new Date(datetimeString);
    const date = dateObj.toLocaleDateString();
    const time = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return { date, time };
  };

  const updateAppointmentStatus = async (id, newStatus) => {
    try {
      const response = await fetch('/api/doctor/appointments', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ appointmentId: id, status: newStatus }),
      });

      if (response.ok) {
        const updatedAppointments = upcomingAppointments.map((appt) =>
          appt.id === id ? { ...appt, status: newStatus } : appt
        );

        const stillUpcoming = updatedAppointments.filter(
          (a) => a.status.toLowerCase() === 'pending' || a.status.toLowerCase() === 'confirmed'
        );

        const movedToPast = updatedAppointments.find(
          (a) => a.id === id && (newStatus.toLowerCase() === 'cancelled' || newStatus.toLowerCase() === 'completed')
        );

        const updatedPast = movedToPast ? [movedToPast, ...pastAppointments] : pastAppointments;

        setUpcomingAppointments(stillUpcoming);
        setPastAppointments(updatedPast);
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const doctorStr = localStorage.getItem('doctor');
        if (!doctorStr) return;
        const doctor = JSON.parse(doctorStr);

        const response = await fetch('/api/doctor/appointments', {
          method: 'GET',
          headers: { doctorid: doctor.id },
        });

        const data = await response.json();
        console.log('-->', data.upcomingAppointments);

        if (!data.error) {
          setUpcomingAppointments(data.upcomingAppointments);
          setPastAppointments(data.pastAppointments);
        }
      } catch (error) {
        console.error('Error fetching appointments:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-6">Appointments</h1>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <>
            {/* Upcoming Appointments */}
            <div className="bg-slate-800 rounded-xl shadow p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Upcoming Appointments</h2>
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="py-2 px-4">Patient</th>
                    <th className="py-2 px-4">Date</th>
                    <th className="py-2 px-4">Time</th>
                    <th className="py-2 px-4">Status</th>
                    <th className="py-2 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingAppointments.map((appointment) => {
                    const { date, time } = formatDateTime(appointment.date);
                    console.log('Here', appointment);


                    return (
                      <tr key={appointment.id} className="border-b border-gray-700 hover:bg-slate-700">
                        <td className="py-3 px-4">{appointment.patientName}</td>
                        <td className="py-3 px-4">{date}</td>
                        <td className="py-3 px-4">{time}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-block px-4 py-1 rounded-full text-sm ${getStatusColor(appointment.status)} min-w-[100px] text-center`}>
                            {appointment.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 space-x-2">
                          {appointment.status.toLowerCase() === 'pending' && (
                            <>
                              <button
                                onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                                className="bg-green-600 px-3 py-1 rounded hover:bg-green-500 text-sm"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                                className="bg-red-600 px-3 py-1 rounded hover:bg-red-500 text-sm"
                              >
                                Cancel
                              </button>
                            </>
                          )}
                          {appointment.status.toLowerCase() === 'confirmed' && (
                            <button
                              onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                              className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-500 text-sm"
                            >
                              Mark Completed
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Toggle Button */}
            <button
              onClick={toggleHistory}
              className="bg-indigo-600 text-white px-6 py-2 rounded-md mb-6 hover:bg-indigo-500"
            >
              {showHistory ? 'Hide Appointment History' : 'Show All Appointment History'}
            </button>

            {/* Past Appointments */}
            {showHistory && (
              <div className="bg-slate-800 rounded-xl shadow p-6">
                <h2 className="text-lg font-semibold mb-4">Appointment History</h2>
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="py-2 px-4">Patient</th>
                      <th className="py-2 px-4">Date</th>
                      <th className="py-2 px-4">Time</th>
                      <th className="py-2 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pastAppointments.map((appointment) => {
                      const { date, time } = formatDateTime(appointment.date);
                      return (
                        <tr key={appointment.id} className="border-b border-gray-700 hover:bg-slate-700">
                          <td className="py-3 px-4">{appointment.patientName}</td>
                          <td className="py-3 px-4">{date}</td>
                          <td className="py-3 px-4">{time}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-block px-4 py-1 rounded-full text-sm ${getStatusColor(appointment.status)} min-w-[100px] text-center`}>
                              {appointment.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
