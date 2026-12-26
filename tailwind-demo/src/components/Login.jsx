import { useState } from "react";

function Login(){

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [password, setPassword] = useState("");
    
   function handleSumit(e){
     e.preventDefault();
     if (email.trim() === "") {
      setError("Email is required");
      return;
    }
    if (password.trim() === "") {
      setError("Password is required");
      return;
    }
     setError("");
     alert("Form submitted");
   }
   return(
     <form onSubmit={handleSumit}>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
         {error && <p>{error}</p>}
        <button type="submit">Submit</button>

     </form>
 
   );
}


export default Login;