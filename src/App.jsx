import React, { useEffect } from 'react'
import './App.css'
import { useState } from 'react'

function App() {


  const [time , setTime] = useState(new Date())
  useEffect(()=> {
    const Timer = setInterval(()=>{
      setTime(new Date())
    },1000)
  },[])

  const FormatTimer = (num) => {
   return num = num < 10 ? `0${num}`: num
  }


  return (
    <div className='clock-container'>
      <h1 className='clock-title'>Digital Clock</h1>
      <div className='clock-box'>
        <span>{FormatTimer(time.getHours())}</span> : {" "} 
        <span>{FormatTimer(time.getMinutes())}</span> : {" "}
        <span>{FormatTimer(time.getSeconds())}</span>
      </div>
    </div>
  )
}

export default App