import React from "react";

const LoanInputs = ({
  loanAmount,
  interestRate,
  tenure,
  setLoanAmount,
  setInterestRate,
  setTenure,
  errors,
}) => {
  return (
    <div className="space-y-4">
      {/* Loan Amount */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2">
          Loan Amount (₹)
        </label>

        <input
          type="text"
          value={loanAmount}
          onChange={(e) => setLoanAmount(e.target.value)}
          placeholder="Enter loan amount"
          className="w-full rounded-xl border border-gray-300 px-4 py-3"
        />

        {errors.loanAmount && (
          <p className="text-sm text-red-500 mt-1">{errors.loanAmount}</p>
        )}
      </div>

      {/* Interest Rate */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2">
          Annual Interest Rate (%)
        </label>

        <input
          type="text"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
          placeholder="Enter interest rate"
          className="w-full rounded-xl border border-gray-300 px-4 py-3"
        />

        {errors.interestRate && (
          <p className="text-sm text-red-500 mt-1">{errors.interestRate}</p>
        )}
      </div>

      {/* Tenure */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2">
          Loan Tenure (Months)
        </label>

        <input
          type="text"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          placeholder="Enter tenure in months"
          className="w-full rounded-xl border border-gray-300 px-4 py-3"
        />

        {errors.tenure && (
          <p className="text-sm text-red-500 mt-1">{errors.tenure}</p>
        )}
      </div>
    </div>
  );
};

export default LoanInputs;
