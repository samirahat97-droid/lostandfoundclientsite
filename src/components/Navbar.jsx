// import React, { useContext } from "react";
// import { Link, NavLink } from "react-router";
// import { toast } from "react-toastify";
// import Swal from "sweetalert2";
// import { AuthContext } from "../Authprovider/Authprovider";

// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);

//   const handlelogout = () => {
//     logout()
//       .then(() => {
//         Swal.fire({
//           title: "Logged Out",
//           text: "Logout Successfully",
//           icon: "success",
//         });
//       })
//       .catch((error) => {
//         toast.error(error.message);
//       });
//   };

//   const navLinkClass = ({ isActive }) =>
//     `px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
//       isActive
//         ? "text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md shadow-indigo-500/40"
//         : "text-gray-300 hover:text-white hover:bg-gray-800/60 hover:shadow-lg hover:shadow-indigo-500/30"
//     }`;

//   const links = (
//     <>
//       <li>
//         <NavLink to="/" className={navLinkClass}>
//           Home
//         </NavLink>
//       </li>

//       <li>
//         <NavLink to="/found-items" className={navLinkClass}>
//           Found Items
//         </NavLink>
//       </li>

//       <li>
//         <NavLink to="/all-items" className={navLinkClass}>
//           All Lost & Found Items
//         </NavLink>
//       </li>

//       <li>
//         <NavLink to="/add-item" className={navLinkClass}>
//           Add Item
//         </NavLink>
//       </li>

//       <li>
//         <NavLink to="/my-items" className={navLinkClass}>
//           My Items
//         </NavLink>
//       </li>
//       <li>
//         <NavLink to="/my-claims" className={navLinkClass}>
//           My Claims
//         </NavLink>
//       </li>

//       <li>
//         <NavLink to="/manage-claims" className={navLinkClass}>
//           Manage Claims
//         </NavLink>
//       </li>
//     </>
//   );
//   return (
//     <div className="sticky top-0 z-50 backdrop-blur-md bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-opacity-95 shadow-lg">
//       <div className="navbar px-4 md:px-8 lg:px-12 text-white">
//         {/* Left */}
//         <div className="navbar-start">
//           {/* Mobile Menu */}
//           <div className="dropdown">
//             <div
//               tabIndex={0}
//               role="button"
//               className="btn btn-ghost lg:hidden text-white hover:bg-slate-800/60"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-6 w-6"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               </svg>
//             </div>

//             <ul
//               tabIndex={0}
//               className="menu menu-sm dropdown-content bg-slate-900/95 text-white rounded-xl z-[100] mt-3 w-56 p-2 shadow-lg border border-slate-700"
//             >
//               {links}
//             </ul>
//           </div>

//           {/* Brand */}
//           <Link
//             to="/"
//             className="flex items-center gap-2 hover:scale-105 transition-transform duration-300"
//           >
//             <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg">
//               LF
//             </div>

//             <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight">
//               Lost & Found
//             </span>
//           </Link>
//         </div>

//         {/* Center */}
//         <div className="navbar-center hidden lg:flex">
//           <ul className="menu menu-horizontal px-1 space-x-2">{links}</ul>
//         </div>

//         {/* Right */}
//         <div className="navbar-end space-x-3">
//           {user ? (
//             <>
//               <div className="flex items-center space-x-3">
//                 {user.photoURL ? (
//                   <Link to="/profile">
//                     <img
//                       src={user.photoURL}
//                       alt="User"
//                       className="w-9 h-9 rounded-full border-2 border-indigo-400 hover:scale-105 transition-transform duration-200 shadow-lg shadow-indigo-500/30"
//                     />
//                   </Link>
//                 ) : (
//                   <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold shadow-lg shadow-indigo-500/30">
//                     {user.displayName?.charAt(0) || "U"}
//                   </div>
//                 )}
//                 <span className="font-semibold text-sm hidden sm:inline text-gray-300">
//                   {user.displayName || "User"}
//                 </span>
//               </div>

