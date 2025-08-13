"use client";
import Loader from "@/components/custom/loader";
import LoaderButton from "@/components/custom/loader-button";
import { Button } from "@/components/ui/button";
import { apiConnector } from "@/lib/apiConnector"; 
import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams,useRouter } from "next/navigation";
import React from "react";

const VerifyEmailPage = () => {
  const { token } = useParams();
  const router = useRouter()

  const { isLoading, error, data } = useQuery({
    queryKey: [token],
    queryFn: () => apiConnector("GET", `/auth/verifytoken/${token}`),
    retry : false,

  });

  const verifytoken = useMutation({
    mutationFn: () =>
      apiConnector("POST", "/auth/verifyaccount",{token}),
    onSuccess: () => { 
      router.replace("/login") 
    },
  });
  const alumniverifytoken = useMutation({
    mutationFn: () =>
      apiConnector("POST", "/auth/alumni/verifyaccount",{token}),
    onSuccess: () => { 
      router.replace("/login") 
    },
  });

  const verifyHandler = () => { 
    if(data?.accountType == "Student"){
      verifytoken.mutate();
    }
    else if(data?.accountType == "Alumni"){
      alumniverifytoken.mutate();
    }
  };

  if(isLoading) return <div className="w-full pt-20 min-h-screen"><Loader/></div>;
  
  return (
    <div className="min-h-screen mx-auto w-11/12 flex pt-20 justify-center">
      {data ? (
        <div className="space-y-10 flex items-center flex-col">
          <h2 className="text-xl lg:text-4xl">
            Welcome, <span className="text-primary text-2xl lg:text-5xl block">{data.name}</span>
          </h2>
          <p>Click the below button to verify your email</p>
          <LoaderButton isSubmitting={verifytoken.isPending} onClick={verifyHandler}>Verify Email</LoaderButton>
        </div>
      ) : (
        <div>Look like you have already verified your account or token is expired</div>
      )}
    </div>
  );
};

export default VerifyEmailPage;
