import { useState } from "react";
import AmountInput from "./AmountInput";
import SavedCards from "./SavedCards";
import NewCardPayment from "./NewCardPayment";
import { chargeSavedCard } from "../../api/wallet";

const WalletRecharge = () => {
  const [amount, setAmount] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const rechargeWithSavedCard = async () => {
    if (!selectedCard) {
      setError("Please select a saved card");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await chargeSavedCard({
        payment_method_id: selectedCard.id,
        amount,
      });

      setSuccess("Wallet recharge initiated successfully");
      setAmount("");
      setSelectedCard(null);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Failed to recharge wallet. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow-lg w-100" style={{ maxWidth: "420px" }}>
        <div className="card-body p-4">
          <h4 className="card-title text-center fw-bold mb-4">
            💳 Wallet Recharge
          </h4>

          {/* Alerts */}
          {error && (
            <div className="alert alert-danger py-2">
              {error}
            </div>
          )}
          {success && (
            <div className="alert alert-success py-2">
              {success}
            </div>
          )}

          {/* Amount */}
          <AmountInput amount={amount} setAmount={setAmount} />

          {/* Saved cards */}
          <div className="mb-3">
            <SavedCards onSelect={setSelectedCard} />
          </div>

          {/* Recharge button */}
          <button
            onClick={rechargeWithSavedCard}
            className="btn btn-success w-100 py-2 fw-semibold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" />
                Processing...
              </>
            ) : (
              "Recharge with Saved Card"
            )}
          </button>

          {/* Divider */}
          <div className="text-center my-3 text-muted fw-semibold">
            OR
          </div>

          {/* New card payment */}
          <NewCardPayment amount={amount} />
        </div>
      </div>
    </div>
  );
};

export default WalletRecharge;
