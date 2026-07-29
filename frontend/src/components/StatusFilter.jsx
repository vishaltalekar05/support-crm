function StatusFilter({ onFilter }) {
  return (
    <div className="mb-6">
      <select
        onChange={(e) => onFilter(e.target.value)}
        className="border border-gray-300 rounded-lg p-3 w-60 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Status</option>
        <option value="Open">🔴 Open</option>
        <option value="In Progress">🟡 In Progress</option>
        <option value="Closed">🟢 Closed</option>
      </select>
    </div>
  );
}

export default StatusFilter;