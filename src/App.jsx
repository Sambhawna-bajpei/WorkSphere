import { useContext, useEffect, useState } from "react";
import Login from "./components/auth/login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { getLocalStorage, setLocalStorage } from "./utils/localStorage";
import { AuthContext } from "./context/AuthProvider";

function App() {
  const [user, setuser] = useState(null);
  const [loggedInUserData, setloggedInUserData] = useState(null);
  const { userData: authData, setUserData } = useContext(AuthContext);

  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser');
    
    if(loggedInUser){
      try {
        // Ensure it's not just whitespace or invalid string representation
        if (loggedInUser.trim().length > 0 && loggedInUser !== 'undefined' && loggedInUser !== 'null') {
          const userData = JSON.parse(loggedInUser);
          const role = userData.role === "employees" ? "employee" : userData.role;
          setuser(role);
          if (userData.data) {
            setloggedInUserData(userData.data);
          }
        } else {
          localStorage.removeItem('loggedInUser');
        }
      } catch (e) {
        console.error("Failed to parse loggedInUser from localStorage:", e);
        localStorage.removeItem('loggedInUser'); // Clear corrupted data
      }
    }
  }, []);

  useEffect(() => {
    if (user === 'employee' && authData?.employees) {
      const employee = authData.employees.find(e => e.id === loggedInUserData?.id);
      if (employee) {
        setloggedInUserData(employee);
      }
    }
  }, [authData, user]);

  const refreshLoggedInUserData = () => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      if (userData.data) {
        setloggedInUserData(userData.data);
      }
    }
  };

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setuser("admin");
      // store only role for admin (no user data needed)
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (authData) {
      const employee = authData.employees.find(
        (e) => email == e.email && password == e.password,
      );
      if (employee) {
        setuser("employee");
        setloggedInUserData(employee);
        // persist role and employee details so reload can recover them
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: employee }),
        );
      } else {
        alert("Invalid credentials");
      }
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      {/* show login when there is no user */}
      {!user ? <Login handleLogin={handleLogin} /> : null}
      {/* only render a dashboard once someone is logged in */}
      {user && (user === "admin" ? <AdminDashboard changeUser={setuser} refreshData={refreshLoggedInUserData} setUserData={setUserData} authData={authData}/> : <EmployeeDashboard changeUser={setuser} data = {loggedInUserData} />)}
    </>
  );
}

export default App;
