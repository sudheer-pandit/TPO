import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { adminTPOMenu, departmentTPOOptions, recruiterOption, studentOption } from "@/data/dashboard-options";
import { usePathname } from "next/navigation";
import Cookies from "js-cookie"
const Breadcrumbs = ({}) => {
  const pathname = usePathname();
  const accountType = Cookies.get('accountType');
  const option = accountType === "AdminTPO" ? adminTPOMenu : accountType ==="Student" ? studentOption :accountType ==="DepartmentTPO" ? departmentTPOOptions: recruiterOption;

  const current = option.find((item: any) => item.path === pathname);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {
          <BreadcrumbItem>
            <BreadcrumbPage>{current?.label}</BreadcrumbPage>
          </BreadcrumbItem>
        }
        {/* 
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
        */}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default Breadcrumbs;
