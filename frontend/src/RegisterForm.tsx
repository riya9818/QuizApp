import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../src/assets/styles/RegisterForm.css";
function RegisterForm(){
    const navigate = useNavigate();

     const [name, setName] = useState("");
     const [password, setPassword] = useState("");
     const [email, setEmail] = useState("");
     const [role, setRole] = useState<"admin" | "professional" | "">("");
     const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    };
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!role) {
    alert("Please select a role before registering.");
    return;
  }

  const finalData = { name,email,password, role };

  try {
    const response = await axios.post(
      "http://localhost:3000/users/create",
      finalData
    );
    alert("User Registered Successfully!!");
    navigate("/login");
  } catch (error: any) {
    console.error("Registration failed:", error.response?.data || error.message);
    alert("Registration failed. Please check console for details.");
  }
};

    return(

        <div className="register-container">
            <form onSubmit={handleSubmit}>
            <h1>Register Page</h1>
            <p>Register as Admin or Professional</p>
            
               <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={name}
            onChange={handleNameChange}
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            name="search_email"
            placeholder="Enter your email"
            value={email}
            onChange={handleEmailChange}
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            name="search_password"
            placeholder="Enter your password"
            value={password}
            onChange={handlePasswordChange}
          />
        </div>
         {/* Role Selection */}
        <div>
          <p>Who are you?</p>
          <div className="role-selection">
            <div
              className={`role-option ${role === "professional" ? "selected" : ""}`}
              onClick={() => setRole("professional")}
            >
              Professional
            </div>
            <div
              className={`role-option ${role === "admin" ? "selected" : ""}`}
              onClick={() => setRole("admin")}
            >
              Admin
            </div>
           </div>
      </div>
        <button type="submit">Register</button>
        </form>

</div>
       

        
    );

}
export default RegisterForm;