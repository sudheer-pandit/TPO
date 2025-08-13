import React from "react"; 
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LoginForm from "./login-form";

const LoginPage = () => {
  return (
       <div className="min-h-screen w-11/12 mx-auto flex items-center justify-center">
     <LoginForm/>
     </div>
  );
};

export default LoginPage;
