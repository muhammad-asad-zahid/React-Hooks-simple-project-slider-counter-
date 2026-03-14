import React from 'react'
import { useState } from 'react'
import './App.css'

function App() {
  const [value , setValue ] =  useState(0)  

  function decrease(){
    setValue (prev => prev-1);
  }

  function increase(){
    setValue (prev => prev+1);
  }

  return (
  
    <>
  <h1 style={{color : "white" , fontSize : '50px'}} >Counter</h1>
    <div style={{justifySelf : "center" , width : "500px" , height : "500px"
      , display : "flex" , flexDirection : "column" , alignItems : "center" 
      , justifyContent : "center" , backgroundColor : "dodgerblue" , color : "white"
       , fontSize : "30px" , borderRadius : "10px", 
    }}>
       
       
       <h2>  {value}</h2>
       <div>
       
       <button onClick={decrease} >Decrease</button>
       <button type="button" onClick={increase} >Increase</button>

       </div>
       <button onClick={()=> setValue(0)} >Reset</button>
        
    </div>
    </>
  )
}

export default App
