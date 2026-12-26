import { useState } from "react";

function Registration(){
   const[name,setName]=useState("");
   const[email,setEmail]=useState("");
   const[password,setPassword]=useState("");
   const [cpassword,setCpassword]=useState("");
   const[error,setError]=useState("");
 
   function handleSubmit(e){
    e.preventDefault();
      if(name.trim()===""){
      setError("name is required");
      return;
      }
      if(email.trim()===""){
      setError("email is required");
      return;
     }
      if(password.trim()===""){
      setError("password is required");
      return;
     }
      if(cpassword.trim()===""){
      setError("confirm pass is required");
      return;
     }
     if(password!==cpassword){
      setError("both passs and confirm pass should be matched");
      return;
     }
     setError("");
     alert("Form submitted");
   }

   return(
    <form onSubmit={handleSubmit}>
     
       <input type="text"
       placeholder="enter your name"
       value={name}
       onChange={(e)=>setName(e.target.value)} />

       <input type="email"
       placeholder="enter email"
       value={email}
       onChange={(e)=>setEmail(e.target.value)} />

       <input type="password"
       placeholder="enter password"
       value={password}
       onChange={(e)=>setPassword(e.target.value)} />

       <input type="password"
       placeholder="enter confirm password"
       value={cpassword}
       onChange={(e)=>setCpassword(e.target.value)} />

       {error && <p>{error}</p>}

       <button type="submit">submit</button>

    </form>

   )
}

export default Registration;