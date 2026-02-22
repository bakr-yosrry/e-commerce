import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRef, useState } from "react"
import { checkOutAction } from "../cartActions"
import { ShippingAdderss } from "@/app/_Interface/CartInterface"
import { Loader2 } from "lucide-react"

export default function checkOutIcon({cartId} : {cartId : string}) {

  const [loading, setLoading] = useState(false)

  const city = useRef<null |HTMLInputElement>(null)
  const details = useRef<null |HTMLInputElement>(null)
  const phone = useRef<null |HTMLInputElement>(null)

  async function checkOut(){
    setLoading(true)
    const checkOutShipping :ShippingAdderss = {
      city : city?.current?.value as string,
      details : details?.current?.value as string,
      phone : phone?.current?.value as string,
    }

    const response = await checkOutAction(cartId , checkOutShipping)
    console.log(response);
    if (response.status =='success') {

      location.href = response.session.url
      
    }
    setLoading(false)
  }
  return<>

  
                   <Dialog>
        <DialogTrigger asChild>
<Button className="w-full mt-4 rounded-xl border-2 bg-black text-white py-2 hover:bg-emerald-300 transition">
                    Check Out
                  </Button>      
                    </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Shipping Adderss</DialogTitle>
            <DialogDescription>
              please, enter yor shipping adderss
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="city">City</Label>
              <Input ref={city} id="city" name="city" defaultValue="Asiut" />
            </Field>
            <Field>
              <Label htmlFor="details">Details</Label>
              <Input ref={details} id="details" name="details" defaultValue="6 Octobar" />
            </Field>
            <Field>
              <Label htmlFor="phone">Phone</Label>
              <Input ref={phone} id="phone" name="phone" defaultValue="01234567892" />
            </Field>
            </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={checkOut} type="submit">
              {loading && <Loader2 className="animate-spin"/>}
              Save changes</Button>
          </DialogFooter>
        </DialogContent>
    </Dialog>
  </>
}