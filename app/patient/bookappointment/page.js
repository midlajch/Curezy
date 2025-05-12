'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Layout from '../../../Components/layouts';
import axios from 'axios';

const BookingPage = () => {
  const searchParams = useSearchParams();
  const doctorId = searchParams.get('id');

  const [doctorDetails, setDoctorDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [availableDays, setAvailableDays] = useState([]);
  const [availableSlotsOnSelectedDate, setAvailableSlotsOnSelectedDate] = useState([]);
  const [canBook, setCanBook] = useState(false);

  useEffect(() => {
    if (!doctorId) return;

    const fetchDoctor = async () => {
      try {
        const response = await axios.post('/api/doctor/fetchone', {
          id: doctorId,
        });
        const data = response.data;

        setDoctorDetails(data);

        // Generate available days from tomorrow to the upcoming Sunday
        const today = new Date();
        const dayMap = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const daysList = [];

        for (let i = 1; i <= 7; i++) {
          const futureDate = new Date(today);
          futureDate.setDate(today.getDate() + i);
          const day = futureDate.getDay();
          daysList.push({
            date: futureDate.toISOString().split('T')[0],
            day: dayMap[day],
          });
          if (day === 0) break; // Stop at Sunday
        }

        setAvailableDays(daysList);
      } catch (error) {
        console.error('Failed to fetch doctor details', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [doctorId]);

  const handleDateClick = (date) => {
    setSelectedDate(date);
    const times = doctorDetails.timeAvailable
      .split(',')
      .map((slot) => slot.trim())
      .map((hour) => formatTime(hour));
    setAvailableSlotsOnSelectedDate(times);
  };

  const formatTime = (hour) => {
    const h = parseInt(hour, 10);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const formattedHour = h % 12 === 0 ? 12 : h % 12;
    return `${formattedHour < 10 ? '0' + formattedHour : formattedHour}:00 ${suffix}`;
  };

  const handleTimeClick = (time) => {
    setSelectedTime(time);
  };

  const handleBooking = () => {
    setCanBook(selectedDate && selectedTime);
  };

  useEffect(() => {
    handleBooking();
  }, [selectedDate, selectedTime]);

  if (loading) return <p className="text-white">Loading doctor details...</p>;
  if (!doctorDetails) return <p className="text-red-500">Doctor not found.</p>;

  return (
    <Layout>
      <div className="py-10 bg-[#111827] text-white">
        <div className="mx-auto max-w-3xl p-8 rounded-md">
          {/* Doctor Info */}
          <div className="flex items-start mb-8 p-6 rounded-md">
            <div className="w-1/3 rounded-tl-md rounded-bl-md overflow-hidden mr-6 bg-blue-900">
              <img
                src={`/DocImage/${doctorDetails.profileImage}`}
                alt={doctorDetails.name}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="w-2/3">
              <h2 className="text-xl font-semibold mb-1">{doctorDetails.name}</h2>
              <p className="text-sm text-gray-400 mb-2">
                {doctorDetails.degree} - {doctorDetails.specialty}
                <span className="bg-blue-800 text-blue-200 rounded-full px-2 py-1 text-xs ml-1">
                  {doctorDetails.experience}
                </span>
              </p>
              <div className="mb-4">
                <h3 className="text-md font-semibold text-gray-300 mb-1">About</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{doctorDetails.about}</p>
              </div>
              <p className="text-gray-300">
                Appointment fee:
                <span className="font-semibold text-blue-300"> ₹{doctorDetails.fee}</span>
              </p>
            </div>
          </div>

          {/* Booking Slots */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4 text-white">Booking slots</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {availableDays.map((dayItem) => (
                <button
                  key={dayItem.date}
                  className={`w-20 h-14 rounded-lg border flex flex-col items-center justify-center text-xs font-medium transition-all duration-200 ${
                    selectedDate === dayItem.date
                      ? 'bg-blue-600 text-white border-blue-400 shadow-lg scale-105'
                      : 'bg-gray-800 text-gray-300 border-gray-600 hover:border-white hover:bg-gray-700'
                  }`}
                  onClick={() => handleDateClick(dayItem.date)}
                >
                  <span>{dayItem.day}</span>
                  <span>{dayItem.date}</span>
                </button>
              ))}
            </div>
            {selectedDate && (
              <div>
                {availableSlotsOnSelectedDate.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {availableSlotsOnSelectedDate.map((time) => (
                      <button
                        key={time}
                        className={`text-white rounded-md py-2 px-3 text-sm ${
                          selectedTime === time ? 'bg-green-500' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                        onClick={() => handleTimeClick(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400">No time slots available for the selected date.</p>
                )}
              </div>
            )}
          </div>

          {/* Book Button */}
          <button
            onClick={async () => {
              if (!canBook) return;
            
              try {
                const patient = JSON.parse(localStorage.getItem("patient"));
                const patientId = patient?.id;
            
                const response = await axios.post('/api/doctor/fixappoinment', {
                  doctorId,
                  patientId,
                  appointmentDate: `${selectedDate} ${selectedTime.split(' ')[0]}:00`,
                });
            
                if (response.status === 200) {
                  alert('Appointment booked successfully!');
                } else {
                  alert('Failed to book appointment.');
                }
              } catch (error) {
                console.error('Booking failed:', error);
                alert('Error booking appointment.');
              }
            }}
            
            className={`bg-blue-500 text-white font-semibold py-3 px-6 rounded-md ${
              !canBook ? 'opacity-100 cursor-not-allowed' : ''
            } focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1`}
            disabled={!canBook}
            style={{
              backgroundColor: canBook ? '#3b82f6' : '#60a5fa',
              color: 'white',
              padding: '10px 20px',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: canBook ? 'pointer' : 'not-allowed',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
              fontSize: '1rem',
            }}
          >
            Book an appointment
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default BookingPage;
