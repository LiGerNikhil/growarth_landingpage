import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Calculator, TrendingUp, DollarSign, Calendar, Percent, Download, Share2, FileText, Table, Home, Car, User, GraduationCap, Briefcase, Building2, CreditCard } from 'lucide-react';

interface LoanType {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  defaultAmount: number;
  defaultRate: number;
  defaultTenure: number;
  color: string;
}

interface PaymentSchedule {
  month: number;
  emi: number;
  interest: number;
  principal: number;
  balance: number;
  year: number;
}

interface YearlySummary {
  year: number;
  totalEmi: number;
  totalInterest: number;
  totalPrincipal: number;
  closingBalance: number;
}

const loanTypes: LoanType[] = [
  { id: 'home', name: 'Home Loan', icon: Home, defaultAmount: 5000000, defaultRate: 8.5, defaultTenure: 20, color: '#10b981' },
  { id: 'personal', name: 'Personal Loan', icon: User, defaultAmount: 500000, defaultRate: 10.5, defaultTenure: 5, color: '#3b82f6' },
  { id: 'car', name: 'Vehicle Loan', icon: Car, defaultAmount: 800000, defaultRate: 9.0, defaultTenure: 7, color: '#f59e0b' },
  { id: 'education', name: 'Education Loan', icon: GraduationCap, defaultAmount: 1000000, defaultRate: 8.5, defaultTenure: 8, color: '#8b5cf6' },
  { id: 'business', name: 'Business Loan', icon: Briefcase, defaultAmount: 2500000, defaultRate: 12.0, defaultTenure: 7, color: '#ef4444' },
  { id: 'property', name: 'Loan Against Property', icon: Building2, defaultAmount: 3000000, defaultRate: 9.0, defaultTenure: 10, color: '#06b6d4' },
  { id: 'overdraft', name: 'Overdraft Facility', icon: CreditCard, defaultAmount: 2000000, defaultRate: 11.0, defaultTenure: 1, color: '#84cc16' }
];

