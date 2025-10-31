// components/Navbar.js
import Link from 'next/link'

export default function Navbar() {

  return (
    <nav className="w-full bg-[#0A043C] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <span className="text-blue-300">C</span>
          <span className="text-white">urezy</span>
        </h1>

        <ul className="flex gap-6 text-sm md:text-base">
          <li><Link href="#hero" className="hover:text-blue-200 transition">Home</Link></li>
          <li><Link href="#services" className="hover:text-blue-200 transition">Services</Link></li>
          <li><Link href="#about" className="hover:text-blue-200 transition">About</Link></li>
          <li><Link href="#contact" className="hover:text-blue-200 transition">Contact Us</Link></li>
        </ul>
      </div>
    </nav>
  )
}
