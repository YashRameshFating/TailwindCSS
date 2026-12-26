import { useState } from "react";

function Application(){
  const [search, setSearch] = useState("");
   const employees=[
    {id:1,name:"Yash",salary:25000},
    {id:2,name:"shiva",salary:55000},
    {id:3,name:"chetan",salary:52000},
    {id:4,name:"lokesh",salary:50200},
    {id:5,name:"jameel jamali",salary:2500},
   ]

   const emp=employees.filter((e)=>{
     return e.salary>30000
   })
   const filteredEmployees = employees.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

   return(
    <div>
    
    <input type="text" 
    placeholder="search emp by name"
    value={search}
    onChange={(e)=>setSearch(e.target.value)}/>
   
    <h2>Search Results</h2>

      {filteredEmployees.length > 0 ? (
        filteredEmployees.map(e => (
          <h3 key={e.id}>{e.name}</h3>
        ))
      ) : (
        <p>No employees found</p>
      )}
  
       <h2>All Employees</h2>
      {
        employees.map((emp)=>(
          <h2 key={emp.id}>{emp.name}</h2>
        ))
      }
          <h2>Employees with Salary Above 30000</h2>
      {
        emp.map((e)=>(
          <h3 key={e.id}>{e.name}</h3>
        ))
      }
     
    </div>
   )
}

export default Application;