import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Intro from "./pages/intro";

import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <Router>
      <Routes>       
       <Route path="/" element={<Intro/>} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
            <ToastContainer />

    </Router>
  );
}

export default App;