export default function EMICalculatorPage() {
  const [selectedLoanType, setSelectedLoanType] = useState<LoanType>(loanTypes[0]);
  const [principal, setPrincipal] = useState<string>('');
  const [rate, setRate] = useState<string>('');
  const [tenure, setTenure] = useState<string>('');
  const [tenureType, setTenureType] = useState<'years' | 'months'>('years');
  const [emiScheme, setEmiScheme] = useState<'arrears' | 'advance'>('arrears');
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [scheduleView, setScheduleView] = useState<'monthly' | 'yearly'>('monthly');
  const [showSchedule, setShowSchedule] = useState(false);

  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [paymentSchedule, setPaymentSchedule] = useState<PaymentSchedule[]>([]);
  const [yearlySummary, setYearlySummary] = useState<YearlySummary[]>([]);

  // Initialize default values when loan type changes
  useEffect(() => {
    setPrincipal(selectedLoanType.defaultAmount.toString());
    setRate(selectedLoanType.defaultRate.toString());
    setTenure(selectedLoanType.defaultTenure.toString());
  }, [selectedLoanType]);

  // Calculate EMI whenever inputs change
  useEffect(() => {
    calculateEMI();
  }, [principal, rate, tenure, tenureType, emiScheme]);

  const calculateEMI = () => {
    const p = Number(principal) || 0;
    const r = Number(rate) || 0;
    let n = Number(tenure) || 0;

    if (tenureType === 'months') {
      n = n / 12; // Convert months to years for calculation
    }

    if (p <= 0 || r <= 0 || n <= 0) {
      resetResults();
      return;
    }

    const monthlyRate = r / 12 / 100;
    const months = n * 12;

    let calculatedEmi = 0;
    if (monthlyRate === 0) {
      calculatedEmi = p / months;
    } else {
      calculatedEmi = (p * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                      (Math.pow(1 + monthlyRate, months) - 1);
    }

    // Adjust for EMI in advance (first EMI paid upfront)
    if (emiScheme === 'advance') {
      calculatedEmi = calculatedEmi / (1 + monthlyRate);
    }

    const totalPayment = calculatedEmi * months;
    const interest = totalPayment - p;

    setEmi(Math.round(calculatedEmi * 100) / 100);
    setTotalInterest(Math.round(interest * 100) / 100);
    setTotalAmount(Math.round(totalPayment * 100) / 100);

    generatePaymentSchedule(p, monthlyRate, calculatedEmi, months);
  };

  const generatePaymentSchedule = (principal: number, monthlyRate: number, emi: number, months: number) => {
    const schedule: PaymentSchedule[] = [];
    let balance = principal;

    for (let month = 1; month <= months; month++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = emi - interestPayment;
      balance -= principalPayment;

      const year = Math.ceil(month / 12);

      schedule.push({
        month,
        emi: Math.round(emi * 100) / 100,
        interest: Math.round(interestPayment * 100) / 100,
        principal: Math.round(principalPayment * 100) / 100,
        balance: Math.max(0, Math.round(balance * 100) / 100),
        year
      });
    }

    setPaymentSchedule(schedule);
    generateYearlySummary(schedule);
  };

  const generateYearlySummary = (schedule: PaymentSchedule[]) => {
    const summary: { [key: number]: YearlySummary } = {};

    schedule.forEach(payment => {
      if (!summary[payment.year]) {
        summary[payment.year] = {
          year: payment.year,
          totalEmi: 0,
          totalInterest: 0,
          totalPrincipal: 0,
          closingBalance: 0
        };
      }

      summary[payment.year].totalEmi += payment.emi;
      summary[payment.year].totalInterest += payment.interest;
      summary[payment.year].totalPrincipal += payment.principal;
      summary[payment.year].closingBalance = payment.balance;
    });

    setYearlySummary(Object.values(summary));
  };

  const resetResults = () => {
    setEmi(0);
    setTotalInterest(0);
    setTotalAmount(0);
    setPaymentSchedule([]);
    setYearlySummary([]);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const pieData = [
    { name: 'Principal Amount', value: Number(principal) || 0, color: selectedLoanType.color },
    { name: 'Total Interest', value: totalInterest, color: '#6b7280' }
  ];

  const barData = yearlySummary.map(year => ({
    year: `Year ${year.year}`,
    principal: year.totalPrincipal,
    interest: year.totalInterest,
    total: year.totalEmi
  }));

  const handleExportPDF = () => {
    // Placeholder for PDF export functionality
    alert('PDF export functionality would be implemented here');
  };

  const handleExportExcel = () => {
    // Placeholder for Excel export functionality
    alert('Excel export functionality would be implemented here');
  };

  const handleShareLink = () => {
    const params = new URLSearchParams({
      type: selectedLoanType.id,
      amount: principal,
      rate: rate,
      tenure: tenure,
      tenureType: tenureType
    });
    
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    navigator.clipboard.writeText(url);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-28">
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-500 via-blue-500 to-green-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                <Calculator className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
            </div>
            <div className="text-white">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">EMI Calculator</h1>
              <p className="text-lg sm:text-xl lg:text-2xl text-white/90 drop-shadow-md font-medium">Calculate your monthly EMI and total payment breakdown</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Type Selection */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Mobile Dropdown */}
        <div className="md:hidden mb-6">
          <div className="bg-gradient-to-r from-sky-50 via-blue-50 to-green-50 rounded-xl p-6 shadow-lg border border-sky-200 hover:shadow-xl transition-all duration-300">
            <label className="text-sm font-semibold text-gray-700 mb-4 block flex items-center gap-2">
              <Calculator className="w-4 h-4 text-sky-500" />
              Select Loan Type
            </label>
            <div className="relative group">
              <select
                value={selectedLoanType.id}
                onChange={(e) => {
                  const selectedType = loanTypes.find(type => type.id === e.target.value);
                  if (selectedType) {
                    setSelectedLoanType(selectedType);
                  }
                }}
                className="w-full px-4 py-4 border-2 border-sky-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-400 bg-white/80 backdrop-blur-sm text-base sm:text-lg font-semibold appearance-none cursor-pointer transition-all duration-300 hover:border-sky-300 hover:bg-white hover:shadow-md"
              >
                {loanTypes.map((type) => (
                  <option key={type.id} value={type.id} className="py-2">
                    {type.name}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <div className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-sky-500 transition-transform duration-300 group-hover:rotate-180"></div>
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-600 bg-white/60 rounded-lg p-3 border border-sky-100">
              <p className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                Selected: <span className="font-semibold text-sky-600">{selectedLoanType.name}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden md:block mb-6 sm:mb-8">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {loanTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedLoanType(type)}
                  className={`flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all duration-300 ${
                    selectedLoanType.id === type.id
                      ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white shadow-lg transform scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="hidden sm:inline">{type.name}</span>
                  <span className="sm:hidden">{type.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1 space-y-4 sm:space-y-6">
            {/* Loan Amount */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                <label className="text-sm font-semibold text-gray-700">Loan Amount</label>
              </div>
              
              <div className="mb-3 sm:mb-4">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold text-sm sm:text-base">₹</span>
                  <input
                    type="text"
                    value={principal === '' ? '' : Number(principal).toLocaleString('en-IN')}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9]/g, '');
                      if (value === '') {
                        setPrincipal('');
                      } else {
                        const numValue = Number(value);
                        if (!isNaN(numValue) && numValue >= 0 && numValue <= 50000000) {
                          setPrincipal(numValue.toString());
                        }
                      }
                    }}
                    className="w-full pl-7 sm:pl-8 pr-3 sm:pr-4 py-3 sm:py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-green-500/20 focus:border-green-400 bg-gray-50/50 hover:bg-white transition-all duration-300 text-base sm:text-lg font-semibold"
                    placeholder="Enter loan amount"
                  />
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="50000000"
                step="50000"
                value={principal || 0}
                onChange={(e) => setPrincipal(e.target.value)}
                className="w-full h-2 bg-gradient-to-r from-green-200 to-blue-200 rounded-lg appearance-none cursor-pointer slider-mobile hover:from-green-300 hover:to-blue-300 transition-all duration-300"
              />
              
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>₹0</span>
                <span>₹5Cr</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Percent className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                <label className="text-sm font-semibold text-gray-700">Interest Rate (p.a.)</label>
              </div>
              
              <div className="mb-3 sm:mb-4">
                <div className="relative">
                  <input
                    type="text"
                    value={rate}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9.]/g, '');
                      const numValue = Number(value);
                      if (!isNaN(numValue) && numValue >= 0 && numValue <= 20) {
                        setRate(value);
                      }
                    }}
                    className="w-full pr-6 sm:pr-8 pl-3 sm:pl-4 py-3 sm:py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 bg-gray-50/50 hover:bg-white transition-all duration-300 text-base sm:text-lg font-semibold"
                    placeholder="Enter rate"
                  />
                  <span className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold text-sm sm:text-base">%</span>
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="20"
                step="0.1"
                value={rate || 0}
                onChange={(e) => setRate(e.target.value)}
                className="w-full h-2 bg-gradient-to-r from-blue-200 to-green-200 rounded-lg appearance-none cursor-pointer slider-mobile hover:from-blue-300 hover:to-green-300 transition-all duration-300"
              />
              
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>0%</span>
                <span>20%</span>
              </div>
            </div>

            {/* Loan Tenure */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
                <label className="text-sm font-semibold text-gray-700">Loan Tenure</label>
              </div>
              
              <div className="flex gap-1 sm:gap-2 mb-3 sm:mb-4">
                <button
                  onClick={() => setTenureType('years')}
                  className={`flex-1 py-3 px-2 sm:px-3 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 ${
                    tenureType === 'years' 
                      ? 'bg-purple-100 text-purple-700 border-2 border-purple-300 shadow-md' 
                      : 'bg-gray-100 text-gray-600 border-2 border-gray-200 hover:bg-gray-200'
                  }`}
                >
                  Years
                </button>
                <button
                  onClick={() => setTenureType('months')}
                  className={`flex-1 py-3 px-2 sm:px-3 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 ${
                    tenureType === 'months' 
                      ? 'bg-purple-100 text-purple-700 border-2 border-purple-300 shadow-md' 
                      : 'bg-gray-100 text-gray-600 border-2 border-gray-200 hover:bg-gray-200'
                  }`}
                >
                  Months
                </button>
              </div>
              
              <div className="mb-3 sm:mb-4">
                <input
                  type="text"
                  value={tenure}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    const numValue = Number(value);
                    const max = tenureType === 'years' ? 30 : 360;
                    if (!isNaN(numValue) && numValue >= 0 && numValue <= max) {
                      setTenure(value);
                    }
                  }}
                  className="w-full px-3 sm:px-4 py-3 sm:py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-400 bg-gray-50/50 hover:bg-white transition-all duration-300 text-base sm:text-lg font-semibold"
                  placeholder={`Enter tenure in ${tenureType}`}
                />
              </div>

              <input
                type="range"
                min="0"
                max={tenureType === 'years' ? 30 : 360}
                step={tenureType === 'years' ? 1 : 6}
                value={tenure || 0}
                onChange={(e) => setTenure(e.target.value)}
                className="w-full h-2 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg appearance-none cursor-pointer slider-mobile hover:from-purple-300 hover:to-pink-300 transition-all duration-300"
              />
              
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>0 {tenureType === 'years' ? 'year' : 'months'}</span>
                <span>{tenureType === 'years' ? '30' : '360'} {tenureType === 'years' ? 'years' : 'months'}</span>
              </div>
            </div>

            {/* Additional Options */}
            {selectedLoanType.id === 'car' && (
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1">
                <label className="text-sm font-semibold text-gray-700 mb-3 block">EMI Scheme</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEmiScheme('arrears')}
                    className={`flex-1 py-3 px-2 sm:px-3 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 ${
                      emiScheme === 'arrears' 
                        ? 'bg-orange-100 text-orange-700 border-2 border-orange-300 shadow-md' 
                        : 'bg-gray-100 text-gray-600 border-2 border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    EMI in Arrears
                  </button>
                  <button
                    onClick={() => setEmiScheme('advance')}
                    className={`flex-1 py-3 px-2 sm:px-3 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 ${
                      emiScheme === 'advance' 
                        ? 'bg-orange-100 text-orange-700 border-2 border-orange-300 shadow-md' 
                        : 'bg-gray-100 text-gray-600 border-2 border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    EMI in Advance
                  </button>
                </div>
              </div>
            )}

            {/* Special Note for Overdraft */}
            {selectedLoanType.id === 'overdraft' && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-3">
                  <CreditCard className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-amber-800 mb-1">Overdraft Facility</h4>
                    <p className="text-sm text-amber-700">
                      This calculator shows interest calculations for overdraft facilities. 
                      Actual overdraft limits and terms may vary based on your credit profile.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Special Note for Education Loan */}
            {selectedLoanType.id === 'education' && (
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-purple-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-purple-800 mb-1">Education Loan</h4>
                    <p className="text-sm text-purple-700">
                      Education loans often have repayment holidays during study period. 
                      This calculator assumes immediate repayment. Actual terms may vary.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Start Date */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1">
              <label className="text-sm font-semibold text-gray-700 mb-3 block flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-500" />
                EMI Start Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-400 bg-gray-50/50 hover:bg-white transition-all duration-300 text-base sm:text-lg font-semibold cursor-pointer"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <div className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-gray-400"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Results Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-green-400/20 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mt-8 -mr-8"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-green-100 text-xs sm:text-sm font-medium">Monthly EMI</p>
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg">{formatCurrency(emi)}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-12 h-12 bg-blue-50 rounded-full -mt-6 -mr-6"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-600 text-xs sm:text-sm font-medium">Total Interest</p>
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-blue-600" />
                    </div>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-blue-600">{formatCurrency(totalInterest)}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-12 h-12 bg-green-50 rounded-full -mt-6 -mr-6"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-600 text-xs sm:text-sm font-medium">Total Payment</p>
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Calculator className="w-4 h-4 text-green-600" />
                    </div>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-green-600">{formatCurrency(totalAmount)}</p>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
              {/* Pie Chart */}
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1">
                <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  Payment Breakdown
                </h4>
                <ResponsiveContainer width="100%" height={200} className="sm:h-[250px]">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                      outerRadius={window.innerWidth < 640 ? 60 : 80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: any) => formatCurrency(Number(value))} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Bar Chart */}
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1">
                <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  Year-wise Payment
                </h4>
                <ResponsiveContainer width="100%" height={200} className="sm:h-[250px]">
                  <BarChart data={barData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="year" 
                      fontSize={window.innerWidth < 640 ? 10 : 12}
                      angle={window.innerWidth < 640 ? -45 : 0}
                      textAnchor={window.innerWidth < 640 ? 'end' : 'middle'}
                      height={window.innerWidth < 640 ? 60 : 40}
                    />
                    <YAxis 
                      tickFormatter={(value) => `₹${(value/100000).toFixed(0)}L`} 
                      fontSize={window.innerWidth < 640 ? 10 : 12}
                    />
                    <Tooltip formatter={(value: any) => formatCurrency(Number(value))} />
                    <Legend 
                      wrapperStyle={{ fontSize: window.innerWidth < 640 ? '12px' : '14px' }}
                    />
                    <Bar dataKey="principal" stackId="a" fill={selectedLoanType.color} name="Principal" />
                    <Bar dataKey="interest" stackId="a" fill="#6b7280" name="Interest" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Action Buttons - Material Design FABs */}
            <div className="flex flex-wrap gap-3 sm:gap-4 justify-center sm:justify-start">
              <button
                onClick={() => setShowSchedule(!showSchedule)}
                className="group relative bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-2xl px-6 py-4 sm:px-8 sm:py-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-3 font-semibold text-sm sm:text-base min-h-[56px]"
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Table className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <span className="hidden sm:inline">{showSchedule ? 'Hide' : 'Show'} Schedule</span>
                <span className="sm:hidden">{showSchedule ? 'Hide' : 'Show'}</span>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-xs text-white font-bold">!</span>
                </div>
              </button>
              
              <button
                onClick={handleExportPDF}
                className="group relative bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-2xl px-6 py-4 sm:px-8 sm:py-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-3 font-semibold text-sm sm:text-base min-h-[56px]"
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <span className="hidden sm:inline">PDF</span>
                <span className="sm:hidden">PDF</span>
              </button>
              
              <button
                onClick={handleExportExcel}
                className="group relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-2xl px-6 py-4 sm:px-8 sm:py-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-3 font-semibold text-sm sm:text-base min-h-[56px]"
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <span className="hidden sm:inline">Excel</span>
                <span className="sm:hidden">Excel</span>
              </button>
              
              <button
                onClick={handleShareLink}
                className="group relative bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-2xl px-6 py-4 sm:px-8 sm:py-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-3 font-semibold text-sm sm:text-base min-h-[56px]"
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <span className="hidden sm:inline">Share</span>
                <span className="sm:hidden">Share</span>
              </button>
            </div>

            {/* Payment Schedule Table */}
            {showSchedule && (
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100/50 transition-all duration-300 hover:-translate-y-1">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3">
                  <h4 className="text-base sm:text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    Payment Schedule
                  </h4>
                  <div className="flex gap-1 sm:gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => setScheduleView('monthly')}
                      className={`flex-1 sm:flex-initial px-4 py-3 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 ${
                        scheduleView === 'monthly' 
                          ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg hover:shadow-xl' 
                          : 'bg-gray-100 text-gray-600 border-2 border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      onClick={() => setScheduleView('yearly')}
                      className={`flex-1 sm:flex-initial px-4 py-3 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 ${
                        scheduleView === 'yearly' 
                          ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg hover:shadow-xl' 
                          : 'bg-gray-100 text-gray-600 border-2 border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      Yearly
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto -mx-4 sm:mx-0">
                  <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                    {scheduleView === 'monthly' ? (
                      <table className="min-w-full text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b-2 border-gray-200">
                            <th className="text-left py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50 rounded-tl-lg">Month</th>
                            <th className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50">EMI</th>
                            <th className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50">Interest</th>
                            <th className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50">Principal</th>
                            <th className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50 rounded-tr-lg">Balance</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paymentSchedule.slice(0, window.innerWidth < 640 ? 6 : 12).map((payment, index) => (
                            <tr key={payment.month} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                              <td className="py-3 sm:py-4 px-3 sm:px-4 font-medium">{payment.month}</td>
                              <td className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-green-600">{formatCurrency(payment.emi)}</td>
                              <td className="text-right py-3 sm:py-4 px-3 sm:px-4 text-blue-600">{formatCurrency(payment.interest)}</td>
                              <td className="text-right py-3 sm:py-4 px-3 sm:px-4 text-purple-600">{formatCurrency(payment.principal)}</td>
                              <td className="text-right py-3 sm:py-4 px-3 sm:px-4 text-gray-600">{formatCurrency(payment.balance)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <table className="min-w-full text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b-2 border-gray-200">
                            <th className="text-left py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50 rounded-tl-lg">Year</th>
                            <th className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50">Total EMI</th>
                            <th className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50">Interest</th>
                            <th className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50">Principal</th>
                            <th className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-gray-800 bg-gray-50 rounded-tr-lg">Balance</th>
                          </tr>
                        </thead>
                        <tbody>
                          {yearlySummary.map((year, index) => (
                            <tr key={year.year} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                              <td className="py-3 sm:py-4 px-3 sm:px-4 font-medium">{year.year}</td>
                              <td className="text-right py-3 sm:py-4 px-3 sm:px-4 font-semibold text-green-600">{formatCurrency(year.totalEmi)}</td>
                              <td className="text-right py-3 sm:py-4 px-3 sm:px-4 text-blue-600">{formatCurrency(year.totalInterest)}</td>
                              <td className="text-right py-3 sm:py-4 px-3 sm:px-4 text-purple-600">{formatCurrency(year.totalPrincipal)}</td>
                              <td className="text-right py-3 sm:py-4 px-3 sm:px-4 text-gray-600">{formatCurrency(year.closingBalance)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>

                {paymentSchedule.length > (window.innerWidth < 640 ? 6 : 12) && scheduleView === 'monthly' && (
                  <div className="mt-4 text-center">
                    <p className="text-gray-600 text-xs sm:text-sm bg-gray-50 rounded-lg p-3 border border-gray-200">
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      Showing first {window.innerWidth < 640 ? 6 : 12} months of {paymentSchedule.length} total months
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
