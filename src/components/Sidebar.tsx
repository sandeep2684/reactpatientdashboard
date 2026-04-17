
import { NavLink } from "react-router-dom";
import { useState } from "react";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    
    <aside className={`bg-blue-600 text-white asideMenu ${collapsed ? "w-16" : "w-64"}`}>
      <button onClick={() => setCollapsed(!collapsed)} className="collapsed">☰</button>
      <ul>
        <li> 
              
      <NavLink
            to="/patients"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-md transition-colors ${
                isActive ? "active" : "item"
              }`
            }
          >
            {/* List Icon */}
            
<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.8"
  strokeLinecap="round"
  strokeLinejoin="round"
  className="w-5 h-5"
>
  <rect x="3" y="3" width="8" height="8" />
  <rect x="13" y="3" width="8" height="8" />
  <rect x="3" y="13" width="8" height="8" />
  <rect x="13" y="13" width="8" height="8" />
</svg>
            {!collapsed && <span>View Patient List</span>}
          </NavLink>

        </li>
        
        <li>
          <NavLink
            to="/patients/add"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "text-gray-200 hover:bg-blue-500"
              }`
            }
          >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <circle cx="9" cy="7" r="4" />
                  <path d="M2 21c0-4 14-4 14 0" />

                  {/* Plus */}
                  <line x1="17" y1="8" x2="17" y2="14" />
                  <line x1="14" y1="11" x2="20" y2="11" />
                </svg>


                {!collapsed && <span>Add Patient</span>}
          </NavLink>
        </li>

      </ul>
      
      
    </aside>

  );
};

export default Sidebar;
