"use client";
import { useRegistration } from "@/hooks/use-registration";
import { Check } from "lucide-react";
import BasicInformationForm from "./form/basic-information-form";
import EducationInformationForm from "./form/education-information-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BackgroundGradient } from "@/components/custom/background-gradient";
import AlumniForm from "./alumni/form/alumni-form";

export default function RenderSteps() {
  const { step } = useRegistration();

  const steps = [
    {
      id: 1,
      title: "Basic Details",
    },
    {
      id: 2,
      title: "Education Details",
    }, 
  ];

  return (
    <>
      <div className="relative mb-2 flex w-full justify-center">
        {steps.map((item) => (
          <>
            <div className="flex flex-col items-center " key={item.id}>
              <button
                className={`grid cursor-default aspect-square w-[34px] place-items-center rounded-full border-[1px] ${step === item.id
                    ? "border-2 bg-background text-foreground"
                    : "border"
                  } ${step > item.id &&
                  "bg-primary text-primary-foreground hover:bg-primary/90"
                  }} `}
              >
                {step > item.id ? (
                  <Check className="font-bold size-5" />
                ) : (
                  item.id
                )}
              </button>
            </div>
            {item.id !== steps.length && (
              <>
                <div
                  className={`h-[calc(34px/2)] w-[33%]  border-dashed border-b-2 ${step > item.id ? "border-primary" : "border-richblack-500"
                    } `}
                ></div>
              </>
            )}
          </>
        ))}
      </div>

      <div className="relative mb-8 flex w-full select-none justify-around">
        {steps.map((item) => (
          <>
            <div
              className="flex min-w-[130px] flex-col items-center gap-y-2"
              key={item.id}
            >
              <p
                className={`text-sm ${step >= item.id ? "text-foreground" : "text-muted-foreground"
                  }`}
              >
                {item.title}
              </p>
            </div>
          </>
        ))}
      </div>
      {/* Render specific component based on current step */}
      <Card className="bg-faded-background max-w-[480px] mx-auto rounded-[22px]">
        <BackgroundGradient className=" rounded-[22px] p-2 bg-white dark:bg-zinc-900">
          <CardHeader className="text-center">
            <CardTitle>Registration</CardTitle>
            <CardDescription>Enter your Details for registration</CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 && <BasicInformationForm />}
            {step === 2 && <EducationInformationForm />} 
          </CardContent>
        </BackgroundGradient>
      </Card>
    </>
  );
}
