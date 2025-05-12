import React from 'react';
import Layout from '../../../Components/layouts'; // Adjust path if needed
import Link from 'next/link';
import Footer from '../../../Components/footer';
const ContactPage = () => {
  return (
    <Layout>
      <section className="py-8">
        <h1 className="text-2xl font-semibold mb-6">CONTACT US</h1>

        <div className="md:flex md:gap-8">
          <div className="md:w-1/2">
            <img
              src="/images/contact_image.png" // Replace with your image path
              alt="Contact Us"
              className="rounded-md shadow-md"
              width={500} // Adjust as needed
              height={350} // Adjust as needed
              objectFit="cover"
            />
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <div>
              <h2 className="text-xl font-semibold mb-2">Our Office</h2>
              <p className="text-gray-400">20/1 Rk layout Tippenahalli</p>
              <p className="text-gray-400">Bangalore , Karnataka</p>
              <p className="mt-2 text-gray-400">num:6345676756</p>
              <p className="text-gray-400">Email: Curezy@gmail.com</p>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-2">Find The Best Doctors At Curezy</h2>
              <p className="text-gray-400 mb-4"></p>
              <Link href="/patient/doctors" className="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Book appointment
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </Layout>
  );
};

export default ContactPage;