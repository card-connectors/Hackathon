import { Route, Routes } from "react-router-dom"
import "./App.css"
import NavBar from "./components/NavBar"
import Landing from "./pages/Landing"
import RequestSent from "./pages/RequestSent"
import RequestReceived from "./pages/RequestReceived"
import PastDeals from "./pages/PastDeals"
import Messages from "./pages/Messages"
import HelpAndSupport from "./pages/HelpAndSupport"
import Settings from "./pages/Settings"
import Login  from "./components/Login"
import RegistrationForm from "./components/RegistrationForm"
import ProfileSetup from "./components/ProfileSetup"




function App() {


  return (
    <>

      <NavBar />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/request-sent" element={<RequestSent />} />
        <Route path="/request-received" element={<RequestReceived />} />
        <Route path="/history" element={<PastDeals/>} />
        <Route path="/messages" element={<Messages/>} />
        <Route path="/settings" element={<Settings/>} />
        <Route path="/help-and-support" element={<HelpAndSupport/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<RegistrationForm/>} />
        <Route path="/profilesetup" element={<ProfileSetup/>} />
      </Routes>

    </>
  )
}

export default App
