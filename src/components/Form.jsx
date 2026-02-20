 import React, { useState } from 'react'
 
function Form() {

      const [formDetails, setFormDetails] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    
     
      const [errors, setErrors] = useState({});
    
      const [showHidePassword, setShowHidePassword] = useState(false);
      const [image, setImage] = useState(null);
    
      const validate = () => {
        const newErrors = {
          firstName: formDetails.firstName === "" && "First name required",
    
          lastName: formDetails.lastName === "" && "Last name required",
    
          email: formDetails.email === "" && "Email required",
    
          password: formDetails.password === "" && "Password required",
    
          confirmPassword:
            formDetails.confirmPassword === "" &&
              "Confirm password required" ||
            formDetails.password !== formDetails.confirmPassword &&
              "Passwords do not match",
    
          image: !image && "Please upload an image",
        };
    
        setErrors(newErrors);
    
        return !Object.values(newErrors).some(Boolean);
      };
    
      const handleImageChange = (e) => {
        const file = e.target.files[0];
        file && setImage(URL.createObjectURL(file));
      };
    
      const clickHandler = () => {
        validate() && console.log("Form Submitted", formDetails);
      };
    
 return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="flex flex-row gap-6 bg-white p-8 rounded-xl shadow-lg">
        <div className="flex flex-col gap-3 w-72">

          <input
            type="text"
            placeholder="First Name"
            className="border p-2 rounded-md"
            onChange={(e) =>
              setFormDetails({ ...formDetails, firstName: e.target.value })
            }
          />
          <p className="text-red-500 text-sm">
            {errors.firstName || ""}
          </p>

          <input
            type="text"
            placeholder="Last Name"
            className="border p-2 rounded-md"
            onChange={(e) =>
              setFormDetails({ ...formDetails, lastName: e.target.value })
            }
          />
          <p className="text-red-500 text-sm">
            {errors.lastName || ""}
          </p>

          <input
            type="text"
            placeholder="Email"
            className="border p-2 rounded-md"
            onChange={(e) =>
              setFormDetails({ ...formDetails, email: e.target.value })
            }
          />
          <p className="text-red-500 text-sm">
            {errors.email || ""}
          </p>

          <div className="flex gap-2">
            <input
              type={showHidePassword ? "text" : "password"}
              placeholder="Password"
              className="border p-2 rounded-md flex-1"
              onChange={(e) =>
                setFormDetails({ ...formDetails, password: e.target.value })
              }
            />

            <button
              type="button"
              onClick={() => setShowHidePassword(!showHidePassword)}
              className="px-3 bg-gray-200 rounded-md"
            >
              {showHidePassword ? "Hide" : "Show"}
            </button>
          </div>

          <p className="text-red-500 text-sm">
            {errors.password || ""}
          </p>

          <input
            type={showHidePassword ? "text" : "password"}
            placeholder="Confirm Password"
            className="border p-2 rounded-md"
            onChange={(e) =>
              setFormDetails({
                ...formDetails,
                confirmPassword: e.target.value,
              })
            }
          />

          <p className="text-red-500 text-sm">
            {errors.confirmPassword || ""}
          </p>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="border p-2 rounded-md"
          />

          <p className="text-red-500 text-sm">
            {errors.image || ""}
          </p>

          {image && (
            <img
              src={image}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-md border mt-2"
            />
          )}

          <button
            onClick={clickHandler}
            className="bg-black text-white py-2 rounded-md"
          >
            Submit
          </button>

        </div>
      </div>
    </div>
  );
}

export default Form