import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";

import Link from "next/link";
import { InstagramIcon, LinkedinIcon, Mail, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const developers = [
  {
    name: "Piyush Priyadarshi",
    email: "piyushjha.code@gmail.com",
    linkedin: "https://www.linkedin.com/in/thepiyushpriyadarshi",
    instaId: "https://www.instagram.com/piyush._.priyadarshi",
    github: "https://github.com/thePiyushPriyadarshi",
    pictureUrl: "https://i.imgur.com/u23xP9a.jpeg",
    mobile: "",
    knowMoreUrl: "https://www.bughook.com/",
    label: "Backend",
    batch: "2K20",
    branch: "C.S.E",
  },
];
const DeveloperPage = () => {
  return (
    <div className="my-10 flex items-center justify-center">
      {developers.map((data, i) => (
        <Card key={i} className="max-w-[350px] w-full shadow-lg">
          <CardHeader>
            <div className="flex justify-center items-center mb-2">
              <Avatar className="w-36 h-36">
                <AvatarImage
                  src={data.pictureUrl}
                  alt={data.name}
                  className="rounded-full object-cover"
                />
                <AvatarFallback className="text-center">
                  {data.name}
                </AvatarFallback>
              </Avatar>
            </div>
            <CardTitle className="text-2xl text-center font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {data.name}
            </CardTitle>
            <CardDescription className="text-center font-semibold text-md">
              <span>
                {data.branch} - {data.batch}
              </span>
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="flex justify-center items-center">
              {data.mobile ? (
                <a
                  href={`tel:${data.mobile}`}
                  className="flex items-center text-blue-800 hover:underline"
                >
                  <Phone className="mr-2 w-4 h-4" />
                  {data.mobile}
                </a>
              ) : (
                <span className="flex items-center hover:underline">
                  <Phone className="mr-2 w-4 h-4" /> Not available
                </span>
              )}
            </div>
            <Separator className="my-4" />
            <div className="flex justify-center items-center">
              <a href={`mailto:${data.email}`} className="hover:underline mr-4">
                <Mail className="text-3xl hover:text-purple-600" />
              </a>
              <a
                href={data.instaId}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline mr-5"
              >
                <InstagramIcon className="text-3xl hover:text-red-500" />
              </a>
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                <LinkedinIcon className="text-3xl hover:text-blue-600" />
              </a>
            </div>
          </CardContent>
          <CardFooter>
            <div className="flex justify-center w-full items-center">
              <Link
                className={buttonVariants({ variant: "outline" })}
                href={data.knowMoreUrl}
                target="_blank"
              >
                Know More
              </Link>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

export default DeveloperPage;
