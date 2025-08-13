"use client";
import Loader from "@/components/custom/loader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { apiConnector } from "@/lib/apiConnector";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import React, { useRef, useState } from "react";
import { toast } from "sonner";
import imageCompression from "browser-image-compression";
const AddBanner = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const handleClick = () => {
    inputRef.current?.click(); // trigger file input
  };
  const queryClient = useQueryClient();
  const addBanner = useMutation({
    mutationFn: (values: FormData) =>
      apiConnector("POST", "/tpo/uploadBanner", values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banner"] });
      toast.success("Banner uploaded successfully");
      inputRef.current!.value = "";
    },
    onError: (err) => {
      toast.error("Error in uploading banner");
    },
  });
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCompressing(true);
    try {
      const options = {
        maxSizeMB: 1,
        useWebWorker: true,
      };

      const compressedFile = await imageCompression(file, options);

      const formData = new FormData();
      formData.append("image", compressedFile);
      addBanner.mutate(formData);
    } catch (error) {
      toast.error("Error compressing image");
    } finally {
      setIsCompressing(false);
    }
  };

  const showLoader = isCompressing || addBanner.isPending;
  return (
    <Card onClick={handleClick} className="aspect-video cursor-pointer">
      <CardContent className="flex h-full w-full items-center justify-center">
        <div className="rounded-full bg-primary/10 p-5">
          {showLoader ? (
            <Loader />
          ) : (
            <Plus className="w-12 h-12 text-muted-foreground" />
          )}
        </div>
      </CardContent>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      {}
    </Card>
  );
};

export default AddBanner;
