import { create } from "zustand";

interface RegistrationTypes {
    name? :string;
    email? : string;
    contactNo?:string;
    password? :string;
    confirmPassword? :string;
    regNo? : string;
    sessions? :string;
    resumeLink? :string;
    degree? :string;
    branch? :string; 
    designation?:string,
    organisation ?:string,
    organisationType ?:string,

}

interface RegistrationStore {
  step : number ; 
  data : RegistrationTypes;
  setData: (step:number,data?:RegistrationTypes) => void; 
}

export const useRegistration = create<RegistrationStore>((set) => ({
  step: 1,
  data : {}, 
  setData: (step:number,data?:RegistrationTypes) => set({step,data}),  
}));
