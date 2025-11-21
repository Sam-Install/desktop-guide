import React from "react";
import { NavLink } from "react-router-dom";
import ab from "../../assets/about.jpg";

const Dashboard = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-6 mt-24 px-4">

      {/* Sidebar */}
      <div className="w-full sm:w-1/3 bg-white shadow-md rounded-xl p-4">
        <h2 className="text-xl font-bold mb-4">Dashboard Menu</h2>

      

        <div className="flex flex-col gap-3">

          <NavLink
            to="/admin/show"
            className={({ isActive }) =>
              `p-3 rounded-lg font-medium transition ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`
            }
          >
            Featured AirBnBs
          </NavLink>

          <NavLink
            to="/admin/showE"
            className={({ isActive }) =>
              `p-3 rounded-lg font-medium transition ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`
            }
          >
            Explore
          </NavLink>

          <NavLink
            to="/dashboard/why-choose"
            className={({ isActive }) =>
              `p-3 rounded-lg font-medium transition ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`
            }
          >
            Why Choose
          </NavLink>

        </div>
      </div>

      {/* Main Content */}
      <div className="w-full sm:w-2/3">
        <img
          src={ab}
          alt="coast"
          className="w-full h-96 object-cover rounded-xl shadow-md"
        />
      </div>
      
    </div>
  );
};

export default Dashboard;
