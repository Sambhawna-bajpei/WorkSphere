import React from "react";

const Header = (props = {}) => {
    const logOutUser = () =>{
        localStorage.setItem('loggedInUser', ' ' );
        props.changeUser('');
        
        
        window.location.reload();
    }
    // default data object avoids undefined access after reload
    return (
        <div className="flex items-end justify-between">
            <h1 className="text-2xl font-medium">
              Hello! <br />
              <span className="text-3xl font-semibold">
                {props.data?.firstName || "Admin"}👋
              </span>
            </h1>
            <button onClick={logOutUser}
                className="bg-red-500 text-white px-4 py-2 rounded-md"> Log Out</button>
        </div>
    )
}

export default Header