import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Calculator, TrendingUp, DollarSign, Calendar, Percent } from 'lucide-react';

interface EMICalculatorProps {
  loanType: string;
  defaultRate?: number;
  defaultTenure?: number;
}

export default function EMICalculator({ 
  loanType, 
  defaultRate = 10.5, 
  defaultTenure = 5 
}: EMICalculatorProps) {
  const [principal, setPrincipal] = useState<number | string>(''); // Empty string initially
  const [rate, setRate] = useState(defaultRate);
  const [tenure, setTenure] = useState(defaultTenure);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    if (principal && typeof principal === 'number' && principal >= 50000 && principal <= 50000000) {
      calculateEMI();
    } else {
      // Reset calculations when principal is empty or out of range
      setEmi(0);
      setTotalInterest(0);
      setTotalAmount(0);
    }
  }, [principal, rate, tenure]);

  const calculateEMI = () => {
    if (!principal || typeof principal !== 'number' || principal <= 0) {
      setEmi(0);
      setTotalInterest(0);
      setTotalAmount(0);
      return;
    }
    
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    
    if (monthlyRate === 0) {
      const calculatedEmi = principal / months;
      setEmi(calculatedEmi);
      setTotalInterest(0);
      setTotalAmount(principal);
    } else {
      const calculatedEmi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                           (Math.pow(1 + monthlyRate, months) - 1);
      setEmi(calculatedEmi);
      setTotalInterest(calculatedEmi * months - principal);
      setTotalAmount(calculatedEmi * months);
    }
  };

  const pieData = [
    { name: 'Principal Amount', value: (principal && typeof principal === 'number') ? principal : 0, color: '#10b981' },
    { name: 'Total Interest', value: totalInterest, color: '#3b82f6' }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-800">{payload[0].name}</p>
          <p className="text-sm text-blue-600 font-bold">{formatCurrency(payload[0].value)}</p>
          <p className="text-xs text-gray-500">
            {((payload[0].value / totalAmount) * 100).toFixed(1)}% of total
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="text-xs font-semibold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="bg-gradient-to-br from-green-50 via-blue-50 to-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-100">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-2 rounded-full mb-4">
          <Calculator className="w-5 h-5" />
          <span className="font-semibold">EMI Calculator</span>
        </div>
        <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          {loanType} Calculator
        </h3>
        <p className="text-gray-600 mt-2">Calculate your monthly EMI and total payment breakdown</p>
      </div>

      {/* Input Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Loan Amount */}
        <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <DollarSign className="w-5 h-5 text-green-500" />
            <label className="text-sm font-semibold text-gray-700">Loan Amount</label>
          </div>
          
          {/* Input Field Only */}
          <div className="mb-3">
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">₹</span>
              <input
                type="text"
                value={principal === '' ? '' : Number(principal).toLocaleString('en-IN')}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^0-9]/g, '');
                  if (value === '') {
                    setPrincipal('');
                  } else {
                    const numValue = Number(value);
                    // Allow typing any number, but only validate and calculate if within range
                    if (!isNaN(numValue)) {
                      setPrincipal(numValue);
                    }
                  }
                }}
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg font-semibold"
                placeholder="Enter loan amount"
              />
            </div>
          </div>
          
          {/* Display Value */}
          <div className="text-center">
            {principal === '' ? (
              <span className="text-2xl font-bold text-gray-400">Enter amount</span>
            ) : typeof principal === 'number' && principal < 50000 ? (
              <span className="text-lg font-semibold text-orange-600">Min: ₹50,000</span>
            ) : typeof principal === 'number' && principal > 50000000 ? (
              <span className="text-lg font-semibold text-red-600">Max: ₹5,00,00,000</span>
            ) : (
              <span className="text-2xl font-bold text-gray-800">{formatCurrency(Number(principal))}</span>
            )}
          </div>
        </div>

        {/* Interest Rate */}
        <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <Percent className="w-5 h-5 text-blue-500" />
            <label className="text-sm font-semibold text-gray-700">Interest Rate (p.a.)</label>
          </div>
          <input
            type="range"
            min="5"
            max="20"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full h-2 bg-gradient-to-r from-green-200 to-blue-200 rounded-lg appearance-none cursor-pointer mb-2"
          />
          <div className="text-center">
            <span className="text-2xl font-bold text-gray-800">{rate.toFixed(1)}%</span>
          </div>
        </div>

        {/* Loan Tenure */}
        <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-5 h-5 text-purple-500" />
            <label className="text-sm font-semibold text-gray-700">Loan Tenure</label>
          </div>
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full h-2 bg-gradient-to-r from-green-200 to-blue-200 rounded-lg appearance-none cursor-pointer mb-2"
          />
          <div className="text-center">
            <span className="text-2xl font-bold text-gray-800">{tenure} years</span>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Results Cards */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">Monthly EMI</p>
                <p className="text-3xl font-bold">{formatCurrency(emi)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-200" />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">Principal Amount</span>
              <span className="text-xl font-bold text-gray-800">
                {principal && principal !== '' ? formatCurrency(Number(principal)) : '₹0'}
              </span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">Total Interest</span>
              <span className="text-xl font-bold text-blue-600">{formatCurrency(totalInterest)}</span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <span className="text-gray-700 font-semibold">Total Amount</span>
              <span className="text-2xl font-bold text-green-600">{formatCurrency(totalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
          <h4 className="text-lg font-semibold text-gray-800 mb-4 text-center">Payment Breakdown</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={CustomLabel}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value: string, entry: any) => (
                  <span className="text-sm text-gray-700">{value}: {formatCurrency(entry.payload.value)}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl border border-blue-100">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
            <Calculator className="w-4 h-4 text-white" />
          </div>
          <div>
            <h5 className="font-semibold text-gray-800 mb-1">Calculation Details</h5>
            <p className="text-sm text-gray-600">
              This calculation is based on a reducing balance method. Actual EMI may vary based on 
              bank policies, processing fees, and other charges. Please consult with our loan 
              advisors for precise calculations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
