import React, { useMemo, useState } from "react";
import "./App.css";
import LoanInputs from "./components/LoanInputs";
import Results from "./components/Results";
import { calculateEmi } from "./calculations";

const App = () => {
  const [loanAmount, setLoanAmount] = useState("0");
  const [interestRate, setInterestRate] = useState("8.5");
  const [tenure, setTenure] = useState("36");
  const [results, setResults] = useState(null);

  const errors = useMemo(() => {
    const validationError = {};

    const amount = Number(loanAmount);
    const rate = Number(interestRate);
    const months = Number(tenure);

    if (loanAmount.trim() === "" || amount <= 0) {
      validationError.loanAmount =
        "Please enter a valid loan amount greater than zero.";
    }

    if (interestRate.trim() === "" || rate < 0) {
      validationError.interestRate = "Interest rate must be zero or greater.";
    }

    if (tenure.trim() === "" || !Number.isInteger(months) || months <= 0) {
      validationError.tenure =
        "Please enter a valid positive whole number of months.";
    }

    return validationError;
  }, [loanAmount, interestRate, tenure]);

  const calculateResults = () => {
    if (Object.keys(errors).length > 0) {
      setResults(null);
      return;
    }

    const results = calculateEmi(
      Number(loanAmount),
      Number(interestRate),
      Number(tenure),
    );

    setResults(results);
    return;
  };

  return (
    <div className="bg-slate-100 px-4 py-10">
      <div className="mx-auto">
        {/* 
        Header
        */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900">
            Loan EMI Calculator
          </h1>
        </div>

        {/* 
        Calculator Card  
        */}
        <div className="bg-white rounded-3xl shadow-lg">
          <div>
            {/* 
            Input Section 
            */}
            <div className="p-3">
              <h2 className="text-xl font-bold text-gray-900 mb-7">
                Loan Details
              </h2>

              <LoanInputs
                loanAmount={loanAmount}
                interestRate={interestRate}
                tenure={tenure}
                setLoanAmount={setLoanAmount}
                setInterestRate={setInterestRate}
                setTenure={setTenure}
                errors={errors}
              />

              <button
                onClick={() => {
                  setLoanAmount("0");
                  setInterestRate("8.5");
                  setTenure("36");
                  setResults(null);
                }}
                className="mt-6 text-indigo-600 font-semibold
                text-sm"
              >
                Reset to default values
              </button>
            </div>

            {/* 
            Results Section 
            */}

            <button
              onClick={() => {
                calculateResults();
              }}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg m-6"
            >
              CALCULATE
            </button>

            <div className="bg-slate-50 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-7">
                EMI Summary
              </h2>

              <Results results={results} principal={Number(loanAmount)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
