import React from 'react';
import Layout from '../../../Components/layouts';
import Footer from '../../../Components/footer';
import Image from 'next/image';

const AboutPage = () => {
  return (
    <Layout>
      <section className="py-7 text-white"> {/* Reduced top padding to py-8 */}
        <h1 className="text-2xl font-semibold mb-10">ABOUT US</h1>

        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="md:w-1/2">
            <img
              src="/images/about_image.png"
              alt="Doctors Collaboration"
              width={500}
              height={350}
              className="rounded-md shadow-md"
              objectFit="cover"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-xl font-semibold mb-6"><span className="text-white">Welcome To Curezy,</span> Your Trusted Partner</h2>
            <p className="mb-6 text-white">
              At Curezy, we understand the challenges individuals face when it comes to scheduling doctor
              appointments and managing their health records.
            </p>
            <p className="mb-6 text-white">
              Curezy is committed to excellence in healthcare technology. We continuously strive to enhance our
              platform, integrating the latest advancements to improve user experience and deliver superior service.
              Whether you're booking your first appointment or managing ongoing care, Curezy is here to support you
              every step of the way.
            </p>
            <p className="text-white">
              Our vision at Curezy is to create a seamless healthcare experience for every user. We aim to bridge the
              gap between patients and healthcare providers, making it easier for you to access the care you need, when
              you need it.
            </p>
          </div>
        </div>

        <div className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
            <h2 className="text-xl font-semibold text-white">WHY CHOOSE US</h2>
          </div>
          <div className="border-t border-gray-200 pt-8 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-4 text-white">EFFICIENCY</h3>
              <p className="text-white">
                Streamlined Appointment Scheduling That Fits Into Your Busy Lifestyle.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-4 text-white">CONVENIENCE</h3>
              <p className="text-white">
                Access To A Network Of Trusted Healthcare Professionals in Your Area.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-4 text-white">PERSONALIZATION</h3>
              <p className="text-white">
                Tailored Recommendations And Reminders To Help You Stay On Top Of Your Health.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-20">
          {/* Space above footer */}
        </div>

        <Footer />
      </section>
    </Layout>
  );
};

export default AboutPage;