export interface FixedProjectCreate {
  name: string;
  startDate: string;
  budget: number;
  projectId: number;
}

export interface FixedProject extends FixedProjectCreate {
  id: string;
}
