'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Calendar, Users, FileText, MessageSquare, User } from 'lucide-react';

const links = [
  { name: 'Overview', href: '/Doctors/dashboard', icon: LayoutDashboard },
  { name: 'Appointments', href: '/Doctors/appointments', icon: Calendar },
  { name: 'Patients', href: '/Doctors/patients', icon: Users },
  { name: 'Prescription', href: '/Doctors/prescriptions', icon: FileText },
  { name: 'Feedbacks', href: '/Doctors/feedbacks', icon: MessageSquare }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-[#111827] text-white p-6 shadow-lg flex flex-col">
      {/* Curezy Logo with blue "C" */}
      <h1 className="text-2xl font-bold mb-8 tracking-wide">
        <span className="text-blue-600">C</span>urezy
      </h1>

      <nav className="space-y-4 flex-1">
        {links.map(({ name, href, icon: Icon }) => (
          <Link
            key={name}
            href={href}
            className={`flex items-center gap-3 px-4 py-2 rounded-md transition hover:bg-indigo-600 ${
              pathname === href ? 'bg-indigo-700 font-medium' : 'bg-transparent'
            }`}
          >
            <Icon size={20} />
            {name}
          </Link>
        ))}
      </nav>

      {/* Profile Link */}
      <div className="mt-auto flex items-center gap-3 p-4 bg-[#1e293b] rounded-lg">
        <Link
          href="/Doctors/profile"
          className={`flex items-center gap-3 px-4 py-2 rounded-md transition hover:bg-indigo-600 ${
            pathname === '/Doctors/profile' ? 'bg-indigo-700 font-medium' : 'bg-transparent'
          }`}
        >
          <User size={20} />
          Profile
        </Link>
      </div>
    </aside>
  );
}
