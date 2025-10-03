import { Route, Routes } from "react-router-dom"
import "./App.css"
import NavBar from "./components/NavBar"
import Landing from "./pages/Landing"
import RequestSent from "./pages/RequestSent"




function App() {


  return (
  <>
  
  <NavBar/>
  
  <Routes>
      <Route path="/" element={<Landing/>} />
      <Route path="/request-sent" element={<RequestSent/>} />
  </Routes>


  {/* <Landing/> */}

  </>
  )
}

export default App
