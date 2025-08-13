"use client";

import PlacementCard from "@/components/common/placement-card";
import { apiConnector } from "@/lib/apiConnector";
import { useQuery } from "@tanstack/react-query";
import SkeletonPage from "./skeleton-page";

const PlacementPage = () => {
  const { isLoading, error, data } = useQuery({
    queryKey: ["placementrecord"],
    queryFn: () => apiConnector("GET", `/getPlacementRecords`),
  });

  return (
    <div>
      <div className="w-11/12 mx-auto min-h-screen my-5">
        {data ? (
          data?.map((batch: any) => (
            <div key={batch._id}>
              <h3 className="text-center text-3xl lg:text-5xl font-bold">
                {batch._id}
              </h3>
              <div className="my-6 grid gap-3 grid-cols-2 place-items-center lg:grid-cols-5 md:grid-cols-3 ">
                {batch.placements.map((placement: any) => (
                  <PlacementCard key={placement._id} placement={placement} />
                ))}
              </div>
            </div>
          ))
        ) : (
          <SkeletonPage />
        )}
      </div>
    </div>
  );
};

export default PlacementPage;
