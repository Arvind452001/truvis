import { Elements } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import WalletRecharge from "../components/Wallet/WalletRecharge"

const stripePromise = loadStripe("pk_test_xxxxxxxxx")

export default function Wallet() {
  return (
    <Elements stripe={stripePromise}>
      <WalletRecharge />
    </Elements>
  )
}
