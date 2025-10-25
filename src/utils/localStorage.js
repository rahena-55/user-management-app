export const saveUsersToLocalStorage = (users) => {
  try {
    localStorage.setItem('userProfiles', JSON.stringify(users));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const getUsersFromLocalStorage = () => {
  try {
    const users = localStorage.getItem('userProfiles');
    return users ? JSON.parse(users) : null;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};