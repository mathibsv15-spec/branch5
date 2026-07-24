import Home from "./Home.js";
import { Routes, Route } from 'react-router-dom'
import Counter from "./Counter.js";
import Navbar from "./Navbar.js";
import About from './About.js'
import Contact from "./Contact.js";
import {Add, Sub,  Multiple, Divide} from './Math.js';

function App() {
  return (
    <>
      <Add/>
      <Sub/>
      <Multiple/>
      <Divide/>
      <Navbar/>
     
      <Routes>
        <Route path="/counter" element={<Counter />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<h1>Incorrect Path</h1>} />
      </Routes>
    </>
  );
}
export default App;