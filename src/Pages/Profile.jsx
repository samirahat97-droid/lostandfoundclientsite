import React, { useContext } from "react";
import { AuthContext } from "../Authprovider/Authprovider";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">My Profile</h1>

        {user?.photoURL ? (
          <img
            src={user.photoURL}
            alt="User"
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-indigo-400"
          />
        ) : (
          <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-indigo-600 text-white flex items-center justify-center text-3xl font-bold">
            {user?.displayName?.charAt(0) || "U"}
          </div>
        )}

        <h2 className="text-2xl font-bold text-slate-800">
          {user?.displayName || "User Name"}
        </h2>
        <p className="text-slate-600 mt-2">{user?.email || "No email found"}</p>
      </div>
    </div>
  );
};

export default Profile;