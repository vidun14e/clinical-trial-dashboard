import { participants } from "../../data/participants";
import "./ParticipantTable.css";

function ParticipantTable() {
  return (
    <div className="participant-table">
      <div className="table-heading">
        <h2>Recent Participants</h2>
        <p>Latest participant activity</p>
      </div>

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
          {participants.map((participant) => (
            <tr key={participant.id}>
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
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ParticipantTable;