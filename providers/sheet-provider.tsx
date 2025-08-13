"use client";

import AddResultSheet from "@/components/sheets/add-result-sheet";
import DepartmentSheet from "@/components/sheets/department-sheet";
import EditProfileSheet from "@/components/sheets/edit-profile";
import JobSheet from "@/components/sheets/job-sheet";
import ManageRecruiterCredentails from "@/components/sheets/manage-recruiter-credential";
import PlacementSheet from "@/components/sheets/placement-sheet";
import RecruiterJobSheet from "@/components/sheets/recruiter-job-sheet";
import RecruiterSheet from "@/components/sheets/recruiter-sheet";
import CreateTnPOfficerCredentails from "@/components/sheets/tnp-officer-credential";
import { useEffect, useState } from "react";



const SheetProvider = () => {
    const [isMounted,setIsMounted] = useState(false); 
    useEffect(()=>{
        setIsMounted(true);
    },[]);

    if(!isMounted) {
        return null;
    }
  return (
    <>
    <DepartmentSheet/>
    <RecruiterSheet/>
    <JobSheet/>
    <PlacementSheet/>
    <EditProfileSheet/>
    <ManageRecruiterCredentails/>
    <RecruiterJobSheet/>
    <AddResultSheet/>
    <CreateTnPOfficerCredentails/>
    </>
  );
};

export default SheetProvider;
