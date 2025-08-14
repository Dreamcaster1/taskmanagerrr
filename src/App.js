import Adding from "./adding";
import Formpage from "./formpage";
import "./main.css";
import {Routes, Route } from 'react-router-dom';
import Main from "./mainroute";
import "./main.css"
function App() {
  return<> 
        <Routes>
          <Route path="/" element={<Main/>}/>
          <Route path="/adding" element={<Adding/>}/>
          <Route path="/create-an-event" element={<Formpage/>}/>
        </Routes>
  </>
}

export default App;
