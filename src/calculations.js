
export const calculateEmi = (principal, annualRate, tenureMonths) => {
    if (principal <= 0 || tenureMonths <= 0 || annualRate < 0) {
        return null;
    }

    if (annualRate === 0) {
        const emi = principal / tenureMonths;

        return {
            emi,
            totalInterest: 0,
            totalPayment: principal,
        };
    }

    const monthlyRate = annualRate / 12 / 100;

    const power = Math.pow(1 + monthlyRate, tenureMonths);

    const emi =
        (principal * monthlyRate * power) / (power - 1);

    const totalPayment = emi * tenureMonths;
    const totalInterest = totalPayment - principal;

    return {
        emi,
        totalInterest,
        totalPayment,
    };
};
