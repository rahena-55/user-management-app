import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap, faUserTie, faCode, faFileAlt, faTrash } from "@fortawesome/free-solid-svg-icons";

const UserProfile = ({ user, onEdit, onBack }) => {
  const [activeTab, setActiveTab] = useState("basic");

  const tabs = [
    { id: "basic", label: "Basic Info", icon: faFileAlt },
    { id: "education", label: "Education", icon: faGraduationCap },
    { id: "skills", label: "Skills", icon: faCode },
    { id: "work", label: "Work Experience", icon: faUserTie }
  ];

  const renderBasicInfo = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-2">Contact Information</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <FontAwesomeIcon icon={faFileAlt} className="text-gray-400 w-6 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Email</p>
                <p className="text-gray-600">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center">
              <FontAwesomeIcon icon={faFileAlt} className="text-gray-400 w-6 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Phone</p>
                <p className="text-gray-600">{user.phone || "Not provided"}</p>
              </div>
            </div>
            <div className="flex items-center">
              <FontAwesomeIcon icon={faFileAlt} className="text-gray-400 w-6 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Location</p>
                <p className="text-gray-600">{user.location || "Not provided"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-2">Professional Information</h3>
          <div className="space-y-3">
            <div>
              <p className="font-medium text-gray-900">Role</p>
              <p className="text-gray-600">{user.role || "Not specified"}</p>
            </div>
            <div>
              <p className="font-medium text-gray-900">Department</p>
              <p className="text-gray-600">{user.department || "Not specified"}</p>
            </div>
            {user.linkedIn && (
              <div>
                <p className="font-medium text-gray-900">LinkedIn</p>
                <a 
                  href={user.linkedIn} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  View Profile
                </a>
              </div>
            )}
            {user.resume && (
              <div>
                <p className="font-medium text-gray-900">Resume</p>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">{user.resumeFileName}</span>
                  <button
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = user.resume;
                      link.download = user.resumeFileName;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="inline-flex items-center px-3 py-1 border border-blue-300 text-sm leading-5 font-medium rounded-md text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:border-blue-400 focus:shadow-outline-blue active:bg-blue-200 transition ease-in-out duration-150"
                  >
                    <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z" />
                    </svg>
                    Download PDF
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {user.bio && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Bio</h3>
            <p className="text-gray-600 leading-relaxed">{user.bio}</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center overflow-hidden">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold">
                    {user.name.split(" ").map(n => n[0]).join("")}
                  </span>
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold">{user.name}</h1>
                <p className="text-blue-100 text-lg">{user.role}</p>
                <p className="text-blue-100">{user.department}</p>
              </div>
            </div>
            {onEdit && (
              <button
                onClick={onEdit}
                className="text-white hover:text-blue-200"
              >
                <FontAwesomeIcon icon={faFileAlt} className="text-2xl" />
              </button>
            )}
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="border-b border-gray-200">
          <div className="flex space-x-8 p-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 pb-4 px-2 border-b-2 transition-colors duration-200 ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <FontAwesomeIcon icon={tab.icon} className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {activeTab === "basic" && renderBasicInfo()}

          {activeTab === "education" && (
            <div className="space-y-6">
              {user.education?.map((edu, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg relative">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      onEdit({ type: 'removeEducation', index });
                    }}
                    className="absolute top-4 right-4 text-red-400 hover:text-red-600 bg-white rounded-full p-2 shadow-sm"
                    title="Delete education"
                  >
                    <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
                  </button>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">{edu.degree}</h3>
                  <div className="space-y-2">
                    <p className="text-gray-600"><span className="font-medium">Institution:</span> {edu.institution}</p>
                    <p className="text-gray-600"><span className="font-medium">Year:</span> {edu.year}</p>
                    {edu.grade && (
                      <p className="text-gray-600"><span className="font-medium">Grade:</span> {edu.grade}</p>
                    )}
                  </div>
                </div>
              ))}
              {(!user.education || user.education.length === 0) && (
                <p className="text-gray-500 italic">No education details available</p>
              )}
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-6">
              {user.skills?.map((skillGroup, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-3">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.split(",").map((skill, i) => (
                      <span
                        key={i}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                      >
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              {(!user.skills || user.skills.length === 0) && (
                <p className="text-gray-500 italic">No skills listed</p>
              )}
            </div>
          )}

          {activeTab === "work" && (
            <div className="space-y-6">
              {user.workExperience?.map((exp, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg text-gray-900">{exp.position}</h3>
                    <span className="text-gray-500 text-sm">{exp.duration}</span>
                  </div>
                  <p className="text-gray-700 font-medium mb-2">{exp.company}</p>
                  {exp.description && (
                    <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                  )}
                </div>
              ))}
              {(!user.workExperience || user.workExperience.length === 0) && (
                <p className="text-gray-500 italic">No work experience listed</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
