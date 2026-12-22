// function User({ name }) {
//   return <h1>Hello {name}</h1>;
// }

// export default User


// function User({ name = "Guest" }) {
//   return <h1>Hello {name}</h1>
// }

// export default User

function User({ age }) {
  return (
    <div>
      <h2>{age || 18}</h2>
    </div>
  )
} 

export default User