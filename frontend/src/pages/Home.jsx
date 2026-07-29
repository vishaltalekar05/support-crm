import { useEffect, useState } from "react";
import api from "../services/api";
import TicketForm from "../components/TicketForm";
import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";
import TicketCard from "../components/TicketCard";

function Home() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async ( 
    searchValue = search,
    statusValue = status ) => {
    try {
      const response = await api.get("/tickets", {
      params: {
        search: searchValue,
        status: statusValue,
      },
    });

      setTickets(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalTickets = tickets.length;
  const openTickets = tickets.filter((ticket) => ticket.status === "Open").length;
  const inProgressTickets = tickets.filter((ticket) => ticket.status === "In Progress").length;
  const closedTickets = tickets.filter((ticket) => ticket.status === "Closed").length;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg mb-6">
        <h1 className="text-4xl font-bold">Support CRM Dashboard</h1>
        <p className="mt-2 text-blue-100">
          Customer Support Ticket Management System
        </p>
      </div>

     <TicketForm refreshTickets={fetchTickets} />
     <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

     <div className="bg-white rounded-xl shadow-md p-5">
      <h3 className="text-gray-500 text-sm">Total Tickets</h3>
      <p className="text-3xl font-bold">{totalTickets}</p>
     </div>

     <div className="bg-red-100 rounded-xl shadow-md p-5">
      <h3 className="text-red-700 text-sm">Open</h3>
      <p className="text-3xl font-bold">{openTickets}</p>
     </div>

     <div className="bg-yellow-100 rounded-xl shadow-md p-5">
      <h3 className="text-yellow-700 text-sm">In Progress</h3>
      <p className="text-3xl font-bold">{inProgressTickets}</p>
     </div>

     <div className="bg-green-100 rounded-xl shadow-md p-5">
      <h3 className="text-green-700 text-sm">Closed</h3>
      <p className="text-3xl font-bold">{closedTickets}</p>
     </div>

     </div>

<hr /> 
    
    <SearchBar
        onSearch={(value) => {
          setSearch(value);
          fetchTickets(value);
        }}
      />

       <StatusFilter
        onFilter={(value) => {
          setStatus(value);
          fetchTickets(search, value);
        }}
      />

     <h2 className="text-2xl font-semibold mb-4"> 
      All Support Tickets
     </h2>

      {tickets.map((ticket) => (
        <TicketCard
        key={ticket.ticket_id}
        ticket={ticket}
        />
      ))}
    </div>
    
  );
}

export default Home;

