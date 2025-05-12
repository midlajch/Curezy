'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';


export default function RegisterPage() {
  const [profileImage, setProfileImage] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    age: '',
    gender: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    insuranceProvider: '',
    insurancePolicyNumber: '',
    allergies: '',
    medications: '',
    bloodGroup: '',
    country: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);  // Store base64 string for image preview
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      // Send the image as a base64 string and the rest of the form data
      const res = await fetch('/api/patient/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, profileImage }),  // Include profile image as base64
      });

      if (res.ok) {
        setMessage('Registration successful!');
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          password: '',
          age: '',
          gender: '',
          emergencyContactName: '',
          emergencyContactPhone: '',
          insuranceProvider: '',
          insurancePolicyNumber: '',
          allergies: '',
          medications: '',
          bloodGroup: '',
          country: '',
        });
        setProfileImage(null);
        setTimeout(() => {
          router.push('../patientlogin'); 
        }, 1500); 
        
      } else {
        const errorData = await res.json();
        setMessage(errorData.error || 'Registration failed');
      }
    } catch (error) {
      console.error('Submit error:', error);
      setMessage('Something went wrong!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex bg-[#111827] text-white">
      <div className="w-full md:w-2/3 lg:w-1/2 p-8 md:p-16">
        <h1 className="text-4xl font-bold mb-6 mt-[-10px]">
          <span className="text-blue-300">C</span>
          <span className="text-white">urezy</span>
        </h1>

        <div className="flex items-start md:justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold mb-1">Welcome <span className="text-yellow-400 text-2xl">👋</span></h2>
            <p className="text-gray-400 text-sm">Let us know more about yourself</p>
          </div>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Profile Image Upload */}
          <div className="relative w-24 h-24 rounded-md overflow-hidden bg-[#374151] flex items-center justify-center mt-3 md:mt-0">
            {profileImage ? (
              <img src={profileImage} alt="Profile Preview" className="w-full h-full object-cover" />
            ) : (
              <svg className="w-8 h-8 text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" d="M17.982 18.725A7.488..." />
              </svg>
            )}
            <label htmlFor="profile-image-upload" className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black bg-opacity-20 hover:bg-opacity-40 transition-opacity duration-200">
              <span className="text-white">Upload</span>
            </label>
            <input type="file" id="profile-image-upload" className="hidden" accept="image/*" onChange={handleImageChange} />
          </div>

          {/* Inputs */}
          <input type="text" name="fullName" placeholder="Full name" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.fullName} onChange={handleChange} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="email" name="email" placeholder="Email" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.email} onChange={handleChange} />
            <input type="tel" name="phone" placeholder="Phone" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.phone} onChange={handleChange} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="password" name="password" placeholder="Password" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.password} onChange={handleChange} />
            <input type="number" name="age" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white" value={formData.age} onChange={handleChange} />
          </div>

          <select name="gender" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white" value={formData.gender} onChange={handleChange}>
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="emergencyContactName" placeholder="Emergency contact name" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.emergencyContactName} onChange={handleChange} />
            <input type="tel" name="emergencyContactPhone" placeholder="Emergency contact phone" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.emergencyContactPhone} onChange={handleChange} />
          </div>

          <input type="text" name="insuranceProvider" placeholder="Insurance provider" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.insuranceProvider} onChange={handleChange} />

          <input type="text" name="insurancePolicyNumber" placeholder="Insurance policy number" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.insurancePolicyNumber} onChange={handleChange} />

          <input type="text" name="allergies" placeholder="Allergies" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.allergies} onChange={handleChange} />

          <input type="text" name="medications" placeholder="Medications" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.medications} onChange={handleChange} />

          <select name="bloodGroup" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white" value={formData.bloodGroup} onChange={handleChange}>
            <option value="">Select blood group</option>
            <option value="A+">A+</option>
            <option value="B+">B+</option>
            <option value="AB+">AB+</option>
            <option value="O+">O+</option>
            <option value="A-">A-</option>
            <option value="B-">B-</option>
            <option value="AB-">AB-</option>
            <option value="O-">O-</option>
          </select>

          <input type="text" name="country" placeholder="Country" className="w-full bg-[#1f2937] border border-[#374151] rounded-md px-4 py-2 text-white placeholder-gray-400" value={formData.country} onChange={handleChange} />

          <button type="submit" className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition">
            {isSubmitting ? 'Submitting...' : 'Submit and continue'}
          </button>

          {message && <p className="text-center mt-2 text-sm text-yellow-400">{message}</p>}
        </form>
      </div>

      {/* Right Image */}
      <div className="hidden md:flex justify-center items-center w-1/3 lg:w-1/2 h-screen mt-36">
        <div className="relative w-[300px] md:w-[400px]">
          <div className="rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] overflow-hidden shadow-xl">
            <img src="/images/patreg.png" alt="Illustration" className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </main>
  );
}
