"use client"
import {useState} from 'react'
export default function LoginPage()
{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    return(
        <div className="flex flex-col items-center">
            <p className='text-2xl text-purple-300'>Login</p>
            <input
            className="w-64 bg-purple-300 p-2 rounded-xl"
            placeholder="Email"
            type="email"
            onChange={(event)=>
            {
                setEmail(event.target.value)
                console.log(email)
            }
            }
            >
            </input>
            <input
            className="w-64 bg-purple-300 p-2 rounded-xl"
            placeholder="Password"
            type="password"
            onChange={(event)=>
            {
                setPassword(event.target.value)
            }
            }
            >
            </input>
            <button onClick={(async (event)=>
            {
                fetch('/api/login', {
                    method:"POST",
                    headers:{
                        "Content-type":"application/json"
                    },
                    body:JSON.stringify({
                        email:email,
                        password:password
                    })
                })
                .then((response)=>response.json())
                .then((result)=>
                    console.log(JSON.stringify(result))
                )
                .catch((error)=>
                {
                    alert(JSON.stringify(error))
                })
            }
            )}>
           </button>      
         <p>{email}</p>
        </div>
    );
}