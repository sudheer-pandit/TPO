import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "../ui/card";

const AccountPendingCard = () => {
  return (
    <Card className="w-full max-w-md mx-auto mt-6">
      <CardHeader className="text-center space-y-5">
        <CardTitle>Account Verification Pending</CardTitle>
        <CardDescription>
          Your account is currently in a pending state. Please wait for 24-48
          hours for verification to complete. The TPO will verify your account
          during this time.
        </CardDescription>
      </CardHeader>
      <CardContent></CardContent>
    </Card>
  );
};

export default AccountPendingCard;
