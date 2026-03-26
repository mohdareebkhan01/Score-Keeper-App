import { useState } from 'react'
import {useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [score,setScore] = useState(0);
  const [wicket,setWicket] = useState(0);
  const [ballWiseRes,setBallWiseRes] = useState([]);
  const [hit,setHit] = useState("");

  const inputRef = useRef();
  //Handle Score
  function addScore(num) {
    setHit(num);
  }
  function addWicket() {
    setHit("W")
  }
  function handleSubmit(e) {
    e.preventDefault();
    if(hit === "W") {
      setWicket(prev => prev + 1);
    }
    else {
      setScore(prev => prev + hit);
    }
    const newEntry = `${hit}, ${inputRef.current.value}`;
    setBallWiseRes(prev => [newEntry, ...prev]);
    inputRef.current.value = "";
    setHit("");
  }
  return (
    <div style={{ textAlign: "center"}}>
     <h1>SCORE KEEPER</h1>
     <h2>SCORE: {score}/{wicket}</h2>
     {/*Buttons */}
     <div>
      {[0,1,2,3,4,5,6].map(num => (
        <button key={num} onClick={()=> addScore(num)}>{num}</button>
      ))
      }
      <button onClick={addWicket}>Wicket</button>
     </div>
     <br/>
     <form onSubmit = {handleSubmit}>
      <input value = {hit} readOnly />
      <input ref ={inputRef} placeholder ="Add a comment!" />
      <button type="submit">Submit</button>
     </form>
     <hr/>
     <div>
      {ballWiseRes.map((res,index) => (
        <p key={index}>{res}</p>
      ))}
     </div>
    </div>
  );
}

export default App

