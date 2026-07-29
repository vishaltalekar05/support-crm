import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function TicketDetails() {
  const { ticket_id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchTicket();
  }, []);

  const fetchTicket = async () => {
    try {
      console.log("Ticket ID:", ticket_id);

      const response = await api.get(`/tickets/${ticket_id}`);

      setTicket(response.data);
      setStatus(response.data.status);

    } catch (error) {
      console.error(error);
    }
  };

  const updateStatus = async () => {
  try {
    await api.put(`/tickets/${ticket_id}`, {
      status: status,
      notes: ""
    });

    alert("Status Updated Successfully");

    fetchTicket();
    } catch (error) {
    console.error(error);
    }
  };

  if (!ticket) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ticket Details</h1>

      <p><b>Ticket ID:</b> {ticket.ticket_id}</p>
      <p><b>Name:</b> {ticket.customer_name}</p>
      <p><b>Email:</b> {ticket.customer_email}</p>
      <p><b>Subject:</b> {ticket.subject}</p>
      <p><b>Description:</b> {ticket.description}</p>
      <div style={{ marginTop: "20px" }}> 
        <label><b>Status</b></label>
        <br />
        
        <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{
            padding: "8px",
            width: "220px",
            marginTop: "8px"
        }}
        >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
        </select>
      </div>

     <br />

     <button
     onClick={updateStatus}
     style={{
        marginTop: "15px",
        padding: "10px 20px",
        cursor: "pointer"
        }}
     >
     Update Status
     </button>

    </div>
  );
}

export default TicketDetails;