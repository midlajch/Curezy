'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('/api/patient/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Store only the patient ID to avoid confusion
        console.log(data);
        localStorage.setItem('patient', JSON.stringify(data)); 
        router.push('/patient/home');
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('An error occurred. Try again.');
    }
  };

  return (
    <main className="min-h-screen flex">
       <button
    className="absolute left-0 bg-blue-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
    onClick={() => window.history.back()}
  >
    Back
  </button>
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-[#111827] px-6">
        <div className="max-w-md w-full space-y-8">
          <h1 className="text-3xl font-bold mb-8">
  <span className="text-blue-400">C</span>
  <span className="text-white">urezy</span>
</h1>


          <div>
            <h2 className="text-2xl font-semibold text-white">Hi there, ....</h2>
            <p className="text-sm text-gray-400 mt-1">Get Started with Appointments.</p>
          </div>

          <form className="space-y-5 mt-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Email address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Password</label>
              <input
                type="password"
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-blue-700 hover:bg-blue-600 text-white rounded-md transition"
            >
              Get Started
            </button>
          </form>

          <p className="text-sm text-gray-400 mt-4 text-center">
            Don’t have an account?{' '}
            <Link href="/patient/register" className="text-blue-400 hover:underline">
              Create a new account
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden md:block w-1/2 h-full">
        <img
          src="/images/patlogin.png"
          alt="Doctor Login"
          className="w-full h-screen object-cover"
        />
      </div>
    </main>
  );
}
