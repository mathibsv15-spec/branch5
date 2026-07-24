import { useState } from "react";
import {useEffect} from "react";
export default function Counter() {

const [count, setCount] = useState(0)
const [bgColor, setBgColor] = useState("white");
useEffect(()=>{document.title=count},[count])
  function Increment() {
    setCount(count+1)
    setBgColor("red");

  }
     
  function Decrement() { 
    setCount(count-1)
 setBgColor("yellow");
  }
    
  function Reset() {
    setCount(0)
setBgColor("green");
  }

 
  return (
   <div
  style={{
    backgroundColor: bgColor,
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start", // Top
    alignItems: "flex-start",     // Left
    padding: "20px",
  }}
>
  <h2>{count}</h2>

  <div style={{ display: "flex", gap: "10px" }}>
    <button onClick={Increment}>Increment</button>
    <button onClick={Decrement}>Decrement</button>
    <button onClick={Reset}>Reset</button>
  </div>
</div>
  )
}