//               <button
//                 onClick={handlelogout}
//                 className="btn btn-sm md:btn-md bg-gradient-to-r from-red-500 to-pink-600 text-white border-none hover:opacity-90 shadow-lg shadow-red-500/30"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link
//                 to="/login"
//                 className="btn btn-sm md:btn-md bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-none hover:opacity-90 shadow-lg shadow-indigo-500/30"
//               >
//                 Login
//               </Link>

//               <Link
//                 to="/register"
//                 className="btn btn-sm md:btn-md bg-gradient-to-r from-pink-500 to-red-500 text-white border-none hover:opacity-90 shadow-lg shadow-pink-500/30"
//               >
//                 Register
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;



import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { AuthContext } from "../Authprovider/Authprovider";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  const handlelogout = () => {
    logout()
      .then(() => {
        Swal.fire({
          title: "Logged Out",
          text: "Logout Successfully",
          icon: "success",
        });
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md shadow-indigo-500/40"
        : "text-gray-300 hover:text-white hover:bg-gray-800/60 hover:shadow-lg hover:shadow-indigo-500/30"
    }`;

  const links = (
    <>
      <li>
        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>
      </li>

      <li>
        <NavLink to="/found-items" className={navLinkClass}>
          Found Items
        </NavLink>
      </li>

      <li>
        <NavLink to="/all-items" className={navLinkClass}>
          All Lost & Found Items
        </NavLink>
      </li>

      <li>
        <NavLink to="/add-item" className={navLinkClass}>
          Add Item
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="sticky top-0 z-50 backdrop-blur-md bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-opacity-95 shadow-lg">
      <div className="navbar px-4 md:px-8 lg:px-12 text-white">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden text-white hover:bg-slate-800/60"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-slate-900/95 text-white rounded-xl z-[100] mt-3 w-64 p-2 shadow-lg border border-slate-700"
            >
              {links}

              <li>
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
              </li>

              <li>
                <NavLink to="/profile" className={navLinkClass}>
                  My Profile
                </NavLink>
              </li>

              <li>
                <NavLink to="/my-items" className={navLinkClass}>
                  My Items
                </NavLink>
              </li>

              <li>
                <NavLink to="/my-claims" className={navLinkClass}>
                  My Claims
                </NavLink>
              </li>

              <li>
                <NavLink to="/manage-claims" className={navLinkClass}>
                  Manage Claims
                </NavLink>
              </li>
            </ul>
          </div>

          <Link
            to="/"
            className="flex items-center gap-2 hover:scale-105 transition-transform duration-300"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg">
              LF
            </div>

            <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight">
              Lost & Found
            </span>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-2">{links}</ul>
        </div>

        <div className="navbar-end space-x-3">
          {user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="flex items-center gap-3 cursor-pointer hover:bg-slate-800/70 px-3 py-2 rounded-xl transition"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-indigo-400 hover:scale-105 transition-transform duration-200 shadow-lg shadow-indigo-500/30"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold shadow-lg shadow-indigo-500/30">
                    {user.displayName?.charAt(0) || "U"}
                  </div>
                )}

                <span className="font-semibold text-sm hidden sm:inline text-gray-300">
                  {user.displayName || "User"}
                </span>
              </div>

              <ul
                tabIndex={0}
                className="dropdown-content menu bg-slate-900 text-white rounded-xl z-[100] mt-3 w-60 p-3 shadow-xl border border-slate-700"
              >
                <li>
                  <Link to="/dashboard">Dashboard</Link>
                </li>

                <li>
                  <Link to="/profile">My Profile</Link>
                </li>

                <li>
                  <Link to="/my-items">My Items</Link>
                </li>

                <li>
                  <Link to="/my-claims">My Claims</Link>
                </li>

                <li>
                  <Link to="/manage-claims">Manage Claims</Link>
                </li>

                <div className="divider my-1"></div>

                <li>
                  <button
                    onClick={handlelogout}
                    className="text-red-400 hover:text-white hover:bg-red-500"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="btn btn-sm md:btn-md bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-none hover:opacity-90 shadow-lg shadow-indigo-500/30"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="btn btn-sm md:btn-md bg-gradient-to-r from-pink-500 to-red-500 text-white border-none hover:opacity-90 shadow-lg shadow-pink-500/30"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
