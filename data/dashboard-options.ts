import {
  Building,
  Building2,
  FilePenLine,
  ListTodo,
  GraduationCap,
  LayoutGrid,
  LineChart,
  PersonStanding,
  ScanFace,
  School,
  Tags,
  Users,
  FileText,
  MessageSquareDashed,
  UserRoundPlus,
  Film,
} from "lucide-react";

export const adminTPOMenu = [
  {
    label: "Stats",
    path: "/tpo/dashboard",
    icon: LineChart,
  },
  {
    label: "Pending Student",
    path: "/tpo/pending-student",
    icon: ListTodo,
  },
  {
    label: "All Student",
    path: "/tpo/student",
    icon: Users,
  },
  {
    label: "Alumni",
    path: "/tpo/alumni",
    icon: Users,
  },
  {
    label: "Manage Job",
    path: "/tpo/job",
    icon: FilePenLine,
  },
  {
    label: "Manage Placement",
    path: "/tpo/placement",
    icon: GraduationCap,
  },
  {
    label: "Manage Recruiter",
    path: "/tpo/recruiter",
    icon: Building2,
  },
  {
    label: "Feedback",
    path: "/tpo/feedback",
    icon: MessageSquareDashed,
  },
  {
    label: "TnP Officers",
    path: "/tpo/placement-officer",
    icon: UserRoundPlus,
  },
  {
    label: "Manage Banner",
    path: "/tpo/banner",
    icon: Film,
  },
  {
    label: "Manage Department",
    path: "/tpo/department",
    icon: School,
  },
];

export const studentOption = [
  {
    label: "Profile",
    path: "/dashboard/profile",
    icon: ScanFace,
  },
  {
    label: "Explore job",
    path: "/dashboard/job",
    icon: Tags,
  },
  {
    label: "My Application",
    path: "/dashboard/my-application",
    icon: FileText,
  },
  {
    label: "Feedback",
    path: "/dashboard/feedback",
    icon: MessageSquareDashed,
  },
];

export const recruiterOption = [
  // {
  //   label: "Profile",
  //   path: "/dashboard/profile",
  //   icon: ScanFace,
  // },
  {
    label: "Manage Job",
    path: "/recruiter/job",
    icon: FilePenLine,
  },
];

export const departmentTPOOptions = [
  {
    label: "Profile",
    path: "/department-tpo/profile",
    icon: ScanFace,
  },
  {
    label: "Pending Student",
    path: "/department-tpo/pending-student",
    icon: FilePenLine,
  },
  {
    label: "All Student",
    path: "/department-tpo/student",
    icon:  Users,
  },
  {
    label: "Feedback",
    path: "/dashboard/feedback",
    icon: MessageSquareDashed,
  },
];