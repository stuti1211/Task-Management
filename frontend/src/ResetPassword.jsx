import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";


function ResetPassword(){
const { uid, token } = useParams();
const navigate = useNavigate();
const [password, setPassword] = useState("");
const [newpassword ,setNewpassword] = useState("");
const [showPassword ,setShowPassword] = useState("");
const [message, setMessage] = useState("");
console.log(password);

const handleResetPassword = async()=>{

   if(!password || !newpassword){
    setMessage("Password cannot be empty");
    return;
   }

  if(password !== newpassword){
    setMessage("Passwords do not match");
    return;
  }
  if(password.length < 8){
    setMessage("Password length must be 8");
    return;
  }
  try{
    const response = await axios.post("http://127.0.0.1:8000/tasks/api/reset-password/",{
      "uid":uid,
      "token": token,
      "new_password": password
    })
    setMessage(response.data.message);
    //navigate("/login");
  }
   catch(err) {
    console.log("Error:", err.response?.data);
    setMessage(err.response?.data?.error || "Something went wrong");
 }
  }


return(
  <div>
    <h1>Reset password</h1>
    <input
      type={showPassword ? "text": "password"}
      placeholder=" New password"
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
    />
    <button onClick={()=>setShowPassword(!showPassword)}>{showPassword ? "hide" :"show"}</button>
    <input
      type={showPassword ? "text": "password"}
      placeholder=" Comfirm Password"
      value={newpassword}
      onChange={(e)=>setNewpassword(e.target.value)}
    />
    <button onClick={()=>setShowPassword(!showPassword)}>{showPassword ? "hide" :"show"}</button>
    <button onClick={handleResetPassword}>Reset Password</button>
    <Link to="/login">Back to Login</Link>
    <p>{message}</p>
  </div>


)
}

export default ResetPassword;