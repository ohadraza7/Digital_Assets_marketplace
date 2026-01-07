import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function CheckoutSuccess() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");

  useEffect(() => {
    console.log("Stripe Session ID:", sessionId);
  }, [sessionId]);

  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl font-bold">Payment Successful 🎉</h1>
      <p className="mt-3 text-gray-600">
        Your order is being verified. Full asset access will unlock shortly.
      </p>
    </div>
  );
}
