'use client';
import React, { useState, useEffect } from 'react';
import { Edit, Save } from 'lucide-react';
import Layout from '../../../Components/layouts';
import Footer from '../../../Components/footer';

const ProfilePage = () => {
  const [profileData, setProfileData] = useState(null);
  const [tempProfileData, setTempProfileData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const patientId = typeof window !== 'undefined' ? localStorage.getItem('patient') : null;
  const patientData = JSON.parse(patientId);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`/api/patient/profile?patient_id=${patientData.id}`);
        const data = await res.json();
        setProfileData(data);
        setTempProfileData(data);
        setLoading(false);
        console.log('-->', data);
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
        body: JSON.stringify({ patient_id: patientId, ...tempProfileData }),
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
      <Layout>
        <div className="min-h-screen flex justify-center items-center text-white text-sm">Loading profile...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-[#0C0A1F] text-gray-300 p-4 sm:p-6 md:p-8 pb-24">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center">
            <div className="flex justify-center">
              <img
                src={`/api/patientimage/${profileData.profileImage || 'default.jpg'}`}
                alt="Profile"
                className="rounded-full w-24 h-24 border-2 border-gray-600 object-cover"
              />
            </div>
            <h1 className="text-lg font-semibold mt-3">{profileData.fullName}</h1>
          </div>

          <div className="bg-[#15132B] rounded-xl border border-gray-700 p-5 space-y-5">
            {isEditing ? (
              <>
                <InputField label="Full Name" name="fullname" value={tempProfileData.fullName} onChange={handleInputChange} />
                <InputField label="Email Id" name="email" value={tempProfileData.email} onChange={handleInputChange} />
                <InputField label="Phone" name="phone" value={tempProfileData.phone} onChange={handleInputChange} />
                <InputField label="address" name="address" value={tempProfileData.address} onChange={handleInputChange} />
                <InputField label="Blood Group" name="bloodGroup" value={tempProfileData.bloodGroup} onChange={handleInputChange} />
                <InputField label="age" name="age" value={tempProfileData.age} onChange={handleInputChange} />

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
                <InfoField label="address" value={profileData.address} />
                <InfoField label="Age" value={profileData.age} />
                <InfoField label="Gender" value={profileData.gender} />
                <InfoField label="Blood Group" value={profileData.bloodGroup} />

                <button
                  onClick={handleEdit}
                  className="mt-4 border border-blue-500 text-blue-400 px-4 py-2 text-sm rounded-md hover:bg-blue-900 flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </Layout>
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
