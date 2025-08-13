import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import React from "react";

const TPOCard = ({ tpo }: any) => {
  return (
    <>
      {tpo && (
        <Card className="max-w-screen-md w-11/12 mx-auto border-none group hover:scale-105 duration-300 my-10">
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-5 p-4">
            <div className="flex justify-center flex-col gap-y-2">
              <h2 className="font-bold text-2xl">{tpo.name}</h2>
              <Separator />
              <p className="flex gap-2 items-center text-muted-foreground">
                <Phone className="w-4 h-4" />{" "}
                <a href={`telto:${tpo.phone}`}>{tpo.phone}</a>
              </p>
              <p className="flex gap-2 items-center text-muted-foreground">
                <Mail className="w-4 h-4" />{" "}
                <a href={`mailto:${tpo.email}`}>{tpo.email}</a>
              </p>
            </div>
            <div className="relative rounded-lg w-full min-h-[360px] bg-white">
              <Image
                src={"/tpo.jpeg"}
                alt="tpo"
                fill
                className="object-cover group-hover:p-0 duration-300 rounded-lg p-2"
              />
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default TPOCard;
