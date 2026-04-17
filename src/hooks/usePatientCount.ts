
import type { Patient } from "../type/Patient";

export const usePatientCount = (patients: Patient[]) => {
  return patients.length;
};
