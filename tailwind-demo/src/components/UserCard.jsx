function UserCard({name,role,city}){

  return(
    <div>
      <div className="bg-gray-100 p-6 rounded-xl shadow-lg">
      <h1>{name}</h1>
      <p>{role}</p>
      <p>{city}</p>
      </div>
      
    </div>
  )

}

export default UserCard