import { create } from "zustand";


interface Store {   
    isOpen : boolean;
    deleteHandler : () =>void;
    data : string;
    onDelete: (deleteHandler:any,data?:string) => void;
    onClose: () => void; 
  }

export const useDelete = create<Store>((set) => {
    return {
      isOpen : false,
      deleteHandler: ()=>{},
      data : "",
      onDelete: (deleteHandler:any,data="") => set({deleteHandler,isOpen:true,data}),
      onClose : () => set({deleteHandler:()=>{},isOpen:false,data:""}),
    };
  });