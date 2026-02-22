"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "react-hot-toast"
import * as z from "zod"
import {signIn} from 'next-auth/react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { Loader2 } from "lucide-react"


const formSchema = z.object({
  email: z.email('invalid email').nonempty('email is required'),
  password: z.string().nonempty('password is required'),
})

export default function LoginComponaent() {

    const [Loading, setLoading] = useState(false)

    const seaechparams = useSearchParams()
    const redirectURL = seaechparams.get('url')
 
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })


 const router = useRouter()

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setLoading(true)
    const response = await signIn('credentials',{

     email: data.email,
     password: data.password,
     redirect: false,
     callbackUrl: redirectURL ? redirectURL : "/products",
     
     

    })
    if (response?.ok) {
        localStorage.setItem('userEmail', data.email)
        toast.success('Success Login')
        router.refresh() // لتحديث الـ Server Components (NavBar)
        router.push('/')
    }else
        toast.error('invaled email or password')
setLoading(false)
    }

  return (
    <Card className="w-full sm:max-w-md">
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-email">
                    Email
                  </FieldLabel>
                  <Input
                    {...field}
                    type="email"
                    id="form-rhf-demo-email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter Your Email"
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
           <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-password">
                    Password
                  </FieldLabel>
                  <Input
                    {...field}
                    type="password"
                    id="form-rhf-demo-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter Your password"
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          
          <Button disabled={Loading} type="submit" form="form-rhf-demo" className="grow">
            {Loading && <Loader2 className="animate-spin"/> }
            Submit
          </Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
