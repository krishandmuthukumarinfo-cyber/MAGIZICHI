import React, { useEffect, useState } from 'react'
import "./user.css"

function User() {

    const [users, setUsers] = useState([]);

    useEffect(()=>{
        async function getUser() {

            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
            setUsers(data);

            
        }
        getUser()
    })

  return (
    <>
    <div className='user-container'>
        <h1>Student List</h1>

        {users.map((user)=>(
            <div>
                <h1>{user.name}</h1>
                <p>{user.email}</p>
                <p>{user.phone}</p>
            </div>

        ))}

    </div>
    </>
  )
}

export default User