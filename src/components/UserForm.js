import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

const UserForm = ({ user, onSave, onCancel }) => {
  const [activeTab, setActiveTab] = useState('basic');
  const [formData, setFormData] = useState({
    // Basic
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    alternatePhone: '',
    avatar: null,

    // Address
    address: '',
    country: '',
    state: '',
    pincode: '',

    // Education & Skills
    education: [{ degree: '', institution: '', year: '', grade: '' }],
    skills: [{ category: '', items: '' }],

    // Professional
    role: '',
    department: '',
    linkedIn: '',
    resume: null,
    resumeFileName: '',

    // Work
    workExperience: [{ company: '', position: '', duration: '', description: '', domain: '', subDomain: '', experience: '' }],

    // Misc
    bio: ''
  });

  useEffect(() => {
    if (user) {
      const [firstName = '', lastName = ''] = (user.name || '').split(' ');
      setFormData(prev => ({
        ...prev,
        ...user,
        firstName,
        lastName
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === 'avatar') {
        setFormData(prev => ({ ...prev, avatar: reader.result }));
      } else if (type === 'resume') {
        if (file.type !== 'application/pdf') {
          alert('Please upload a PDF file');
          return;
        }
        setFormData(prev => ({ ...prev, resume: reader.result, resumeFileName: file.name }));
      }
    };
    reader.readAsDataURL(file);
  };

  const addEducation = () => setFormData(prev => ({ ...prev, education: [...prev.education, { degree: '', institution: '', year: '', grade: '' }] }));
  const removeEducation = (i) => setFormData(prev => ({ ...prev, education: prev.education.filter((_, idx) => idx !== i) }));
  const updateEducation = (i, field, value) => setFormData(prev => { const ed = [...prev.education]; ed[i][field] = value; return { ...prev, education: ed }; });

  const addSkill = () => setFormData(prev => ({ ...prev, skills: [...prev.skills, { category: '', items: '' }] }));
  const removeSkill = (i) => setFormData(prev => ({ ...prev, skills: prev.skills.filter((_, idx) => idx !== i) }));
  const updateSkill = (i, field, value) => setFormData(prev => { const s = [...prev.skills]; s[i][field] = value; return { ...prev, skills: s }; });

  const addWork = () => setFormData(prev => ({ ...prev, workExperience: [...prev.workExperience, { company: '', position: '', duration: '', description: '', domain: '', subDomain: '', experience: '' }] }));
  const removeWork = (i) => setFormData(prev => ({ ...prev, workExperience: prev.workExperience.filter((_, idx) => idx !== i) }));
  const updateWork = (i, field, value) => setFormData(prev => { const w = [...prev.workExperience]; w[i][field] = value; return { ...prev, workExperience: w }; });

  const handleSubmit = (e) => { e.preventDefault(); onSave(formData); };

  const tabs = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'education', label: 'Education & skills' },
    { id: 'experience', label: 'Experience' }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{user ? 'Edit User Profile' : 'Add New User Profile'}</h2>
          <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">Close</button>
        </div>

        <div className="border-b border-gray-200 mb-6">
          <nav className="flex space-x-6">
            {tabs.map(t => (
              <button key={t.id} type="button" onClick={() => setActiveTab(t.id)} className={`pb-3 ${activeTab===t.id ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}>
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {activeTab === 'basic' && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input name="firstName" value={formData.firstName} onChange={handleChange} required className="w-full px-3 py-2 border rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input name="lastName" value={formData.lastName} onChange={handleChange} required className="w-full px-3 py-2 border rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input name="email" type="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 border rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input name="phone" type="tel" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Avatar</label>
                  <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'avatar')} className="block w-full" />
                  {formData.avatar && <img src={formData.avatar} alt="avatar" className="w-24 h-24 mt-2 rounded-full object-cover" />}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input name="address" value={formData.address} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                  <input name="country" value={formData.country} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  <input name="state" value={formData.state} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pincode</label>
                  <input name="pincode" value={formData.pincode} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div>
              <div className="mb-4 flex justify-between items-center">
                <h3 className="text-lg font-semibold">Education</h3>
                <button type="button" onClick={addEducation} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                  Add
                </button>
              </div>
              {formData.education.map((edu, i) => (
                <div key={i} className="bg-gray-50 p-4 rounded mb-3">
                  <div className="flex justify-between items-center mb-3">
                    <strong>Education #{i+1}</strong>
                    {formData.education.length > 1 && (
                      <button type="button" onClick={() => removeEducation(i)} className="text-red-600 hover:text-red-700">
                        <FontAwesomeIcon icon={faTrash} className="mr-1" />
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input placeholder="Degree" value={edu.degree} onChange={(e) => updateEducation(i,'degree', e.target.value)} className="px-3 py-2 border rounded" />
                    <input placeholder="Institution" value={edu.institution} onChange={(e) => updateEducation(i,'institution', e.target.value)} className="px-3 py-2 border rounded" />
                    <input placeholder="Year" value={edu.year} onChange={(e) => updateEducation(i,'year', e.target.value)} className="px-3 py-2 border rounded" />
                    <input placeholder="Grade" value={edu.grade} onChange={(e) => updateEducation(i,'grade', e.target.value)} className="px-3 py-2 border rounded" />
                  </div>
                </div>
              ))}

              <div className="mt-6 mb-4 flex justify-between items-center">
                <h3 className="text-lg font-semibold">Skills</h3>
                <button type="button" onClick={addSkill} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">Add</button>
              </div>
              {formData.skills.map((s, i) => (
                <div key={i} className="bg-gray-50 p-4 rounded mb-3">
                  <div className="flex justify-between items-center mb-3">
                    <strong>Category #{i+1}</strong>
                    {formData.skills.length > 1 && (
                      <button type="button" onClick={() => removeSkill(i)} className="text-red-600 hover:text-red-700">
                        <FontAwesomeIcon icon={faTrash} className="mr-1" />
                        Remove
                      </button>
                    )}
                  </div>
                  <input placeholder="Category" value={s.category} onChange={(e) => updateSkill(i,'category', e.target.value)} className="px-3 py-2 border rounded w-full mb-2" />
                  <textarea placeholder="Skills, comma separated" value={s.items} onChange={(e) => updateSkill(i,'items', e.target.value)} className="px-3 py-2 border rounded w-full" rows={2} />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'experience' && (
            <div>
              <div className="mb-4 flex justify-between items-center">
                <h3 className="text-lg font-semibold">Work Experience</h3>
                <button type="button" onClick={addWork} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">Add</button>
              </div>
              {formData.workExperience.map((w, i) => (
                <div key={i} className="bg-gray-50 p-4 rounded mb-3">
                  <div className="flex justify-between items-center mb-3">
                    <strong>Experience #{i+1}</strong>
                    {formData.workExperience.length > 1 && (
                      <button type="button" onClick={() => removeWork(i)} className="text-red-600 hover:text-red-700">
                        <FontAwesomeIcon icon={faTrash} className="mr-1" />
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input placeholder="Domain" value={w.domain} onChange={(e) => updateWork(i,'domain', e.target.value)} className="px-3 py-2 border rounded" />
                    <input placeholder="Sub-domain" value={w.subDomain} onChange={(e) => updateWork(i,'subDomain', e.target.value)} className="px-3 py-2 border rounded" />
                    <select value={w.experience} onChange={(e) => updateWork(i,'experience', e.target.value)} className="px-3 py-2 border rounded">
                      <option value="">Select experience</option>
                      <option value="Junior">Junior</option>
                      <option value="Mid">Mid</option>
                      <option value="Senior">Senior</option>
                    </select>
                  </div>
                  <div className="mt-3">
                    <input placeholder="Company" value={w.company} onChange={(e) => updateWork(i,'company', e.target.value)} className="px-3 py-2 border rounded w-full mb-2" />
                    <input placeholder="Position" value={w.position} onChange={(e) => updateWork(i,'position', e.target.value)} className="px-3 py-2 border rounded w-full mb-2" />
                    <input placeholder="Duration" value={w.duration} onChange={(e) => updateWork(i,'duration', e.target.value)} className="px-3 py-2 border rounded w-full mb-2" />
                    <textarea placeholder="Description" value={w.description} onChange={(e) => updateWork(i,'description', e.target.value)} className="px-3 py-2 border rounded w-full" rows={3} />
                  </div>
                </div>
              ))}

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
                  <input name="linkedIn" type="url" value={formData.linkedIn} onChange={handleChange} className="w-full px-3 py-2 border rounded" placeholder="https://linkedin.com/in/your-profile" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Resume (PDF)</label>
                  <input type="file" accept="application/pdf" onChange={(e) => handleFileChange(e,'resume')} className="w-full" />
                  {formData.resumeFileName && (
                    <div className="mt-2 flex items-center justify-between bg-blue-50 px-3 py-2 rounded">
                      <span className="text-sm text-blue-700">{formData.resumeFileName}</span>
                      {formData.resume && (
                        <a href={formData.resume} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-800">View</a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
            <textarea name="bio" value={formData.bio} onChange={handleChange} rows={4} className="w-full px-3 py-2 border rounded" placeholder="Tell us about yourself..." />
          </div>

          <div className="flex justify-end space-x-3">
            <button type="button" onClick={onCancel} className="px-4 py-2 border rounded hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              {user ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;