import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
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
  );
};

export default Footer;