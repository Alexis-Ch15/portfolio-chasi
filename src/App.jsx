import Dashboard from "./pages/Dashboard/Dashboard";
import Landing from "./pages/Landing";
import { BrowserRouter, Routes, Route } from "react-router";
import Login from "./pages/Login/Login";

const App = () => {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App