'use client';
import Sidebar from '../../../components/sidebar'; // Sidebar import

export default function Prescription() {
  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col p-6">
        <h1 className="text-2xl font-bold mb-6">Prescription</h1>

        {/* Placeholder Content */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-lg text-center">
          <h2 className="text-xl font-semibold text-gray-300">This feature is coming soon!</h2>
          <p className="mt-4 text-gray-400">
            We are working hard to bring the prescription management feature. Stay tuned for updates.
          </p>
        </div>
      </div>
    </div>
  );
}
