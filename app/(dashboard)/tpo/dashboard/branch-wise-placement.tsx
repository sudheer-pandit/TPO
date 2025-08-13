"use client";

import { TrendingUp } from "lucide-react";
import { LabelList, Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useQuery } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FormComboBox } from "@/components/custom/form-combo-box";
import { Form } from "@/components/ui/form";

type DataProps = {
  branches: {
    branchName: string;
    count: number;
  }[];
  session: string;
};

export const PlacementChart = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["placementstats"],
    queryFn: () => apiConnector("GET", "/stats/getBranchWisePlacement"),
  });
  const [selected, setSelected] = useState<DataProps>();

  const options = data?.map((item: any) => ({
    label: item.session,
    value: item.session,
  }));
  const form = useForm({
    values: {
      session: "Overall",
    },
  });

  useEffect(() => {
    const temp = data?.find(
      (item: any) => item.session === form.watch("session")
    );
    setSelected(temp);
  }, [form.watch("session"),data]);
  const chartConfig: ChartConfig = {
    count: {
      label: "Branch",
    },
  };
  selected?.branches?.map(
    (item: any, i: number) =>
      (chartConfig[item?.branchName?.split(" ").join("_")] = {
        label: item.branchName,
        color: `hsl(var(--chart-${i + 1}))`,
      })
  );

  const chartData = selected?.branches?.map((item: any, i: number) => ({
    branch: item.branchName.split(" ").join("_"),
    count: item.count,
    fill: `var(--color-${item.branchName.split(" ").join("_")})`,
  }));

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-center w-full justify-between">
        <CardTitle>Placement</CardTitle>
        <div>
          <Form {...form}>
            <form className="w-[150px]">
              <FormComboBox
                options={options}
                name="session"
                form={form}
                label="session"
              />
            </form>
          </Form>
        </div>
        {/* <CardDescription>January - June 2024</CardDescription> */}
      </CardHeader>
      <CardContent className="">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[275px] pb-0 [&_.recharts-pie-label-text]:fill-foreground"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie data={chartData} dataKey="count" label nameKey="branch" />
            <ChartLegend
              content={<ChartLegendContent nameKey="branch" />}
              //   className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm"></CardFooter>
    </Card>
  );
};
