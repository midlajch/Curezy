'use client';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import Sidebar from '../../../Components/sidebar';
import { useEffect, useState } from 'react';

export default function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    cancelled: 0
  });
  const [chartData, setChartData] = useState([]); // New state for dynamic chart data

  useEffect(() => {
    const doctorData = localStorage.getItem('doctor');
    if (doctorData) {
      const parsed = JSON.parse(doctorData);
      setDoctor(parsed);
  
      // Fetch stats and weekly trend
      fetch('/api/doctor/stats', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: parsed.email })
      })
        .then(res => res.json())
        .then(data => {
          if (!data.error) {
            setStats(data.stats); // Update stats like total, pending, completed, cancelled
  
            // Build 7-day range (today and last 6 days)
            const today = new Date();
            const past7Days = Array.from({ length: 7 }, (_, i) => {
              const d = new Date(today);
              d.setDate(d.getDate() - (6 - i));
              return d.toISOString().split('T')[0];
            });
  
            // Create map of fetched appointment data
            const trendMap = {};
            data.appointmentsTrend.forEach(item => {
              trendMap[item.date] = item.appointments;
            });
  
            // Merge and fill zeros for missing days
            const filledChartData = past7Days.map(date => ({
              date,
              appointments: trendMap[date] || 0
            }));
  
            setChartData(filledChartData);
          } else {
            console.error(data.error);
          }
        })
        .catch(err => console.error('Stats fetch error:', err));
    }
  }, []);
  

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <main className="p-6 space-y-8">
          {/* Greeting */}
          <div>
            <h1 className="text-2xl font-bold mb-2">
              👋 Welcome back{doctor ? `, Dr. ${doctor.fullName}` : '...'}
            </h1>
            <p className="text-slate-400 mb-4">Here's a quick summary of your clinic activity.</p>
          </div>

          {/* Section 1: Stats */}
          <div className="bg-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-6">Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard label="Total Appointments" value={stats.total} />
            <StatCard label="Pending Appointments" value={stats.pending} />
            <StatCard label="Completed Appointments" value={stats.completed} />
            <StatCard label="Cancelled Appointments" value={stats.cancelled} />

            </div>
          </div>

          {/* Section 2: Chart */}
          <div>
            <h1 className="text-2xl font-bold mb-2">📊 Appointment Trends</h1>
            <p className="text-slate-400 mb-4">Track your weekly appointment activity.</p>
            <div className="bg-slate-800 rounded-xl p-6 space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-4">7-Day Appointment Trend</h2>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData}>
                    <XAxis dataKey="date" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1e293b',
                        borderColor: '#334155',
                        color: 'white'
                      }}
                      labelStyle={{ color: '#cbd5e1' }}
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    />
                    <Bar dataKey="appointments" fill="#6366f1" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Section 3: Quick Actions */}
          <div>
  <h1 className="text-2xl font-bold mb-2">⚡ Quick Actions</h1>
  <p className="text-slate-400 mb-4">What would you like to do next?</p>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <QuickActionCard
      title="View All Appointments"
      desc="See all appointments scheduled with you."
      link="/Doctors/appointments"
    />
    <QuickActionCard
      title="Patient Summary"
      desc="Check the list of all patients."
      link="/Doctors/patients"
    />
  </div>
</div>
        </main>
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-slate-700 hover:bg-slate-600 transition rounded-xl p-5 shadow-lg transform hover:scale-[1.02]">
      <div className="text-sm text-slate-300">{label}</div>
      <div className="text-3xl font-bold mt-1">{value}</div>
    </div>
  );
}


function QuickActionCard({ title, desc, link }) {
  return (
    <div className="bg-slate-800 hover:bg-slate-700 p-5 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-sm text-slate-400">{desc}</p>
      <Link
        href={link}
        className="mt-3 inline-block px-4 py-2 bg-indigo-600 rounded-md text-white"
      >
        {title}
      </Link>
    </div>
  );
}
