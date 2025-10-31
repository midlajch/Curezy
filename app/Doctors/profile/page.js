'use client';

import { useState, useEffect } from 'react';

export default function DoctorProfilePage() {
  const [formData, setFormData] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const doctorData = JSON.parse(localStorage.getItem('doctor'));
      if (doctorData && doctorData.id) {
        fetch(`/api/doctor/profile?id=${doctorData.id}`)
          .then(res => res.json())
          .then(data => {
            setFormData(data);
            if (data.profileImage) {
              setProfileImage(`/Docimage/${data.profileImage}`);
            }
          });
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEditToggle = async () => {
    if (isEditing) {
      const doctorData = JSON.parse(localStorage.getItem('doctor'));

      const res = await fetch('/api/doctor/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: doctorData.id, ...formData }),
      });

      const result = await res.json();
      setMessage(result.message);
      setTimeout(() => setMessage(''), 4000);
    }
    setIsEditing(!isEditing);
  };

  if (!formData) {
    return <div className="text-white text-center mt-10">Loading profile...</div>;
  }

  return (
    <main className="min-h-screen bg-[#111827] text-white p-6">
      <div className="flex justify-between items-center mb-8 relative">
  {/* Back Button on the left */}
  <button
    className="absolute left-0 bg-blue-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
    onClick={() => window.history.back()}
  >
    Back
  </button>

  {/* Curezy logo centered */}
  <h1 className="text-3xl font-bold text-center w-full text-blue-500">
    C<span className="text-white">urezy</span>
  </h1>
</div>


      <div className="max-w-4xl mx-auto bg-gray-800 rounded-xl p-8 shadow-lg">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-28 h-28 rounded-full overflow-hidden bg-gray-700 shadow-md">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-400 flex items-center justify-center h-full">No Image</span>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-semibold">{formData.fullName}</h2>
            <p className="text-sm text-gray-400">{formData.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <EditableInfoBox label="Phone" name="phone" value={formData.phone} editable={isEditing} onChange={handleChange} />
          <EditableInfoBox label="Gender" name="gender" value={formData.gender} editable={isEditing} onChange={handleChange} />
          <EditableInfoBox label="Date of Birth" name="dob" value={formData.dob} editable={isEditing} onChange={handleChange} />
          <EditableInfoBox label="Address" name="address" value={formData.address} editable={isEditing} onChange={handleChange} />
          <EditableInfoBox label="Qualification" name="qualification" value={formData.qualification} editable={isEditing} onChange={handleChange} />
          <EditableInfoBox label="Specialization" name="specialization" value={formData.specialization} editable={isEditing} onChange={handleChange} />
          <EditableInfoBox label="Experience" name="experience" value={formData.experience} editable={isEditing} onChange={handleChange} />
        </div>

        <div className="flex justify-end mt-4">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
            onClick={handleEditToggle}
          >
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {message && <p className="text-green-400 text-sm mt-8 text-center">{message}</p>}
    </main>
  );
}

function EditableInfoBox({ label, name, value, editable, onChange }) {
  return (
    <div className="bg-gray-700 p-4 rounded-md">
      <h4 className="text-gray-400 mb-1">{label}</h4>
      {editable ? (
        <input
          type={name === 'dob' ? 'date' : 'text'}
          name={name}
          value={value || ''}
          onChange={onChange}
          className="w-full bg-gray-800 text-white border border-gray-600 rounded px-2 py-1"
        />
      ) : (
        <p className="text-white font-medium">{value || 'N/A'}</p>
      )}
    </div>
  );
}
