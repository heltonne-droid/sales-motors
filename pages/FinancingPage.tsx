
import React, { useState, useMemo } from 'react';

const FinancingPage: React.FC = () => {
    const [loanAmount, setLoanAmount] = useState(50000);
    const [interestRate, setInterestRate] = useState(5.0);
    const [loanTerm, setLoanTerm] = useState(60);

    const monthlyPayment = useMemo(() => {
        if (loanAmount <= 0 || interestRate <= 0) return 0;
        const monthlyRate = interestRate / 100 / 12;
        const principal = loanAmount;
        const term = loanTerm;
        const payment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term));
        return payment;
    }, [loanAmount, interestRate, loanTerm]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white">Financing Options</h1>
                <p className="mt-2 text-lg text-gray-300">Secure your dream car with our flexible financing plans.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Credit Application Form */}
                <div className="bg-gray-800 p-8 rounded-lg">
                    <h2 className="text-2xl font-bold mb-6">Online Credit Application</h2>
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="First Name" className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                            <input type="text" placeholder="Last Name" className="bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                        </div>
                        <input type="email" placeholder="Email Address" className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                        <input type="tel" placeholder="Phone Number" className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                        <textarea placeholder="Additional Information (Optional)" rows={4} className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"></textarea>
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition-colors">Submit Application</button>
                    </form>
                </div>

                {/* Financing Calculator */}
                <div className="bg-gray-800 p-8 rounded-lg">
                    <h2 className="text-2xl font-bold mb-6">Payment Calculator</h2>
                    <div className="space-y-6">
                        <div>
                            <label className="block text-gray-300 mb-2">Loan Amount: ${loanAmount.toLocaleString()}</label>
                            <input type="range" min="10000" max="500000" step="1000" value={loanAmount} onChange={e => setLoanAmount(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"/>
                        </div>
                        <div>
                            <label className="block text-gray-300 mb-2">Interest Rate: {interestRate.toFixed(1)}%</label>
                            <input type="range" min="1.9" max="15.0" step="0.1" value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"/>
                        </div>
                        <div>
                            <label className="block text-gray-300 mb-2">Loan Term: {loanTerm} months</label>
                             <input type="range" min="24" max="84" step="12" value={loanTerm} onChange={e => setLoanTerm(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"/>
                        </div>
                        <div className="text-center bg-gray-900 p-6 rounded-lg">
                            <p className="text-gray-400 text-lg">Estimated Monthly Payment</p>
                            <p className="text-4xl font-extrabold text-blue-500 mt-2">${monthlyPayment.toFixed(2)}</p>
                            <p className="text-xs text-gray-500 mt-4">This is an estimate and does not include taxes or fees.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FinancingPage;
