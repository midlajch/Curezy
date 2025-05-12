// app/page.js
'use client';

import Link from 'next/link';
import Navbar from '../Components/navbar';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Home() {
  // Animation variants for the Services section
  const servicesVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
        delay: 0.2,
      },
    },
  };

  return (
    <main className="min-h-screen bg-[#0A043C] text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section with Integrated Stats */}
      <section className="py-16 md:py-20 bg-[#0A043C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">
          {/* Left Side - Text Content */}
          <div className="max-w-xl mb-12 md:mb-0 md:mr-16 lg:mr-24 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              “Skip The Wait, <br /> Book With Ease”
            </h2>
            <p className="text-gray-300 mb-8 leading-relaxed text-sm md:text-base">
              Curezy Makes Healthcare Hassle-Free By <br />
              Connecting You With Trusted Doctors For <br />
              Quick And Easy Appointments. <br />
              No More Waiting — Just Seamless Booking <br />
              And Better Care.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <Link href="/doctorlogin">
                <button className="bg-[#C7D2FE] text-[#0A043C] px-6 py-3 rounded-full font-medium hover:bg-indigo-200 transition">
                  I'M A DOCTOR
                </button>
              </Link>
              <Link href="/patientlogin">
                <button className="border border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-[#0A043C] transition">
                  I'M A PATIENT
                </button>
              </Link>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative w-[300px] md:w-[400px]">
            <div className="rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] overflow-hidden">
              <img
                src="images/index1.png"
                alt="Doctor Illustration"
                className="w-full h-auto object-cover"
                style={{ transform: 'scale(1.05)' }}
              />
            </div>
          </div>
        </div>

        {/* Stats Section with Icons */}
        <div className="max-w-7xl mx-auto mt-8 bg-[#C7D2FE]/70 rounded-lg py-8 px-6 md:px-12 border-b border-white/20">
          <div className="flex md:flex-row justify-around items-center text-center">
            <div className="flex items-center gap-4">
              <Image src='/images/doctor-icon.png' alt="Doctors Icon" width={30} height={30} />
              <div>
                <h3 className="text-[#0A043C] text-2xl font-bold">+1200</h3>
                <p className="text-gray-600">Doctors</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Image src='/images/clinic-icon.png' alt="Clinics Icon" width={30} height={30} />
              <div>
                <h3 className="text-[#0A043C] text-2xl font-bold">+1200</h3>
                <p className="text-gray-600">Clinics</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Image src='/images/specialist-icon.png' alt="Specialists Icon" width={30} height={30} />
              <div>
                <h3 className="text-[#0A043C] text-2xl font-bold">+100</h3>
                <p className="text-gray-600">Specialists</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <motion.section
        variants={servicesVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-12 px-6 md:px-12 bg-[#0A043C] text-white max-w-7xl mx-auto mt-8"
      >
        <h2 className="text-2xl font-semibold text-center mb-10">SERVICES</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Service 1: Easy Appointments */}
          <div className="bg-[#C7D2FE]/10 rounded-xl p-8 border border-white/10 shadow-lg flex flex-col items-center justify-center">
            <Image
              src="/images/service1.png"
              alt="Easy Appointments"
              width={200}
              height={200}
              className="mx-auto mb-6"
            />
            <h3 className="text-xl font-bold text-[#C7D2FE] mb-3 text-center">Easy Appointments</h3>
            <p className="text-gray-400 text-sm leading-relaxed text-center">
              Skip long waits and book doctor visits instantly. Our seamless scheduling system lets you find available slots and confirm appointments in just a few clicks.
            </p>
          </div>

          {/* Service 2: Patient Analytics */}
          <div className="bg-[#C7D2FE]/10 rounded-xl p-8 border border-white/10 shadow-lg flex flex-col items-center justify-center">
            <Image
              src="/images/service2.png"
              alt="Patient Analytics"
              width={200}
              height={200}
              className="mx-auto mb-6"
            />
            <h3 className="text-xl font-bold text-[#C7D2FE] mb-3 text-center">Patient Analytics</h3>
            <p className="text-gray-400 text-sm leading-relaxed text-center">
              Stay informed with real-time health insights. Doctors can track patient history, analyze trends, and make data-driven decisions for better healthcare.
            </p>
          </div>

          {/* Service 3: Online Prescriptions */}
          <div className="bg-[#C7D2FE]/10 rounded-xl p-8 border border-white/10 shadow-lg flex flex-col items-center justify-center">
            <Image
              src="/images/service3.png"
              alt="Online Prescriptions"
              width={200}
              height={200}
              className="mx-auto mb-6"
            />
            <h3 className="text-xl font-bold text-[#C7D2FE] mb-3 text-center">Online Prescriptions</h3>
            <p className="text-gray-400 text-sm leading-relaxed text-center">
              No more paper prescriptions! Get secure, digitally signed prescriptions after consultations, making it easy to access and manage your medications anytime.
            </p>
          </div>
        </div>
      </motion.section>

      {/* About Us Section */}
      <section className="py-16 px-6 md:px-12 bg-[#0A043C] text-white text-center">
        <h2 className="text-3xl font-semibold mb-12">About Us</h2>
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-2">Who We Are?</h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm">
            Curezy is a modern healthcare platform that bridges the gap between doctors and patients. We make booking appointments simple, secure, and stress-free.
          </p>
        </div>
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-2">What We Do?</h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm">
            We provide a seamless experience for patients to connect with trusted doctors, manage appointments, and access digital prescriptions – all in one place.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2">Our Mission</h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm">
            We aim to revolutionize healthcare accessibility by ensuring efficient, reliable, and user-friendly medical consultations for everyone.
          </p>
        </div>
        <img src="/images/about-image.png" alt="Team" className="mx-auto mt-8 w-64 h-auto" />
      </section>

      {/* Contact Section */}
      <section className="bg-gradient-to-b from-[#0A043C] to-[#020024] py-16 px-6 md:px-12 text-white text-center">
        <h2 className="text-3xl font-semibold mb-8">Contact Us</h2>
        <div className="text-sm text-gray-300 space-y-3">
          <p>📧 Email: support@curezy.com</p>
          <p>📞 Phone: +1 (925)-555-8600</p>
          <p>📍 Address: 2448 Webster Avenue, Suite 800, New York, NY 10001, USA</p>
          <p>🕒 Working hours: Mon – Fri, 9 AM – 6 PM</p>
          <p className="pt-6 text-white">Follow us:
            <span className="text-blue-300 px-2">Facebook</span>|
            <span className="text-blue-300 px-2">Twitter</span>|
            <span className="text-blue-300 px-2">Instagram</span>
          </p>
        </div>
      </section>
    </main>
  );
}