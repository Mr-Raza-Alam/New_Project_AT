import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import ATLogo from './assets/AT_logo.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const[data,setData]= useState('');

  useEffect(()=>{
     // call back API
     fetch("http://localhost:5000/auth")
       .then(res=>res.json())
       .then(data=>setData(data.userInfo));
  },[]); // here empty dependencies is involve that ensure data will set new value on re-render the component once

  return (
    <>
     <nav className='AT_header'>
      {/* <div className="Logo">
      <img src={ATLogo} alt="AcadeTrack" /> 
      </div> */}
      <div className="features">
        <li>About</li>
        <li>HowtoUse</li>
        <li>Activity</li>
        <li>Benefits</li>
      </div>
     </nav>
     <hr />
     <div className="stuInfo">
       <li>Name : {data.name}</li>
       <li>Course : {data.course}</li>
       <li>Department : {data.dept}</li>
       <li>Year : {data.year}</li>
       <li>Semester : {data.sem}</li>
       <li>Contact No. : {data.ph}</li>
     </div>
     <hr />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={ATLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
