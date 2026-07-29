import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TicketDetails from "./pages/TicketDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ticket/:ticket_id" element={<TicketDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;