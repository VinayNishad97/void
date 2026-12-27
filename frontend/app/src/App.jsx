import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from "./components/login_form";
import Sign_up from "./components/sign_up";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path = "/register" element={<Sign_up />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;