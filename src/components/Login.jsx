import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Login = () => {

  let {user} = useParams()
  let navigate = useNavigate()
  let handelnavigate = () => {
    navigate("/")
  }
  
  return (
    <div>Login - {user}
    <button onClick={ handelnavigate} > Move to  Home</button>
    </div>
  )
}
 
export default Login 