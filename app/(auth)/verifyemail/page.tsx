"use client"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Home } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'

const VerifyPage = () => {
    const router = useRouter()
  return (
    <div className='min-h-screen flex items-center justify-center w-full'>
        <Card>
            <CardHeader>
                <CardTitle>Check your email for verification link</CardTitle>
                <CardDescription>Click on the link to verify the account</CardDescription>
            </CardHeader>
            <CardContent>

            </CardContent>
            <CardFooter className='flex justify-center'>
                <Button onClick={()=>router.replace("/")}><Home className='w-4 h-4 mr-2'/> Return to home</Button>
            </CardFooter>
        </Card>
    </div>
  )
}

export default VerifyPage