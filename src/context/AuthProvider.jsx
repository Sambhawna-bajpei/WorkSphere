import React,{ createContext } from 'react';
import { getLocalStorage, setLocalStorage } from '../utils/localStorage';
import { useState } from 'react';
import { useEffect } from 'react';

export const AuthContext = createContext();

const AuthProvider = ({children}) => {
  const [userData, setUserData] = useState({ employees: [], admin: false });

  useEffect(() => {
    setLocalStorage();
    const {employees, admin} = getLocalStorage();
    if (employees) {
      setUserData({employees, admin});
    }
  }, []);
  

  return (
    <div>
      <AuthContext.Provider value={{ userData, setUserData }}>
        {children}
      </AuthContext.Provider>
      
    </div>
  );
}

export default AuthProvider;
