import React from 'react'

const App = () => {
 
   const [nameUser,setNameUser] = useState("")
   const [userAge,setAgeUser] =  useState("")
   const [showData,setShowData] = useState([])
  
   const handleChange = (e) =>{
     
    setNameUser(e.target.value)
  }
  const handleAge = (e) =>{
   
    setAgeUser(e.target.value)
  }
  
  const handleClick = ()=>{
  
    const obj = {id:Date.now(),name:nameUser,age:ageUser}
    const obj = 
  return (
 <>
<div>
  <input type="text" onChange={handleChange} placeholder="Enter the Name"/>
  <input type="Number" onChange={handleChange} placeholder="Enter the age"/>
  <button>Click to login</button>
</div>
<div>
  <table>
    <thead>
    <tr>
      <th>Name</th>
      <th>Age</th>
      </tr>
     </thead>
  </table>
</div>

 </>

    
  )
}

export default App