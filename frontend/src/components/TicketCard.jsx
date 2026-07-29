import { Link } from "react-router-dom";

function TicketCard({ ticket }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "Open":
        return "bg-red-100 text-red-700";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700";
      case "Closed":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-5 border hover:shadow-xl transition duration-300">

      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">
          {ticket.subject}
        </h2>

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(ticket.status)}`}
        >
          {ticket.status}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-gray-700">
        <p>
          <strong>Ticket ID:</strong> {ticket.ticket_id}
        </p>

        <p>
          <strong>Customer:</strong> {ticket.customer_name}
        </p>
      </div>

      <div className="mt-5">
        <Link
          to={`/ticket/${ticket.ticket_id}`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          View Details
        </Link>
      </div>

    </div>
  );
}

export default TicketCard;