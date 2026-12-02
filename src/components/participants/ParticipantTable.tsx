import { useState } from "react";
import ParticipantDetails from "./ParticipantDetails";
import { participants } from "../../data/participants";
import type { Participant } from "../../types/participant";
import "./ParticipantTable.css";

function ParticipantTable() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Statuses");
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
  const [participantList, setParticipantList] = useState(participants);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isLoading, setIsLoading] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [error, setError] = useState(false);

const updateParticipantStatus = (newStatus: Participant["status"]) => {
  if (!selectedParticipant) {
    return;
  }

  const updatedParticipant = {
    ...selectedParticipant,
    status: newStatus,
  };

  setParticipantList((previousParticipants) =>
    previousParticipants.map((participant) =>
      participant.id === updatedParticipant.id
        ? updatedParticipant
        : participant
    )
  );

  setSelectedParticipant(updatedParticipant);
};

  const filteredParticipants = participantList.filter((participant) => {
  const matchesSearch =
    participant.name.toLowerCase().includes(search.toLowerCase()) ||
    participant.id.toLowerCase().includes(search.toLowerCase());

  const matchesStatus =
    status === "All Statuses" || participant.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <>
    <div className="participant-table">
      <div className="table-heading">
        <h2>Recent Participants</h2>
        <p>Latest participant activity</p>
        <input
          type="text"
          placeholder="Search by name or ID..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="participant-search"
        />
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="status-filter"
        >
          <option value="All Statuses">All Statuses</option>
          <option value="Enrolled">Enrolled</option>
          <option value="Screening">Screening</option>
          <option value="Completed">Completed</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>
      </div>

      {isLoading ? (
        <div className="table-message">
          Loading participants...
        </div>
      ) : error ? (
        <div className="table-message error-message">
          Something went wrong. Please try again.
        </div>
      ) : (
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Trial</th>
            <th>Site</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredParticipants.length > 0 ? (
            filteredParticipants.map((participant) => (
              <tr
                key={participant.id}
                onClick={() => setSelectedParticipant(participant)}
                className="clickable-row"
              >
                <td>{participant.id}</td>
                <td>{participant.name}</td>
                <td>{participant.trial}</td>
                <td>{participant.site}</td>
                <td>{participant.date}</td>
                <td>
                  <span className={`status ${participant.status.toLowerCase()}`}>
                    {participant.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6}>No participants found.</td>
            </tr>
          )}
        </tbody>
      </table>
    )}
    </div>
    {selectedParticipant && (
      <ParticipantDetails
        participant={selectedParticipant}
        onClose={() => setSelectedParticipant(null)}
        onUpdateStatus={updateParticipantStatus}
      />
    )}
</>
  );
}

export default ParticipantTable;