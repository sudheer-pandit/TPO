import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const SkeletonPage = () => {
  return (
    <div className="flex flex-col items-center">
      <Skeleton className="rounded-lg w-60 h-12" />
      <div className="my-6 grid gap-4 sm:gap-8 grid-cols-2 lg:grid-cols-5 md:grid-cols-3 ">
        {[1, 2, 3, 4, 5,6,7,8].map((i: any) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
};

export default SkeletonPage;

const CardSkeleton = () => {
  return (
    <Card className="w-[180px] sm:w-[250px] h-[420px]">
      <CardHeader className="p-3">
        <Skeleton className="w-full h-[250px] mx-auto" />
      </CardHeader>
      <CardContent className="space-y-1">
        <Skeleton className="w-11/12 mx-auto h-6"/>
        <Skeleton className="w-9/12 mx-auto h-3"/>
        <Skeleton className="w-10/12 mx-auto h-3"/>
      </CardContent>
      <CardFooter className="space-x-2">
      <Skeleton className="w-8/12 mx-auto h-6"/>
      <Skeleton className="w-[60px] rounded-xl mx-auto h-6"/>  
      </CardFooter>
    </Card>
  );
};
