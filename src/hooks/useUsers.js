import { useState, useEffect } from 'react';
import { getUsersFromLocalStorage, saveUsersToLocalStorage } from '../utils/localStorage';
import { usersData } from '../data/usersData';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUsers = () => {
      try {
        setLoading(true);
        const savedUsers = getUsersFromLocalStorage();
        
        if (savedUsers && savedUsers.length > 0) {
          setUsers(savedUsers);
        } else {
          setUsers(usersData);
          saveUsersToLocalStorage(usersData);
        }
      } catch (err) {
        setError('Failed to load users');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const updateUsers = (newUsers) => {
    setUsers(newUsers);
    saveUsersToLocalStorage(newUsers);
  };

  return { users, loading, error, updateUsers };
};