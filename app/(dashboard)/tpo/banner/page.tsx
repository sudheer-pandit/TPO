"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AddBanner from "./add-banner";
import { apiConnector } from "@/lib/apiConnector";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import Loader from "@/components/custom/loader";

const BannerPage = () => {
  const { data: allBanners } = useQuery({
    queryKey: ["banner"],
    queryFn: () => apiConnector("GET", `/tpo/getAllBanners`),
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
      <AddBanner />
      {allBanners?.map((banner: { image: string; _id: string }) => (
        <BannerCard key={banner._id} banner={banner} />
      ))}
    </div>
  );
};

const BannerCard = ({ banner }: { banner: { image: string; _id: string } }) => {
  const queryClient = useQueryClient();

  const deleteBanner = useMutation({
    mutationFn: (values: { bannerId: string }) =>
      apiConnector("DELETE", "/tpo/deleteBanner", values),
    onSuccess: () => {
      toast.success("Banner deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["banner"] });
    },
    onError: (err) => {
      toast.error("Error in deleting banner");
    },
  });
  const deleteHandler = (bannerId: string) => {
    deleteBanner.mutate({ bannerId });
  };

  return (
    <div className="aspect-video relative">
      <div className="absolute right-1 top-1">
        <Button
          disabled={deleteBanner.isPending}
          onClick={() => deleteHandler(banner._id)}
          size={"icon"}
          variant={"secondary"}
          className="rounded-full h-8 w-8"
        >
          <Trash2 className="w-4 h-4 text-rose-500" />
        </Button>
      </div>
      <img
        src={banner?.image}
        alt="banner"
        className="w-full h-full object-cover rounded-md"
      />
      {deleteBanner.isPending && (
        <div className="absolute inset-0 bg-black/50 top-0 right-0 left-0 bottom-0 flex items-center justify-center">
          <Loader />
        </div>
      )}
    </div>
  );
};
export default BannerPage;
