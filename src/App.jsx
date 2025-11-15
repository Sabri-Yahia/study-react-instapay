import { BrowserRouter, Route, Routes } from "react-router-dom";
import Instapay from "./Instapay";
import Login from "./Login";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />}></Route>
          <Route path="login" element={<Login />}></Route>
          <Route path="insta" element={<Instapay />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
