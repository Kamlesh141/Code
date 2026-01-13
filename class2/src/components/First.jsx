import React, { useState } from 'react'
const First = () => {
     const[isactive,setactive]=useState('')
  return (
    <div className='container'>
<div className='form-container'>
<div className='form-toggle'>
     <button className={isactive ? 'active' : ""}onClick={()=>{
          setactive(true)
     }}>login</button>
     <button className={!isactive ? 'active':""} onClick={()=>{
          setactive(false)
     }}>signup</button>
</div>
{isactive ? <>
<div className='form'>
<h2>login Form</h2>
<input type="email" placeholder='Email'/>
<input type="password" placeholder='Password'/>
<a href="#" className='for'>Forgot Password?</a>
<button className='btn'>login</button>
<p>Not a Member<a href='#' onClick={()=>{
     setactive(false)
}}>Signup now</a></p>
</div>
</>  :<>
<div className='form'>
     <h2>Signup Form</h2>
<input type="email" placeholder='Email'/>
<input type="password" placeholder='Password'/>
<input type="password" placeholder='Confirm Password'/>
<button className='btn'>Signup</button>
</div>
</>
}
</div>
    </div>
  )
}

export default First