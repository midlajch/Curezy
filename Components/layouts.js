// components/layout.js
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Layout({ children }) {
  const [profileImage, setProfileImage] = useState('/default-user.png'); // fallback image
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      const patientData = localStorage.getItem('patient');
      if (!patientData) return;

      const { id } = JSON.parse(patientData);

      const fetchProfileImage = async () => {
        try {
          const res = await fetch(`/api/patient/profile?patient_id=${id}`);
          if (!res.ok) throw new Error('Failed to fetch profile');
          const data = await res.json();
          if (data.profileImage) {
            setProfileImage(`/PatImage/${data.profileImage}`);
          }
        } catch (error) {
          console.error('Error loading profile image:', error);
          router.push('/');
        }
      };

      fetchProfileImage();
    }, 100);

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <>
      <nav className="flex items-center justify-between px-6 py-4 bg-[#0C0A1F] border-b border-gray-700 md:mx-auto md:max-w-5xl lg:max-w-6xl">
        <h1 className="text-white text-2xl font-bold">
          <Link href="/" className="inline-block align-middle">
            <span className="text-blue-500">C</span>urezy
          </Link>
        </h1>
        <ul className="flex gap-4 text-sm items-center text-white">
          <li><Link href="/patient/home">Home</Link></li>
          <li><Link href="/patient/doctors">Doctors</Link></li>
          <li><Link href="/patient/about">About</Link></li>
          <li><Link href="/patient/contact">Contact</Link></li>
        </ul>
        <div className="relative group">
          <Link href="/patient/profile">
            <img
              src={profileImage}
              className="w-8 h-8 rounded-full cursor-pointer object-cover"
              alt="Profile"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/default-user.png"; // fallback on error
              }}
            />
          </Link>
          <div className="absolute hidden group-hover:block right-0 mt-1 bg-white text-black rounded shadow-lg z-50">
            <Link href="/patient/profile" className="block px-4 py-2 hover:bg-gray-200">My Profile</Link>
            <Link href="/patient/my_appointment" className="block px-4 py-2 hover:bg-gray-200">Appointments</Link>
            <Link href="/patientlogin" className="block px-4 py-2 hover:bg-gray-200">Logout</Link>
          </div>
        </div>
      </nav>

      <main className="px-4 py-6 md:mx-auto md:max-w-5xl lg:max-w-6xl">
        {children}
      </main>
    </>
  );
}
