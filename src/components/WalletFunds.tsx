/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CreditCard, Wallet, Landmark, RefreshCw, Check, ArrowRight, ShieldCheck } from "lucide-react";

interface PaymentHistoryItem {
  date: string;
  type: string;
  amount: number;
  status: 'Success' | 'Pending' | 'Failed';
}

interface WalletFundsProps {
  currentBalanceNgn: number;
  onBalanceUpdated: (newBalance: number) => void;
}

export default function WalletFunds({ currentBalanceNgn, onBalanceUpdated }: WalletFundsProps) {
  const [amount, setAmount] = useState("");
  const [gateway, setGateway] = useState("SprintPay");
  const [isProcessing, setIsProcessing] = useState(false);
  const [transactionSuccess, setTransactionSuccess] = useState(false);
  const [lastCreditAmount, setLastCreditAmount] = useState<number>(0);

  const [paymentHistory, setPaymentHistory] = useState<PaymentHistoryItem[]>([]);

  const handleFundWalletSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fundAmount = parseFloat(amount);

    if (isNaN(fundAmount) || fundAmount < 2000) {
      alert("Minimum amount for top-ups is NGN 2,000. Please adjust your request.");
      return;
    }

    setIsProcessing(true);
    setTransactionSuccess(false);

    // Simulate instant secure PG approval
    setTimeout(() => {
      const updatedBalance = currentBalanceNgn + fundAmount;
      onBalanceUpdated(updatedBalance);
      setLastCreditAmount(fundAmount);
      setIsProcessing(false);
      setTransactionSuccess(true);
      setAmount("");

      // Add to local payment history ledger
      const today = new Date();
      const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
      const formattedDate = today.toLocaleDateString('en-US', options);

      setPaymentHistory(prev => [
        { date: formattedDate, type: gateway, amount: fundAmount, status: "Success" },
        ...prev
      ]);
    }, 1500);
  };

  return (
    <div className="space-y-6" id="wallet-funds-panel">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: payment options & inputs */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 lg:col-span-5 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center mx-auto">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Fund Wallet</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">Credit virtual balance via card, transfer, or online checkout.</p>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
            <span className="text-[9px] text-slate-500 dark:text-slate-500 uppercase font-semibold">Current Available Balance</span>
            <span className="text-xl font-bold font-mono text-emerald-400 block mt-1">
              ₦{currentBalanceNgn.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <form onSubmit={handleFundWalletSubmit} className="space-y-4">
            
            {/* Amount input */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600 dark:text-slate-400 font-medium block">
                Amount (NGN)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs font-bold text-slate-500 dark:text-slate-500">₦</span>
                <input 
                  type="number" 
                  min="2000"
                  placeholder="e.g. 5000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full text-xs pl-8 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:border-indigo-500 focus:outline-none font-mono"
                  id="wallet-fund-amount-input"
                  required
                />
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-500 block">Minimum amount: NGN 2,000</span>
            </div>

            {/* Gateway Selection */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600 dark:text-slate-400 font-medium block">
                Payment gateway
              </label>
              <select 
                value={gateway}
                onChange={(e) => setGateway(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 focus:border-indigo-500 focus:outline-none"
                id="payment-gateway-select"
              >
                <option value="SprintPay">SprintPay Checkout (Instant Automatics)</option>
                <option value="Bank Transfer">Direct Bank Transfer Gateway</option>
                <option value="Card Gateway / Paystack">CreditCard / Paystack Link</option>
                <option value="USDT TRC20 Platform">USDT TRC-20 (Immediate Allocation)</option>
              </select>
            </div>

            {/* Simulated credit notification info block */}
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-dashed border-slate-200 dark:border-slate-800/80 text-[10px] text-slate-500 dark:text-slate-500 flex gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block text-slate-600 dark:text-slate-400">Automatic Sync Setup</span>
                Sellers are processed instantly. When your payment matches, Supabase trigger codes credit balances immediately and push confirmation tickets via Telegram bot.
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="cursor-pointer w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-600/10"
              id="submit-fund-wallet-btn"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Generating secure gateway tokens...
                </>
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          {/* Checkout Status Dialog inside column */}
          {transactionSuccess && (
            <div className="p-4 bg-emerald-500/15 border border-emerald-500/20 rounded-xl text-emerald-300 space-y-2">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 bg-emerald-500 text-slate-950 rounded-full p-0.5" />
                <span className="text-xs font-bold font-sans">Payment Allocated Successfully!</span>
              </div>
              <p className="text-[10px] leading-relaxed opacity-90">
                Processed via <b>{gateway} API</b>. Your virtual balance credited with <b>₦{lastCreditAmount.toLocaleString()} NGN</b>. Trace key dispatched to your Telegram notification channel.
              </p>
            </div>
          )}
        </div>

        {/* Right column: tabular view of payment history ledger matching reference screenshots */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-indigo-400" />
              Payment History
            </h3>
            <span className="text-[10px] text-slate-600 dark:text-slate-400">SprintPay Merchant Accounts Sync</span>
          </div>

          <div className="overflow-x-auto">
            {paymentHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center text-slate-500 dark:text-slate-400">
                <svg className="w-12 h-12 mb-4 text-slate-300 dark:text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                <p className="text-sm">No transactions yet.</p>
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-500 font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Gateway Type</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                    <th className="py-3 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {paymentHistory.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50 dark:bg-slate-950/20 text-slate-700 dark:text-slate-300">
                      <td className="py-3 px-4 text-xs font-sans text-slate-600 dark:text-slate-400">{item.date}</td>
                      <td className="py-3 px-4 text-xs font-sans">{item.type}</td>
                      <td className="py-3 px-4 text-right text-xs font-bold text-emerald-400">
                        ₦{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/15 text-emerald-400 font-sans">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
