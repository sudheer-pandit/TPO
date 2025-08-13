import React from "react";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";

const LoaderButton = ({ children, isSubmitting = false, className, onClick }: any) => {
  return (
    <Button onClick={onClick} className={className} disabled={isSubmitting}>
      {isSubmitting ? (
        <> 
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Please wait
        </>
      ) : (
        children
      )}
    </Button>
  );
};

export default LoaderButton;
