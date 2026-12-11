import { useState } from 'react';
import { motion } from 'motion/react';

interface MortgageEstimatorProps {
  onApplyToConsultation: (estimatedBudget: number) => void;
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function MortgageEstimator({ onApplyToConsultation }: MortgageEstimatorProps) {
  const [homePrice, setHomePrice] = useState(765000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.25);
  const [termYears, setTermYears] = useState<30 | 15>(30);
  const [includeTaxesAndHoa, setIncludeTaxesAndHoa] = useState(true);

  const downPaymentAmount = Math.round((homePrice * downPaymentPct) / 100);
  const principal = Math.max(homePrice - downPaymentAmount, 0);
  const monthlyRate = interestRate / 100 / 12;
  const totalPayments = termYears * 12;

  const principalAndInterest =
    monthlyRate === 0
      ? principal / totalPayments
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
        (Math.pow(1 + monthlyRate, totalPayments) - 1);

  const monthlyPropertyTax = Math.round((homePrice * 0.0096) / 12);
  const monthlyInsuranceAndHoa = 245;

  const totalMonthly =
    Math.round(principalAndInterest) +
    (includeTaxesAndHoa ? monthlyPropertyTax + monthlyInsuranceAndHoa : 0);

  return (
    <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-semibold text-[#0D5C75]">
            Prince William County Planning Tool
          </p>
          <h3 className="font-display text-2xl font-medium text-[#0F233C] mt-1">
            Monthly Payment Estimator
          </h3>
        </div>
        <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-md">
          <button
            type="button"
            onClick={() => setTermYears(30)}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              termYears === 30
                ? 'bg-gradient-to-r from-[#0F233C] to-[#0D5C75] text-white'
                : 'text-slate-600 hover:text-[#0F233C]'
            }`}
          >
            30-Year Fixed
          </button>
          <button
            type="button"
            onClick={() => setTermYears(15)}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              termYears === 15
                ? 'bg-gradient-to-r from-[#0F233C] to-[#0D5C75] text-white'
                : 'text-slate-600 hover:text-[#0F233C]'
            }`}
          >
            15-Year Fixed
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="est-price" className="font-medium text-slate-700">
                Target Home Price
              </label>
              <span className="font-semibold text-[#0F233C] tabular-nums">
                {currency.format(homePrice)}
              </span>
            </div>
            <input
              id="est-price"
              type="range"
              min={350000}
              max={1600000}
              step={10000}
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value))}
              className="w-full accent-[#0D5C75] cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1 tabular-nums">
              <span>$350k</span>
              <span>$975k</span>
              <span>$1.6M</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <label htmlFor="est-down" className="font-medium text-slate-700">
                  Down Payment
                </label>
                <span className="font-semibold text-[#0D5C75] tabular-nums">
                  {downPaymentPct}% · {currency.format(downPaymentAmount)}
                </span>
              </div>
              <input
                id="est-down"
                type="range"
                min={3}
                max={40}
                step={1}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="w-full accent-[#0D5C75] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <label htmlFor="est-rate" className="font-medium text-slate-700">
                  Interest Rate
                </label>
                <span className="font-semibold text-[#0F233C] tabular-nums">
                  {interestRate.toFixed(2)}%
                </span>
              </div>
              <input
                id="est-rate"
                type="range"
                min={4.5}
                max={8.0}
                step={0.125}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-[#0F233C] cursor-pointer"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={includeTaxesAndHoa}
              onChange={(e) => setIncludeTaxesAndHoa(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-[#0F233C]"
            />
            <span>Include estimated Prince William County taxes, insurance &amp; HOA</span>
          </label>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
          <div>
            <p className="text-xs text-slate-500">Estimated Monthly Outlay</p>
            <p className="text-3xl font-semibold text-[#0F233C] tabular-nums mt-1">
              {currency.format(totalMonthly)}
              <span className="text-sm font-normal text-slate-500"> / mo</span>
            </p>
          </div>

          <dl className="space-y-2 pt-3 border-t border-slate-200 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-slate-600">Principal &amp; Interest</dt>
              <dd className="font-medium text-[#0F233C] tabular-nums">
                {currency.format(Math.round(principalAndInterest))}
              </dd>
            </div>
            {includeTaxesAndHoa && (
              <>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-600">Est. VA Property Tax</dt>
                  <dd className="font-medium text-[#0F233C] tabular-nums">
                    {currency.format(monthlyPropertyTax)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-600">Est. Insurance &amp; HOA</dt>
                  <dd className="font-medium text-[#0F233C] tabular-nums">
                    {currency.format(monthlyInsuranceAndHoa)}
                  </dd>
                </div>
              </>
            )}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <dt className="text-slate-600">Loan Amount</dt>
              <dd className="font-semibold text-[#0D5C75] tabular-nums">
                {currency.format(principal)}
              </dd>
            </div>
          </dl>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onApplyToConsultation(homePrice)}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-gradient-to-r from-[#0F233C] to-[#0D5C75] hover:from-[#163357] hover:to-[#0F766E] rounded-md transition-all cursor-pointer"
          >
            Discuss Homes Around {currency.format(homePrice)}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
