export type STATUS = "pending" | "completed";

export type Task = {
  id?: number;
  task: string;
  status: STATUS;
};
