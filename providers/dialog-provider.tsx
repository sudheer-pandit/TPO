"use client";

import DeleteDialog from "@/components/delete-dialog";
import HardDeleteDialog from "@/components/hard-delete";
import { useEffect, useState } from "react";



const DialogProvider = () => {
    const [isMounted,setIsMounted] = useState(false); 
    useEffect(()=>{
        setIsMounted(true);
    },[]);

    if(!isMounted) {
        return null;
    }
  return (
    <>
    <DeleteDialog/>
    <HardDeleteDialog/>
    </>
  );
};

export default DialogProvider;
