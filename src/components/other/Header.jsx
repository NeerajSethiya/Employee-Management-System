import React from "react";

const Header = (props) => {
  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    props.changeUser("");
  };

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-medium text-text-secondary">
        Hello <br />
        <span className="text-3xl font-semibold text-text-primary">
          username 🖐️
        </span>
      </h1>

      <button
        onClick={logOutUser}
        className="bg-error hover:bg-error/80 text-white px-5 py-2 rounded text-lg font-medium transition"
      >
        LogOut
      </button>
    </div>
  );
};

export default Header;
