import React from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTask from "../other/AllTask";

const AdminDashboard = (props) => {
  return (
    <div className="h-screen w-full p-10">
      <Header changeUser={props.changeUser} />
      <CreateTask refreshData={props.refreshData} setUserData={props.setUserData} authData={props.authData} />
      <AllTask authData={props.authData} />
    </div>
  );
};

export default AdminDashboard;
