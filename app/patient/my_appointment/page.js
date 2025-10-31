'use client';
import React, { useEffect, useState } from 'react';
import Layout from '../../../Components/layouts';

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      const patient = JSON.parse(localStorage.getItem("patient"));
      if (!patient || !patient.id) return;

      try {
        const res = await fetch(`/api/patient/myappointment/?patient_id=${patient.id}`);
        const data = await res.json();

        const updatedAppointments = (data.pastAppointments || []).map(appt => ({
          ...appt,
          feedbackGiven: appt.feedbackGiven || false,
        }));

        setAppointments(updatedAppointments);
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: appointmentId }),
      });

      const result = await res.json();
      if (res.ok) {
        setAppointments(prev =>
          prev.map(appt =>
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

  const giveFeedback = (appointmentId, doctor_id) => {
    setSelectedAppointmentId(appointmentId);
    setSelectedDoctorId(doctor_id);
    setShowFeedbackModal(true);
  };

  const submitFeedback = async () => {
    if (!feedbackText.trim()) {
      alert("Please write something before submitting.");
      return;
    }

    try {
      const patientH = JSON.parse(localStorage.getItem("patient"));
      const res = await fetch('/api/patient/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: patientH.fullName,
          appointment_id: selectedAppointmentId,
          doctor_id: selectedDoctorId,
          feedback: feedbackText,
        }),
      });

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text();
        console.error("Received non-JSON response:", text);
        throw new Error("Unexpected response from server.");
      }

      const result = await res.json();

      if (res.ok) {
        alert('Feedback submitted successfully.');

        // Update the feedbackGiven flag
        setAppointments(prev =>
          prev.map(appt =>
            appt.id === selectedAppointmentId ? { ...appt, feedbackGiven: true } : appt
          )
        );

        setShowFeedbackModal(false);
        setFeedbackText('');
        setSelectedAppointmentId(null);
        setSelectedDoctorId(null);
      } else {
        alert(result.error || 'Failed to submit feedback.');
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      alert('Something went wrong!');
    }
  };

  return (
    <>
      <section className="py-8 bg-[#0C0A1F]">
        <Layout>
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
                  <h2 className="text-white text-lg font-semibold">{appt.doctor_name}</h2>
                  <p className="text-sm text-gray-400 mb-1">{appt.specialization}</p>
                  <p className="text-xs text-gray-500">
                    Address: <span className="text-white">{appt.address}</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    Date & Time: <span className="text-white">{appt.appointment_date}</span>
                  </p>
                </div>

                {/* Appointment button logic */}
                {appt.status === 'cancelled' ? (
                  <button disabled className="bg-gray-500 text-white py-2 px-4 rounded-md text-sm cursor-not-allowed">
                    Appointment Cancelled
                  </button>
                ) : appt.status === 'pending' ? (
                  <button
                    onClick={() => handleCancel(appt.id)}
                    className="bg-white text-gray-800 py-2 px-4 rounded-md text-sm hover:bg-gray-200"
                  >
                    Cancel Appointment
                  </button>
                ) : appt.status === 'confirmed' ? (
                  <button
                    disabled
                    className="bg-white text-gray-800 py-2 px-4 rounded-md text-sm cursor-not-allowed"
                  >
                    Confirmed
                  </button>
                ) : appt.status === 'completed' ? (
                  appt.feedbackGiven ? (
                    <button
                      disabled
                      className="bg-green-600 text-white py-2 px-4 rounded-md text-sm cursor-not-allowed"
                    >
                      Feedback Submitted
                    </button>
                  ) : (
                    <button
                      onClick={() => giveFeedback(appt.id, appt.doctor_id)}
                      className="bg-white text-gray-800 py-2 px-4 rounded-md text-sm hover:bg-gray-200"
                    >
                      Give Feedback
                    </button>
                  )
                ) : (
                  <button
                    disabled
                    className="bg-white text-gray-800 py-2 px-4 rounded-md text-sm cursor-not-allowed"
                  >
                    Unknown Status
                  </button>
                )}
              </div>
            ))
          )}
        </Layout>
      </section>

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-[#1A202C] text-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Write your feedback</h2>
            <textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              className="w-full border border-gray-600 rounded-md p-3 mb-4 bg-[#2D3748] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="4"
              placeholder="Write your experience with the doctor..."
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowFeedbackModal(false)}
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={submitFeedback}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AppointmentsPage;
