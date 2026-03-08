import React from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTask from "../other/AllTask";

const AdminDashboard = (props) => {
  return (
    <div className="p-8 md:p-12 bg-slate-900 min-h-screen flex flex-col gap-10">
      <Header changeUser={props.changeUser} />
      <div className="max-w-[1400px] mx-auto w-full flex flex-col gap-10">
        <CreateTask refreshData={props.refreshData} setUserData={props.setUserData} authData={props.authData} />
        <AllTask authData={props.authData} />
      </div>
    </div>
  );
};

export default AdminDashboard;
