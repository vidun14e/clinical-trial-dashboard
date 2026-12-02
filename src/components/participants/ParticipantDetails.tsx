import type { Participant } from "../../types/participant";
import "./ParticipantDetails.css";

type ParticipantDetailsProps = {
  participant: Participant;
  onClose: () => void;
  onUpdateStatus: (newStatus: Participant["status"]) => void;
};

function ParticipantDetails({
  participant,
  onClose,
  onUpdateStatus,
}: ParticipantDetailsProps) {
  return (
    <div className="details-overlay">
      <div className="details-panel">
        <div className="details-header">
          <h2>Participant Details</h2>
          <button onClick={onClose}>×</button>
        </div>

        <div className="details-content">
          <p><strong>Participant ID:</strong> {participant.id}</p>
          <p><strong>Name:</strong> {participant.name}</p>
          <p><strong>Trial:</strong> {participant.trial}</p>
          <p><strong>Site:</strong> {participant.site}</p>
          <p><strong>Enrollment Date:</strong> {participant.date}</p>
          <p><strong>Status:</strong> {participant.status}</p>

          <div className="status-update">
            <label htmlFor="participant-status">Update Status</label>

            <select
              id="participant-status"
              value={participant.status}
              onChange={(event) =>
                onUpdateStatus(event.target.value as Participant["status"])
              }
            >
              <option value="Enrolled">Enrolled</option>
              <option value="Screening">Screening</option>
              <option value="Completed">Completed</option>
              <option value="Withdrawn">Withdrawn</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ParticipantDetails;