import { Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from './component/Navbar'
import NewsTesla from "./component/NewsTesla";
import NewsTop from "./component/NewsTop";


function App() {


  return (
    <>
    <Navbar/>
    <Routes>
              <Route path="/" element={<NewsTesla />} />
                      <Route path="/tesla" element={<NewsTesla />} />
                              <Route path="/topnews" element={<NewsTop />} />



    </Routes>
    </>
  )
}

export default App
