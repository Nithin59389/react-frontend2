import React, { useState } from 'react';
import './Login.css';

const Login = () => {

 const [signState, setsignState] = useState("Sign In");
  return (
    <div className='Login'>
      <img src="./logo.png" alt="logo.png" className='logo.png' />
        <div className='login-from'>
       <h1>{signState}</h1>
       <from >
        {signState==="Sign Up" ?<input type="text" placeholder='Your Name' />:<></>}
        
        <input type="Email" placeholder='Email'/>
        <input type="Password" placeholder='Password'/>
        <button>{signState}</button>
        <div className='from-help'>
          <div className='Remember'>
         <input type="Checkbox" />
         <label htmlFor=''>Remember Me</label>
          </div>
          <p>Need help?</p>
          <div className='from-switch'>
           {signState==="Sign In"?<p> <span onClick={()=>{setsignState("Sign Up")}}>Sign Up Now</span></p>
           :<p>Already have Account? <span onClick={()=>{setsignState("Sign In")}}>Sign In Now</span></p>
           }
            
           
          </div>
        </div>
       </from>
        </div>
      </div>
    
  );
}

export default Login;
