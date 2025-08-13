"use client"
import React from 'react';
import Autoplay from "embla-carousel-autoplay";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail } from "lucide-react";


const tpocoordinatordetails = [
    {
        name: "Dr. Dharmveer Kr. Yadav",
        phone: "8757760847",
    },
    {
        name: "Dr. Rashid Mustafa",
        phone: "8920012798",
    },
    {
        name: "Prof. Abhijeet Kumar",
        phone: "6203522859",
    },
    {
        name: "Dr. Jayant Kumar",
        phone: "8755821987",
    },
    {
        name: "Prof. Sujeet Kumar",
        phone: "9572341301",
    },
    {
        name: "Prof. Rahul Kumar",
        phone: "7541939722",
    },
    {
        name: "Prof. Rakesh Choudhary",
        phone: "8010682926",
    },
];

const TpoCoordinator = () => {
    return (
        <div className="w-full py-12 px-4">
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
                TPO Coordinators
            </h2>
            <Carousel
                className="w-full max-w-5xl mx-auto"
                opts={{ loop: true }}
                plugins={[
                    (Autoplay as unknown as any)({
                        delay: 2000,
                    }),
                ]}
            >
                <CarouselContent>
                    {tpocoordinatordetails.map((tpo, index) => (
                        <CarouselItem
                            key={index}
                            className="md:basis-1/2 lg:basis-1/3 flex justify-center"
                        >
                            <Card className="w-[280px] h-[180px] shadow-xl rounded-2xl hover:scale-105 transition-transform duration-300 bg-blue-200">
                                <CardContent className="h-full flex flex-col justify-center items-center text-center space-y-3 p-4">
                                    <h3 className="text-lg font-semibold text-gray-800">
                                        {tpo.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-700">
                                        <Phone className="w-4 h-4" />
                                        <span>{tpo.phone}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>

            {/* Contact email section */}

            <div className="mt-12 text-center text-gray-700 border border-gray-300 rounded-lg p-6 max-w-xl mx-auto shadow-sm">
                <div className="flex flex-col items-center gap-4">

                    {/* Email Section */}
                    <div className="flex items-center gap-2 text-base">
                        <Mail className="w-5 h-5 text-gray-600" />
                        <span className="font-medium">Contact to TPO Email:</span>
                        <a href="mailto:tpo@keck.ac.in" className="text-blue-700 underline">
                            tpo@keck.ac.in
                        </a>
                    </div>

                    {/* Mobile Number Section */}
                    <div className="flex items-center gap-2 text-base">
                        <Phone className="w-5 h-5 text-gray-600" />
                        <span className="font-medium">Contact Number of TPO:</span>
                        <a href="tel:8757760847" className="text-blue-700 underline">
                            8757760847
                        </a>
                    </div>

                </div>
            </div>


        </div>
    );
};

export default TpoCoordinator;
