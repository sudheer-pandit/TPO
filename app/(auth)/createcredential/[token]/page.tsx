"use client";

import { apiConnector } from "@/lib/apiConnector";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import RegisterForm from "./register-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BackgroundGradient } from "@/components/custom/background-gradient";
import Loader from "@/components/custom/loader";
const CreateCredentialPage = () => {
  const { token } = useParams();
  const { isFetching, error, data } = useQuery({
    queryKey: [token],
    queryFn: () =>
      apiConnector("GET", `/recruiter/validateInviteToken?token=${token}`),
    retry: false,
    staleTime: 0,
  });

 
  if (isFetching)
    return (
      <div className="w-full pt-20 min-h-screen">
        <Loader />
      </div>
    ); 
  return (
    <div className="my-10">
      {data ? (
        <Card className="bg-faded-background max-w-[480px] mx-auto rounded-[22px]">
          <BackgroundGradient className=" rounded-[22px] p-2 bg-white dark:bg-zinc-900">
            <CardHeader className="text-center">
              <CardTitle>Registration</CardTitle>
              <CardDescription>
                <div className="mb-5 mt-1">
                  <p>Company Name : {data.company}</p>
                </div>
                Enter your Details for creating Credential
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RegisterForm email={data.email} />
            </CardContent>
          </BackgroundGradient>
        </Card>
      ) : (
        <div className="text-center text-xl">{error?.message}</div>
      )}
    </div>
  );
};

export default CreateCredentialPage;
