import { useState } from "react";
import PaymentForm from "./PaymentForm";
import { createPaymentIntent } from "../../api/wallet";

const NewCardPayment = ({ amount }) => {
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const createIntent = async () => {
    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await createPaymentIntent(amount);

      if (!res?.data?.client_secret) {
        throw new Error("Invalid server response");
      }

      setClientSecret(res.data.client_secret);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        "Failed to initialize payment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-3">
      {!clientSecret ? (
        <>
          {error && (
            <div className="alert alert-danger py-2">
              {error}
            </div>
          )}

          <button
            onClick={createIntent}
            className="btn btn-outline-primary w-100 py-2 fw-semibold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" />
                Initializing Payment...
              </>
            ) : (
              <>➕ Pay using New Card</>
            )}
          </button>
        </>
      ) : (
        <div className="card border-0 shadow-sm mt-3">
          <div className="card-body">
            <h6 className="fw-bold mb-3 text-center">
              🔐 Secure Card Payment
            </h6>
            <PaymentForm clientSecret={clientSecret} />
          </div>
        </div>
      )}
    </div>
  );
};

export default NewCardPayment;
