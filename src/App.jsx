import React from 'react'
import { useState } from 'react'

import './App.css'

function App() {
  const[username,setusername] =useState('')
  const [data,setdata] =useState(null)
  
  return (
    <>
      <h2>Github User Data  </h2>
      <div>
        <input type="text"
        onChange={(e) => setusername(e.target.value)}
 
        />
        <button onClick={function handleSearch(){
          fetch(`https://api.github.com/users/${username}`)
          .then((file) =>{
          return  file.json()
          })
          .then((data) => {
            setdata(data)
          })
        }}>search</button>

        <div>
  {data ? (
    <>
      <img src={data.avatar_url} alt="avatar" width="100" />
      <h3>{data.name}</h3>
      <p>{data.bio}</p>
    </>
  ) : (
    <p>No data show yet</p>
  )}
</div>


     
         
        
      </div>
    </>
  )
}

export default App
