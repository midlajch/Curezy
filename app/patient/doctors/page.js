'use client';
import React, { useEffect, useState } from 'react';
import Layout from '../../../Components/layouts';
import Link from 'next/link';

const AllDoctorsPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [selectedSpecialty, setSelectedSpecialty] = useState('Show All');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch('/api/doctor/fetch');
        const data = await res.json();
  
        if (Array.isArray(data)) {
          setDoctors(data);
          setFilteredDoctors(data); // Initially show all doctors
        } else {
          console.error('Unexpected response:', data);
        } 
      } catch (error) {
        console.error('Error fetching doctors:', error);
      }
    };
  
    fetchDoctors();
  }, []);

  const specialties = [
    'Show All','General Physician', 'Cardiologist', 'Pediatrician', 'Dermatologist',
    'Neurologist', 'Gastroenterologist',
    'Psychiatrist', 'Dentist',
  ];

  const handleSpecialtyClick = (specialty) => {
    setSelectedSpecialty(specialty);

    if (specialty === 'Show All') {
      setFilteredDoctors(doctors); // Show all doctors
    } else {
      const filtered = doctors.filter(doctor => doctor.specialization === specialty);
      setFilteredDoctors(filtered); // Show doctors with selected specialty
    }
  };

  return (
    <Layout>
      <section className="py-8">
        <h1 className="text-2xl font-semibold mb-6">Browse through the doctors specialist</h1>
        <div className="flex">
          {/* Sidebar */}
          <aside className="w-1/4 pr-8">
            <h3 className="text-lg font-semibold mb-4">Specialties</h3>
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => handleSpecialtyClick(spec)}
                className={`bg-[#0b143b] text-[#E0F7FA] rounded-md py-2 px-4 mb-2 block w-full text-left hover:bg-[#211751] hover:text-[#8da3f2] ${selectedSpecialty === spec ? 'bg-[#211751]' : ''}`}
              >
                {spec}
              </button>
            ))}
          </aside>

          {/* Doctors Grid */}
          <div className="w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor, index) => (
              <div key={index} className="bg-white rounded-md shadow-md p-4">
                <div className="relative w-full h-32 rounded-md overflow-hidden mb-2 bg-[#F0F4F8]">
                  <img
                    src={`/DocImage/${doctor.profileImage}`}
                    alt={doctor.name}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-2 left-2 bg-green-500 text-white text-xs rounded-full py-1 px-2">
                    Available
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{doctor.fullName}</h3>
                <p className="text-sm text-gray-600">{doctor.specialization}</p>
                <Link href={`/patient/bookappointment?id=${doctor.id}`} className="inline-block mt-2 text-blue-500 hover:underline">
                  Book Appointment
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AllDoctorsPage;
