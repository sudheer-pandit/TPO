import { Button } from "@/components/ui/button";
import { useSheet } from "@/hooks/use-sheet";
import { apiConnector } from "@/lib/apiConnector";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";


const ManageResult = () => {
  const {jobId} = useParams();
  const {onOpen} = useSheet();

  const { data: rounds } = useQuery({
    queryKey: ["rounds"],
    queryFn: () => apiConnector("GET", `/getRoundsByJobId?jobId=${jobId}`),
  });
  return (
    <div>

      <Button onClick={()=>onOpen("addResult",{rounds : rounds})}>Add</Button>
    </div>
  )
}

export default ManageResult;


