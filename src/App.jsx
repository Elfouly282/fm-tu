import { BrowserRouter, Route, Routes } from "react-router-dom";
import Hero from "./Components/Hero";
import Agenda from "./Pages/Agenda";
import PreviousConferences from "./Pages/PreviousConferences";
import ScientificBook from "./Pages/ScientificBook";
import SendCertificate from "./Pages/SendCertificate";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/previous-conferences" element={<PreviousConferences />} />
        <Route path="/scientific-book" element={<ScientificBook />} />
        <Route path="/send-certificate" element={<SendCertificate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
