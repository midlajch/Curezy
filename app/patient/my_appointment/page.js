'use client';
import React, { useEffect, useState } from 'react';
import Layout from '../../../Components/layouts';
import Image from 'next/image';

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      const patient = JSON.parse(localStorage.getItem("patient"));
      if (!patient || !patient.id) return;

      try {
        const res = await fetch(`/api/patient/myappointment/?patient_id=${1}`);
        const data = await res.json();
        setAppointments(data.pastAppointments || []);
        console.log("data : ", data);
      } catch (error) {
        console.error("Failed to fetch appointments:", error);
      }
    };

    fetchAppointments();
  }, []);

  const handleCancel = async (appointmentId) => {
    try {
      const res = await fetch('/api/patient/cancelthis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: appointmentId }),
      });

      const result = await res.json();
      if (res.ok) {
        setAppointments((prev) =>
          prev.map((appt) =>
            appt.id === appointmentId ? { ...appt, status: 'cancelled' } : appt
          )
        );
        alert('Appointment cancelled successfully.');
      } else {
        alert(result.error || 'Failed to cancel appointment.');
      }
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      alert('Something went wrong!');
    }
  };

  return (
    <Layout>
      <section className="py-8"> 
        <h1 className="text-2xl font-semibold mb-6">My Appointments</h1>

        {appointments.length === 0 ? (
          <p className="text-gray-400">No appointments found.</p>
        ) : (
          appointments.map((appt, idx) => (
            <div
              key={appt.id || idx}
              className="bg-[#1A202C] rounded-md shadow-md p-6 mb-4 flex items-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mr-4">
                <img
                  src={`/DocImage/${appt.profile_image}`}
                  alt={appt.doctor_name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-grow">
                <h2 className="text-lg font-semibold">{appt.doctor_name}</h2>
                <p className="text-sm text-gray-400 mb-1">{appt.specialization}</p>
                <p className="text-xs text-gray-500">
                  Address: <span className="text-white">{appt.address}</span>
                </p>
                <p className="text-xs text-gray-500">
                  Date & Time: <span className="text-white">{appt.appointment_date}</span>
                </p>
              </div>
              {appt.status === 'cancelled' ? (
              <button
                disabled
                className="bg-gray-500 text-white py-2 px-4 rounded-md text-sm cursor-not-allowed"
              >
                Appointment Cancelled
              </button>
            ) : (
              <button
                onClick={() => handleCancel(appt.id)}
                className="bg-white text-gray-800 py-2 px-4 rounded-md text-sm hover:bg-gray-200"
              >
                Cancel appointment
              </button>
            )}

            </div>
          ))
        )}
      </section>
    </Layout>
  );
};

export default AppointmentsPage;
