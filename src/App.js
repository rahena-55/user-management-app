// App.js
import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import UserProfile from './components/UserProfile';
import { usersData } from './data/usersData';

function App() {
  const [currentView, setCurrentView] = useState('list');
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setUsers(usersData);
      setLoading(false);
    }, 1000);
  }, []);

  const handleAddUser = () => {
    setSelectedUser(null);
    setCurrentView('form');
  };

  const handleEditUser = (userOrAction) => {
    if (userOrAction.type === 'removeEducation') {
      const updatedUser = {
        ...selectedUser,
        education: selectedUser.education.filter((_, i) => i !== userOrAction.index)
      };
      setUsers(users.map(u => u.id === selectedUser.id ? updatedUser : u));
      setSelectedUser(updatedUser);
    } else {
      setSelectedUser(userOrAction);
      setCurrentView('form');
    }
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setCurrentView('profile');
  };

  const handleSaveUser = (userData) => {
    // Transform form data to match users data structure
    const transformedData = {
      name: `${userData.firstName} ${userData.lastName}`.trim(),
      email: userData.email,
      phone: userData.phone,
      role: userData.role,
      department: userData.department,
      location: `${userData.address}, ${userData.state}, ${userData.country}`.trim(),
      bio: userData.bio,
      // Ensure avatar, resume and other fields are preserved
      avatar: userData.avatar,
      resume: userData.resume,
      resumeFileName: userData.resumeFileName,
      education: userData.education,
      skills: userData.skills,
      workExperience: userData.workExperience,
      linkedIn: userData.linkedIn,
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (selectedUser) {
      // Update existing user
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...transformedData } : u));
    } else {
      // Add new user
      const newUser = {
        id: Date.now(),
        ...transformedData
      };
      setUsers([...users, newUser]);
    }
    setCurrentView('list');
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(u => u.id !== userId));
    setCurrentView('list');
  };

  const handleBackToList = () => {
    setCurrentView('list');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {currentView === 'list' && (
          <UserList
            users={users}
            loading={loading}
            onAddUser={handleAddUser}
            onEditUser={handleEditUser}
            onViewUser={handleViewUser}
            onDeleteUser={handleDeleteUser}
          />
        )}
        
        {currentView === 'form' && (
          <UserForm
            user={selectedUser}
            onSave={handleSaveUser}
            onCancel={handleBackToList}
          />
        )}
        
        {currentView === 'profile' && (
          <UserProfile
            user={selectedUser}
            onEdit={handleEditUser}
            onBack={handleBackToList}
          />
        )}
      </div>
    </div>
  );
}

export default App;