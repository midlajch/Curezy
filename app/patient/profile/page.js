'use client';
import React, { useState, useEffect } from 'react';
import { Edit, Save } from 'lucide-react';
import Footer from '../../../Components/footer';

const ProfilePage = () => {
  const [profileData, setProfileData] = useState(null);
  const [tempProfileData, setTempProfileData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const patientId = typeof window !== 'undefined' ? localStorage.getItem('patient') : null;
  const patientData = patientId ? JSON.parse(patientId) : null;

  useEffect(() => {
    const fetchProfile = async () => {
      if (!patientData || !patientData.id) {
        setLoading(false);
        console.error('Patient ID not found in localStorage.');
        return;
      }
      try {
        const res = await fetch(`/api/patient/profile?patient_id=${patientData.id}`);
        const data = await res.json();
        setProfileData(data);
        setTempProfileData(data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch profile:', err);
        setLoading(false);
      }
    };

    fetchProfile();
  }, [patientId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTempProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = () => setIsEditing(true);

  const handleCancel = () => {
    setTempProfileData(profileData);
    setIsEditing(false);
  };

  const handleSave = async () => {
    try {
      const res = await fetch('/api/patient/updateprofile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patient_id: patientData.id, ...tempProfileData }),
      });

      if (!res.ok) throw new Error('Update failed');

      const updated = await res.json();
      setProfileData(updated);
      setIsEditing(false);
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Failed to update profile.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#0C0A1F] text-white text-sm">Loading profile...</div>
    );
  }

  if (!profileData) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#0C0A1F] text-white text-sm">Profile not found or an error occurred.</div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0C0A1F] text-gray-300 p-4 sm:p-6 md:p-8 flex flex-col items-center">
      {/* Back Button */}
      <div className="w-full max-w-3xl mb-4">
        <button
          onClick={() => window.history.back()}
          className="text-sm text-blue-400 hover:underline flex items-center gap-2"
        >
          ← Back
        </button>
      </div>

      <div className="max-w-3xl w-full space-y-6">
        <div className="text-center">
          <div className="flex justify-center">
            <img
              src={`/PatImage/${profileData.profileImage || 'default.jpg'}`}
              alt="Profile"
              className="rounded-full w-24 h-24 border-2 border-gray-600 object-cover"
            />
          </div>
          <h1 className="text-lg font-semibold mt-3">{profileData.fullName}</h1>
        </div>

        <div className="bg-[#15132B] rounded-xl border border-gray-700 p-5 space-y-5">
          {isEditing ? (
            <>
              <InputField label="Full Name" name="fullName" value={tempProfileData.fullName || ''} onChange={handleInputChange} />
              <InputField label="Email Id" name="email" value={tempProfileData.email || ''} onChange={handleInputChange} />
              <InputField label="Phone" name="phone" value={tempProfileData.phone || ''} onChange={handleInputChange} />
              <InputField label="Address" name="address" value={tempProfileData.address || ''} onChange={handleInputChange} />
              <InputField label="Blood Group" name="bloodGroup" value={tempProfileData.bloodGroup || ''} onChange={handleInputChange} />
              <InputField label="Age" name="age" value={tempProfileData.age || ''} onChange={handleInputChange} />

              <div className="flex justify-end gap-4 mt-6">
                <button
                  onClick={handleSave}
                  className="bg-blue-600 text-white px-4 py-2 text-sm rounded-md hover:bg-blue-700 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-gray-600 text-white px-4 py-2 text-sm rounded-md hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <InfoField label="Full Name" value={profileData.fullName} />
              <InfoField label="Email Id" value={profileData.email} />
              <InfoField label="Phone" value={profileData.phone} />
              <InfoField label="Address" value={profileData.address} />
              <InfoField label="Age" value={profileData.age} />
              <InfoField label="Gender" value={profileData.gender} />
              <InfoField label="Blood Group" value={profileData.bloodGroup} />

              <div className="flex justify-end">
                <button
                  onClick={handleEdit}
                  className="mt-4 border border-blue-500 text-blue-400 px-4 py-2 text-sm rounded-md hover:bg-blue-900 flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Spacing before Footer */}
      <div className="h-16" />
      <Footer />
    </div>
  );
};

const InputField = ({ label, name, value, onChange }) => (
  <div className="space-y-1">
    <label htmlFor={`edit-${name}`} className="block text-xs font-medium text-gray-400">{label}</label>
    <input
      type="text"
      id={`edit-${name}`}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-3 py-2 rounded-md bg-[#1D1B3C] text-white border border-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
    />
  </div>
);

const InfoField = ({ label, value }) => (
  <div>
    <span className="block text-xs text-gray-400">{label}:</span>
    <p className="text-sm font-medium text-white">{value}</p>
  </div>
);

export default ProfilePage;
