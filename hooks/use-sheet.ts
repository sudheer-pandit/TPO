import { Department } from "@/types/department";
import { create } from "zustand";

type SheetType =
  | "addDepartment"
  | "editDepartment"
  | "addRecruiter"
  | "editRecruiter"
  | "postJob"
  | "editJob"
  | "addPlacement"
  | "editPlacement"
  | "editProfile"
  | "manageRecruiterCredentails"
  | "postRecruiterJob"
  | "editRecruiterJob"
  | "addResult"
  | "tnpOfficerCredentail";
interface SheetData {
  department?: Department;
  placement?: any;
  recruiter?: any;
  profile?: any;
  job?: any;
  rounds?: any;
}

interface SheetStore {
  type: SheetType | null;
  data: SheetData;
  isOpen: boolean;
  onOpen: (type: SheetType, data?: SheetData) => void;
  onClose: () => void;
}

export const useSheet = create<SheetStore>((set) => ({
  type: null,
  data: {},
  isOpen: false,
  onOpen: (type: SheetType, data = {}) => set({ isOpen: true, type, data }),
  onClose: () => set({ type: null, isOpen: false, data: {} }),
}));
