"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function PatientHome() {
  const [patientName, setPatientName] = useState(null); // Start with null until the name is fetched
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      const patientData = localStorage.getItem('patient');
      
      if (!patientData) {
       // router.push('/logout');
        //return;
      }
  
      const { id } = JSON.parse(patientData);
  
      // Fetch patient profile
      const fetchData = async () => {
        try {
          const res = await fetch(`/api/patient/profile?patient_id=${id}`);
          if (!res.ok) throw new Error("Invalid response");
          const data = await res.json();
          console.log("Fetched patient data:", data); // Add log to check the response
          setPatientName(data.fullName || "Patient");
          console.log(data.fullName);
        } catch (error) {
          console.error("Error fetching patient data:", error);
          router.push('/logout'); // logout if fetch fails
        }
      };
  
      fetchData();
    }, 100); // slight delay to ensure localStorage is ready
  
    return () => clearTimeout(timeout);
  }, [router]);
  
  // Wait until the patient name is fetched before rendering the greeting
  const greeting = patientName ? `Heyy ${patientName}` : "Heyy Patient..";

  return (
    <main className="bg-[#0C0A1F] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-[#0C0A1F] border-b border-gray-700 md:mx-auto md:max-w-5xl lg:max-w-6xl">
        <h1 className="text-white text-2xl font-bold">
          <Link href="/" className="inline-block align-middle">
            <span className="text-blue-500">C</span>urezy
          </Link>
        </h1>
        <ul className="flex gap-4 text-sm items-center">
          <li><Link href="/patient/home">Home</Link></li>
          <li><Link href="/patient/doctors">Doctors</Link></li>
          <li><Link href="/patient/about">About</Link></li>
          <li><Link href="/patient/contact">Contact</Link></li>
        </ul>
        <div className="relative group">
          <Link href="/patient/profile">
            <img src="/images/person1.png" className="w-8 h-8 rounded-full cursor-pointer" alt="Profile" />
          </Link>
          <div className="absolute hidden group-hover:block right-0 mt-1 bg-white text-black rounded shadow-lg">
            <Link href="/patient/profile" className="block px-4 py-2 hover:bg-gray-200">My Profile</Link>
            <Link href="/patient/my_appointment" className="block px-4 py-2 hover:bg-gray-200">Appointments</Link>
            <Link href="/logout" className="block px-4 py-2 hover:bg-gray-200">Logout</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-12 bg-[#4F46E5] rounded-md m-6 md:mx-auto md:max-w-5xl lg:max-w-6xl">
        <div className="text-left max-w-xl md:mr-8">
          <h2 className="text-3xl font-bold mb-3">{greeting}.. <br />Book Appointment With Trusted Doctors</h2>
          <p className="mb-5">Simply browse through our network of trusted doctors, specialists, and book appointments online.</p>
          <Link href="/patient/doctors">
            <button className="bg-white text-black px-5 py-2 rounded">Book appointment</button>
          </Link>
        </div>
        <div className="md:w-1/2 lg:w-2/5">
          <img src="/images/doctors.png" alt="Doctors" className="w-full h-auto rounded-md  object-cover" />
        </div>
      </section>

      {/* Specialties */}
      <section className="text-center py-10 md:mx-auto md:max-w-5xl lg:max-w-6xl px-6"> {/* Added max-width and centering */}
        <h3 className="text-xl font-semibold mb-4">Find by Speciality</h3>
        <p className="text-gray-400 mb-8">Browse through various departments and book with trusted experts</p>
        <div className="flex justify-center flex-wrap gap-6">
          {[
            { name: "General Physician", icon: "General_physician_icon.svg" },
            { name: "Gynecologist", icon: "Gynecologist_icon.svg" },
            { name: "Dermatologist", icon: "dermatologist_icon.svg" },
            { name: "Pediatrician", icon: "Pediatricians_icon.svg" },
            { name: "Neurologist", icon: "neurologist_icon.svg" },
            { name: "Gastroenterologist", icon: "gastroenterologist_icon.svg" },
          ].map((specialty) => (
            <div key={specialty.name} className="flex flex-col items-center gap-2">
              <img src={`/specialization_icons/${specialty.icon}`} className="w-12 h-12" alt={specialty.name} />
              <span>{specialty.name}</span>
            </div>
          ))}
        </div>
      </section>

      

{/* Top Doctors */}
<section className="text-white text-center px-4 md:px-16 mb-16 md:mx-auto md:max-w-5xl lg:max-w-6xl">
  <h2 className="text-2xl font-semibold mb-2">Top Doctors to Book</h2>
  <p className="text-gray-400 mb-8">Simply browse through our featured list of trusted doctors</p>
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {[
      { name: 'Dr. Rishabh Verma', spec: 'General Physician', image: 'mdoc12.png' },
      { name: 'Dr. Sneha Kapoor', spec: 'Cardiologist', image: 'fdoc2.png' },
      { name: 'Dr. Arjun Mehta', spec: 'Pediatrician', image: 'mdoc9.png' },
      { name: 'Dr. Priya Nair', spec: 'Dermatologist', image: 'fdoc4.png' },
      { name: 'Dr. Rahul Bose', spec: 'Neurologist', image: 'mdoc6.png' },
      { name: 'Dr. Meera Sharma', spec: 'Oncologist', image: 'fdoc7.png' },
      { name: 'Dr. Kunal Raj', spec: 'Orthopedic Surgeon', image: 'mdoc5.png' },
      { name: 'Dr. Anjali Rao', spec: 'Gastroenterologist', image: 'fdoc8.png' }
    ].map((doc) => (
      <div key={doc.name} className="bg-white p-4 rounded-md shadow-md text-left flex flex-col">
        <Link href="/patient/doctors" className="bg-[#EAEFFF] rounded-md mb-4 overflow-hidden block">
          <img
            src={`/Doctors_image/${doc.image}`}
            alt={doc.name}
            className="w-full h-48 object-contain rounded-md hover:scale-105 transition-transform duration-200"
          />
        </Link>
        <div className="bg-[#EAEFFF] p-2 rounded-md">
          <h3 className="text-black font-semibold">{doc.name}</h3>
          <p className="text-sm text-gray-700">{doc.spec}</p>
        </div>
        <p className="text-green-400 text-sm font-medium mt-2">Available</p>
      </div>
    ))}
  </div>

  <Link href="/patient/doctors">
    <button className="mt-8 bg-white text-black font-semibold py-2 px-6 rounded-full hover:bg-gray-200 transition">
      More
    </button>
  </Link>
</section>

      
{/* CTA Banner */}

<section className="relative bg-[#4F46E5] rounded-md text-white py-12 px-8 md:mx-auto md:max-w-5xl lg:max-w-6xl mt-6 mb-24">

  <div className="md:w-2/3 pr-8">
    <h3 className="text-4xl font-bold mb-3">Book Appointment</h3>
    <h3 className="text-4xl font-bold mb-4">With 100+ Trusted Doctors</h3>
    <Link href="/patient/doctors">
    <button className="mt-4 bg-white text-black px-6 py-2 rounded-md hover:bg-gray-200 transition">
      Book Appointment
    </button>
    </Link>
  </div>

  {/* Doctor Image - Positioned absolutely starting from the bottom of the banner */}
  <div className="absolute bottom-[0px] right-8 md:block hidden">
    <img
      src="/images/Ladydoc.png"
      alt="Doctor"
      className="h-80 object-contain"  
      />
  </div>

</section>



      {/* Footer */}
      <footer className="bg-[#0C0A1F] text-gray-400 p-10 text-sm grid grid-cols-1 md:grid-cols-3 gap-6 md:mx-auto md:max-w-5xl lg:max-w-6xl border-t border-gray-700"> {/* Added border-t class */}
      <div>
        <h4 className="text-white font-bold mb-2">Curezy</h4>
        <p>At Curezy, we aim to bridge the gap between patients and quality healthcare by providing a trusted platform to book appointments with qualified professionals. Our goal is to make healthcare accessible and seamless.</p>
      </div>
      <div className="md:col-span-2 md:flex md:justify-end md:gap-6">
        <div>
          <h5 className="text-white font-semibold mb-2">Company</h5>
          <ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/contact">Contact us</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-semibold mb-2">Get in Touch</h5>
          <p>+91 63463 72679</p>
          <p>care@curezy.in</p>
        </div>
      </div>
    </footer>
    </main>
  )
}