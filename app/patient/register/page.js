'use client';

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
        setProfileImage(reader.result);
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
      const res = await fetch('/api/patient/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, profileImage }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage('Registration successful!');
        setTimeout(() => router.push('../patientlogin'), 1500);
      } else {
        setMessage(data.error || 'Registration failed');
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
      {/* Left Side - Form */}
      <div className="w-full md:w-2/3 lg:w-1/2 p-8 md:p-16">
        <h1 className="text-4xl font-bold mb-6 mt-[-10px]">
          <span className="text-blue-300">C</span>
          <span className="text-white">urezy</span>
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="relative w-24 h-24 rounded-md overflow-hidden bg-[#374151]">
            {profileImage ? (
              <img src={profileImage} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm text-gray-400">Upload</div>
            )}
            <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer" />
          </div>

          <input type="text" name="fullName" placeholder="Full name" value={formData.fullName} onChange={handleChange} className="w-full bg-[#1f2937] p-2 rounded-md" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="bg-[#1f2937] p-2 rounded-md" />
            <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className="bg-[#1f2937] p-2 rounded-md" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="bg-[#1f2937] p-2 rounded-md" />
            <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} className="bg-[#1f2937] p-2 rounded-md" />
          </div>

          <select name="gender" value={formData.gender} onChange={handleChange} className="w-full bg-[#1f2937] p-2 rounded-md">
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="emergencyContactName" placeholder="Emergency contact name" value={formData.emergencyContactName} onChange={handleChange} className="bg-[#1f2937] p-2 rounded-md" />
            <input type="tel" name="emergencyContactPhone" placeholder="Emergency contact phone" value={formData.emergencyContactPhone} onChange={handleChange} className="bg-[#1f2937] p-2 rounded-md" />
          </div>

          <input type="text" name="insuranceProvider" placeholder="Insurance provider" value={formData.insuranceProvider} onChange={handleChange} className="w-full bg-[#1f2937] p-2 rounded-md" />
          <input type="text" name="insurancePolicyNumber" placeholder="Insurance policy number" value={formData.insurancePolicyNumber} onChange={handleChange} className="w-full bg-[#1f2937] p-2 rounded-md" />
          <input type="text" name="allergies" placeholder="Allergies" value={formData.allergies} onChange={handleChange} className="w-full bg-[#1f2937] p-2 rounded-md" />
          <input type="text" name="medications" placeholder="Medications" value={formData.medications} onChange={handleChange} className="w-full bg-[#1f2937] p-2 rounded-md" />

          <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="w-full bg-[#1f2937] p-2 rounded-md">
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

          <input type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} className="w-full bg-[#1f2937] p-2 rounded-md" />

          <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md">
            {isSubmitting ? 'Submitting...' : 'Register'}
          </button>

          {message && <p className="text-sm text-center mt-2">{message}</p>}
        </form>
      </div>

      {/* Right Side - Image */}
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
