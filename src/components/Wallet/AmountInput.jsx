const AmountInput = ({ amount, setAmount }) => {
  const quickAmounts = [100, 500, 1000];

  const handleChange = (e) => {
    const value = e.target.value;

    // allow empty input
    if (value === "") {
      setAmount("");
      return;
    }

    // prevent negative values
    if (Number(value) < 0) return;

    setAmount(value);
  };

  return (
    <div className="mb-3">
      <label className="form-label fw-semibold">
        Recharge Amount
      </label>

      {/* Amount input */}
      <div className="input-group mb-2">
        <span className="input-group-text">₹</span>
        <input
          type="number"
          className={`form-control ${
            amount !== "" && Number(amount) <= 0 ? "is-invalid" : ""
          }`}
          placeholder="Enter amount"
          value={amount}
          min="1"
          inputMode="numeric"
          onChange={handleChange}
        />
      </div>

      {/* Validation text */}
      {amount !== "" && Number(amount) <= 0 ? (
        <div className="invalid-feedback d-block">
          Please enter an amount greater than ₹0
        </div>
      ) : (
        <div className="form-text">
          Minimum recharge amount is ₹1
        </div>
      )}

      {/* Quick amount buttons */}
      <div className="d-flex gap-2 mt-2">
        {quickAmounts.map((val) => (
          <button
            key={val}
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setAmount(val)}
          >
            ₹{val}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AmountInput;
