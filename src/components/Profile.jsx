import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Profile() {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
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
    <div className="min-h-screen bg-gray-200">
  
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
 
      <div className="flex justify-center mt-10">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-96 text-center">
          <img
            src={user.image}
            alt="profile"
            className="w-24 h-24 rounded-full mx-auto object-cover mb-4"
          />
          <h3 className="text-xl font-bold">
            {capitalize(user.firstName)} {capitalize(user.lastName)}
          </h3>
          <p className="text-gray-600 mt-2">{user.email}</p>
        </div>
      </div>
    </div>
  );
}
