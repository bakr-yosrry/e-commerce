"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { toast } from "react-hot-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldLabel, FieldGroup, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"

export default function Register() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rePassword: "",
    phone: "",
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (data.message === "success") {
        toast.success("Account created successfully!")

        // تسجيل الدخول تلقائي بعد التسجيل
        const signInResult = await signIn("credentials", {
          email: form.email,
          password: form.password,
          redirect: false, // مهم جداً
        })

        if (signInResult?.ok) {
          router.refresh() // 👈 يجعل الصفحة تعمل re-render ويحدث الـ NavBar
          router.push("/") // توجه المستخدم للصفحة الرئيسية
        }
      } else {
        toast.error(data.message || "Failed to register")
      }
    } catch (err) {
      toast.error("Something went wrong")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full sm:max-w-md mx-auto mt-20">
      <CardHeader>
        <CardTitle>Create Account</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FieldGroup>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Field>

            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Field>

            <Field>
              <FieldLabel>Password</FieldLabel>
              <Input
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </Field>

            <Field>
              <FieldLabel>Confirm Password</FieldLabel>
              <Input
                type="password"
                placeholder="Re-enter Password"
                value={form.rePassword}
                onChange={(e) => setForm({ ...form, rePassword: e.target.value })}
              />
            </Field>

            <Field>
              <FieldLabel>Phone</FieldLabel>
              <Input
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Button type="submit" disabled={loading} onClick={handleSubmit} className="w-full flex items-center justify-center gap-2">
          {loading && <Loader2 className="animate-spin w-4 h-4" />}
          Register
        </Button>
      </CardFooter>
    </Card>
  )
}