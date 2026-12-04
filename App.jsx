import { useState } from 'react';
import Login from './components/Auth/Login';

// import { setLocalStorage } from './Utils/LocalStorage';
import Employee from './components/Dashboard/Employee';
import  Admin from "./components/Dashboard/Admin";

const App = () => {
const [user,setUser] = useState(null)


const handleLogin = (email,password)=>{
    if(email=='employee@gmail.com' && password == '123'){
      setUser('employee')
      console.log(user)
    }
    else if(email=='admin@gmail.com' && password == '123'){
      setUser('admin')
      console.log(user)
    }
    else{
      alert ("Invalid Credentials");
    }
}
 


  return (
   <>
      {! user ? <Login handleLogin={handleLogin}/> : ''}
      
      {user == 'admin' ? <Admin/> : <Employee/>}

     
   </>
  )
}
export default App;