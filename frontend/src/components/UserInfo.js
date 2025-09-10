import React from "react";

const UserInfo = ({ user }) => {
  return (
    <div className="user-info">
      <span className="user-name">{user.name}</span>
    </div>
  );
};

export default UserInfo;
