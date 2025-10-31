import { useState } from 'react'
import './App.css'

function App() {
 
  const [divStyle,setDivStyle]=useState({height:'100vh',backgroundColor:''})

  const changeColor = (btnColor)=>{
    setDivStyle({height:'100vh',backgroundColor:btnColor})
  }

  return (
    <>
      <div id="changeColor" style={divStyle} className='d-flex justify-content-center align-items-center'>
        <div className='position-absolute top-5 start-50 translate-middle'><h1 className='text-center'>Background Color Change</h1></div>
        <button onClick={()=>changeColor('red')} id="red" className='btn btn-danger mt-5'>Red</button>
        <button onClick={()=>changeColor('green')} id='green' className='btn btn-success mx-5 mt-5'>Green</button>
        <button onClick={()=>changeColor('blue')}id='blue' className='btn btn-primary mt-5'>Blue</button>
        <button onClick={()=>changeColor('yellow')}id='blue' className='btn btn-warning ms-5 mt-5'>Yellow</button>
      </div>
    </>
  )
}


export default App