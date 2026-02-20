import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Profile() {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      navigate("/login");
    } else {
      setUser(storedUser);
    }
  }, [navigate]);

  const capitalize = (text) =>
    text?.charAt(0).toUpperCase() + text.slice(1);

  const getInitials = (first, last) => {
    return (
      first?.charAt(0).toUpperCase() +
      last?.charAt(0).toUpperCase()
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/register");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100">
      
       
      <div className="bg-white flex justify-between items-center p-4 shadow">
        <h2 className="text-xl font-semibold">Profile</h2>

        <div className="relative">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <img
              src={user.image}
              alt="profile"
              className="w-10 h-10 rounded-full object-cover"
            />
            <span className="font-semibold text-lg">
              {getInitials(user.firstName, user.lastName)}
            </span>
          </div>

          {showDropdown && (
            <div className="absolute right-0 mt-2 bg-white shadow-md rounded-md p-2">
              <button
                onClick={handleLogout}
                className="text-red-500 hover:text-red-700"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

     
      <div className="flex justify-center items-center mt-10">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-150">

 
          <div className="flex justify-center mb-6">
            <img
              src={user.image}
              alt="profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-gray-200"
            />
          </div>

         
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium">First Name</label>
              <input
                type="text"
                value={capitalize(user.firstName)}
                readOnly
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Last Name</label>
              <input
                type="text"
                value={capitalize(user.lastName)}
                readOnly
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              value={user.email}
              readOnly
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
            />
          </div>

          <div className="mt-4 relative">
            <label className="block mb-1 font-medium">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={user.password}
              readOnly
              className="w-full border border-gray-300 rounded-lg p-3 pr-16 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-blue-500"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}