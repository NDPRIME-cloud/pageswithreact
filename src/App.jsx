import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { FaBars } from "react-icons/fa";
import Button from './components/button/button';

function App() {
  const [count, setCount] = useState(1);
  const [toggle, setToggle] = useState(false);


  useEffect(() => {
  

  }, []) 
  


  return (
    <>
     <form>
      <label htmlFor="Firstname">FirstName</label>
      <input type="text" id='Firstname' placeholder='Firstname' />


      <label htmlFor="lastname">LastName</label>
      <input type="text" name="" id="lastname"  placeholder='LastName'/>

      <label htmlFor="age">Age:</label>
      <input type="number" name="" id="age" placeholder='12' />

      <Button text={"Submit"} isSubmitBtn={true}/> 
      <Button text={"Reset"} />

      <button className='submitBtn'> submit </button>
      <button className='submitBtn'> submit </button>
      <button className='resetBtn'> submit </button>

     </form>
    </>
  )
}

export default App
