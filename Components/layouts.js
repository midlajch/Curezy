import React from 'react';
import Link from 'next/link';

const Layout = ({ children }) => {
  return (
    <div className="bg-[#0C0A1F]">
      {/* Navbar - Same as your PatientHome */}
      <nav className="flex items-center justify-between px-6 py-4 bg-[#0C0A1F] border-b border-gray-700 md:mx-auto md:max-w-5xl lg:max-w-6xl">
        <h1 className="text-white text-2xl font-bold">
          <Link href="/" className="inline-block align-middle">
            <span className="text-blue-500">C</span>urezy
          </Link>
        </h1>
        <ul className="flex gap-4 text-sm items-center text-white"> {/* Added text-white here */}
        <li><Link href="/patient/home">Home</Link></li>
          <li><Link href="/patient/doctors">Doctors</Link></li>
          <li><Link href="/patient/about">About</Link></li>
          <li><Link href="/patient/contact">Contact</Link></li>
        </ul>
        <div className="relative group">
          <Link href="/patient/profile">
            <img src="/profile-icon.png" className="w-8 h-8 rounded-full cursor-pointer" alt="Profile" />
          </Link>
          <div className="absolute hidden group-hover:block right-0 mt-1 bg-white text-black rounded shadow-lg">
            <Link href="/patient/profile" className="block px-4 py-2 hover:bg-gray-200">My Profile</Link>
            <Link href="/appointments" className="block px-4 py-2 hover:bg-gray-200">Appointments</Link>
            <Link href="/logout" className="block px-4 py-2 hover:bg-gray-200">Logout</Link>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="text-white min-h-screen md:mx-auto md:max-w-5xl lg:max-w-6xl px-4 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;