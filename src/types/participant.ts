
export interface Participant {
  id: string;
  name: string;
  trial: string;
  site: string;
  date: string;
  status: "Enrolled" | "Screening" | "Completed" | "Withdrawn";
}
