// components/UserCard.js
import React from 'react';

const UserCard = ({ user, onEdit, onView, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-blue-600 font-semibold text-lg">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </span>
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.role}</p>
            </div>
          </div>
          <div className="relative">
            <button className="text-gray-400 hover:text-gray-600 p-2">
              <i className="fas fa-ellipsis-v"></i>
            </button>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <i className="fas fa-envelope text-gray-400 w-5 mr-2"></i>
            <span className="truncate">{user.email}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <i className="fas fa-phone text-gray-400 w-5 mr-2"></i>
            <span>{user.phone}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <i className="fas fa-map-marker-alt text-gray-400 w-5 mr-2"></i>
            <span>{user.location}</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <button
            onClick={() => onView(user)}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm"
          >
            View Profile
          </button>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(user)}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600"
            >
              <i className="fas fa-edit text-sm"></i>
            </button>
            <button
              onClick={() => onDelete(user.id)}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600"
            >
              <i className="fas fa-trash text-sm"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;