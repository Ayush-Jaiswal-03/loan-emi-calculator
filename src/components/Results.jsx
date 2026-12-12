import React from "react";

const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
};

const Results = ({ results, principal }) => {
  if (!results) {
    return (
      <div className="flex items-center justify-center text-red-400 text-center font-bold">
        Enter valid loan details to see your EMI calculation.
      </div>
    );
  }

  return (
    <div>
      {/* 
      Monthly EMI 
      */}
      <div className="bg-indigo-600 rounded-2xl p-6 text-white">
        <p className="text-indigo-100 text-sm">Your Monthly EMI</p>

        <h2 className="text-4xl font-bold mt-3">
          {formatCurrency(results.emi)}
        </h2>

        <p className="text-indigo-100 text-sm mt-3">Fixed monthly repayment</p>
      </div>

      {/* 
      Breakdown 
      */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 p-4">
          <p className="text-sm text-gray-500">Principal Amount</p>
          <h3 className="text-lg font-bold text-gray-800 mt-2">
            {formatCurrency(principal)}
          </h3>
        </div>

        <div className="bg-gray-50 p-4">
          <p className="text-sm text-gray-500">Total Interest</p>
          <h3 className="text-lg font-bold text-gray-800 mt-2">
            {formatCurrency(results.totalInterest)}
          </h3>
        </div>
      </div>

      {/* 
      Total Payment 
      */}
      <div className="p-5">
        <p className="text-sm text-gray-500">Total Repayment Amount</p>

        <h3 className="text-2xl font-bold text-gray-900">
          {formatCurrency(results.totalPayment)}
        </h3>
      </div>
    </div>
  );
};

export default Results;
