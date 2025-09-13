import "./App.css";
import Header from "./components/Header";
import Login from "./components/Login";
import Home from "./components/Home";
import { BrowserRouter, Route,  Routes } from "react-router-dom";
import Trendings from "./components/Trending";
import Originals from "./components/Original";
import Recommends from "./components/Recomands";
import NewDisneyPlus from "./components/NewDisneyPlus";

function App() {
  return (
    <div>
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/Originals" element={<Originals />}/>
        <Route path="/Seriesc" element={<NewDisneyPlus />}/>
        
        <Route path="/Recomends" element={<Recommends />}/>
        <Route path="/Watchind/:id" element={<Trendings/>}/>
        
      </Routes>
      </BrowserRouter>
    </div>
     
  );
}

export default App;
