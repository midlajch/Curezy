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
    address: '',
    dob: '',
    gender: '',
    qualification: '',
    specialization: '',
    experience: '',
    certificate: null,
  });

  const router = useRouter(); // Initialize the router

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);

      // Also keep the actual file if needed
      setFormData(prev => ({
        ...prev,
        profileImageFile: file,  // new hidden field for uploading
      }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files[0], // certificate file
    }));
  };

  const handleGenderChange = (e) => {
    setFormData(prev => ({
      ...prev,
      gender: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      // Append normal fields
      for (const key in formData) {
        if (formData[key] && key !== 'certificate' && key !== 'profileImageFile') {
          data.append(key, formData[key]);
        }
      }

      // Append certificate file
      if (formData.certificate) {
        data.append('certificate', formData.certificate);
      }

      // Append profile image file
      if (formData.profileImageFile) {
        data.append('profileImage', formData.profileImageFile);
      }

      const response = await fetch('/api/doctor/register', {
        method: 'POST',
        body: data,
      });

      const result = await response.json();
      console.log('Server Response:', result);

      if (response.ok) {
        alert('Registration successful!');

        // Redirect to the dashboard after successful registration
        router.push('/Doctors/dashboard'); // Ensure the URL is correct
      } else {
        alert(result.message || 'Registration failed.');
      }

    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <main className="min-h-screen flex bg-[#111827] text-white">
      {/* Left Side - Form */}
      <div className="w-full md:w-2/3 lg:w-1/2 p-8 md:p-16">
        {/* Logo */}
        <h1 className="text-4xl font-bold mb-6 mt-[-10px]">
          <span className="text-blue-300">C</span>
          <span className="text-white">urezy</span>
        </h1>

        <div className="flex items-start md:justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-2xl font-semibold mb-1 flex items-center gap-2">
              Welcome <span className="text-yellow-400 text-2xl">👋</span>
            </h2>
            <p className="text-gray-400 text-sm">Let us know more about yourself</p>
          </div>
        </div>

        {/* Section: Personal Info */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Profile Image */}
          <div className="relative w-24 h-24 rounded-md overflow-hidden bg-[#374151] flex items-center justify-center mt-3 md:mt-0">
            {profileImage ? (
              <img src={profileImage} alt="Profile Preview" className="w-full h-full object-cover" />
            ) : (
              <svg className="w-8 h-8 text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            )}
            <label htmlFor="profile-image-upload" className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black bg-opacity-20 hover:bg-opacity-40 transition-opacity duration-200">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true" />
            </label>
            <input type="file" id="profile-image-upload" className="hidden" accept="image/*" onChange={handleImageChange} />
          </div>

          {/* Full Name */}
          <div>
            <label className="block mb-1 text-sm text-gray-300">Full name</label>
            <input
              type="text"
              name="fullName"
              placeholder="ex: Adam"
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 rounded-md px-4 py-2"
            />
          </div>

          {/* Email and Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm text-gray-300">Email address</label>
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 rounded-md px-4 py-2"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm text-gray-300">Phone number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 rounded-md px-4 py-2"
              />
            </div>
          </div>

          {/* Password and Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            <div>
              <label className="block mb-1 text-sm text-gray-300">Password</label>
              <input
                type="text"
                name="password"
                placeholder="Curezy@#123"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 rounded-md px-4 py-2"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm text-gray-300">Address</label>
              <input
                type="text"
                name="address"
                placeholder="1st Street ABC Block"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 rounded-md px-4 py-2"
              />
            </div>
          </div>

          {/* DOB and Gender */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            <div>
              <label className="block mb-1 text-sm text-gray-300">Date of birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleInputChange}
                className="w-full bg-gray-800 border border-gray-600 text-white rounded-md px-4 py-2"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm text-gray-300">Gender</label>
              <div className="flex gap-4 mt-1">
                <label className="flex items-center gap-2">
                  <input type="radio" name="gender" value="Male" checked={formData.gender === 'Male'} onChange={handleGenderChange} className="accent-blue-400" /> Male
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="gender" value="Female" checked={formData.gender === 'Female'} onChange={handleGenderChange} className="accent-blue-400" /> Female
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="gender" value="Other" checked={formData.gender === 'Other'} onChange={handleGenderChange} className="accent-blue-400" /> Other
                </label>
              </div>
            </div>
          </div>

          {/* Qualification and Specialization */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm text-gray-300">Qualification</label>
              <input
                type="text"
                name="qualification"
                placeholder="MBBS"
                value={formData.qualification}
                onChange={handleInputChange}
                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 rounded-md px-4 py-2"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm text-gray-300">Specialization</label>
              <input
                type="text"
                name="specialization"
                placeholder="Cardiology"
                value={formData.specialization}
                onChange={handleInputChange}
                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 rounded-md px-4 py-2"
              />
            </div>
          </div>

          {/* Work Experience and Certificate */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm text-gray-300">Work Experience</label>
              <input
                type="text"
                name="experience"
                placeholder="5 years"
                value={formData.experience}
                onChange={handleInputChange}
                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-400 rounded-md px-4 py-2"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm text-gray-300">Certificate Proof</label>
              <input
                type="file"
                name="certificate"
                onChange={handleFileChange}
                className="w-full bg-gray-800 border border-gray-600 text-white rounded-md px-4 py-2"
              />
            </div>
          </div>

          {/* Consent and Privacy */}
          <div>
            <h4 className="text-lg font-semibold mb-2 mt-6">Consent and Privacy</h4>
            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" />
                <span className="text-sm">We dedicate ourselves to providing ethical and evidence-based medical care, always prioritizing the patient's well-being and best interests.</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" />
                <span className="text-sm">Our practice ensures responsible handling of patient health information, strictly adhering to privacy laws and maintaining confidentiality at all times.</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" />
                <span className="text-sm">I agree to the privacy policy and terms of service.</span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="w-full py-3 mt-6 bg-blue-500 text-white font-semibold rounded-md">
            Register Now
          </button>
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
 