import { useState } from "react"
import Home from "../home/Home"

function Login() {

  const [isLogged, setIsLogged] = useState<boolean>(false)


  return (
    <>
      {
        isLogged ? (
          <Home titulo="Está acabado" texto="vai dar bom eu acho" />
        ) : (
          <div>
            <h2>Login</h2>
            <button onClick={()=> setIsLogged(!isLogged)}>{isLogged? 'logout' : 'login'}</button>
          </div>
        )
      }
    </>
  )
}

export default Login