import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
  import { formatDate } from "@/lib/formatDate";
const JobDetailCard = ({data}:any) => {
  return (
    <Card>
        <CardHeader>
          <CardTitle>
            {data?.company?.companyName} - {data?.title}
          </CardTitle>
          <CardDescription>{data?.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap justify-between">
         
          <div>
            <p>Package - <span>{data?.package ? `${data?.package} LPA` : "Not Available"}</span></p>
            <p>Role - {data?.role}</p>
          </div>
          <div>
            {/* <p>Eligible Branch</p> */}
            <ul className="list-disc">
              {data?.branch?.map((item: any) => (
                <li key={item._id}>
                  {item?.departmentName}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
        <CardFooter className="border-t py-3 justify-between">
          <div className="flex flex-col">
            <span className="text-muted-foreground">Posted By</span> <span>{data?.postedBy?.name}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-muted-foreground">Posted On</span>
             <span>{formatDate(data?.createdAt)}</span>
          </div>
        </CardFooter>
      </Card>
  )
}

export default JobDetailCard