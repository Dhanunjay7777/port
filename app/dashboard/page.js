'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/app/components/dashboard/Sidebar';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('Full Statistics');
  const [transactions, setTransactions] = useState([]);
  const [transactionsError, setTransactionsError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadTransactions = async () => {
      try {
        const response = await fetch('/api/investment-transactions');
        const payload = await response.json();

        if (!response.ok || !payload?.success) {
          throw new Error(payload?.error || 'Failed to load transactions');
        }

        if (isMounted) {
          const sorted = (payload.data || []).slice().sort((a, b) => {
            return Number(a.transaction_id) - Number(b.transaction_id);
          });
          setTransactions(sorted);
          setTransactionsError('');
        }
      } catch (error) {
        if (isMounted) {
          setTransactions([]);
          setTransactionsError(error.message || 'Failed to load transactions');
        }
      }
    };

    loadTransactions();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-gray-100">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="px-10 py-8 w-full">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
            <div className="inline-flex rounded-full bg-gray-200 p-1">
              <button
                className={`px-4 py-2 text-sm font-semibold rounded-full transition ${
                  activeTab === 'Full Statistics'
                    ? 'bg-white text-gray-900 shadow'
                    : 'text-gray-500'
                }`}
                onClick={() => setActiveTab('Full Statistics')}
              >
                Full Statistics
              </button>
              <button
                className={`px-4 py-2 text-sm font-semibold rounded-full transition ${
                  activeTab === 'Results Summary'
                    ? 'bg-white text-gray-900 shadow'
                    : 'text-gray-500'
                }`}
                onClick={() => setActiveTab('Results Summary')}
              >
                Results Summary
              </button>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                    <path d="M20 20L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <input
                  placeholder="Search"
                  className="border border-gray-200 pl-9 pr-4 py-2 rounded-lg text-sm w-48 bg-gray-50"
                />
              </div>
              <button className="w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-700 text-xl">+</button>
              <div className="w-10 h-10 rounded-full bg-gray-300"></div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 border border-dashed border-gray-300">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">Team Payments</p>
                  <p className="text-xs text-gray-400 mt-1">07 Dec approval</p>
                </div>
                <div className="w-6 h-6 rounded-full border border-gray-300"></div>
              </div>
              <div className="mt-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                <div className="w-8 h-8 rounded-full bg-gray-400"></div>
                <div className="ml-2 text-xs text-gray-600">25+</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-dashed border-gray-300">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">Savings</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-purple-200"></div>
              </div>
              <div className="mt-4">
                <svg className="w-full h-16" viewBox="0 0 160 60">
                  <path d="M 0 40 Q 20 20, 40 30 T 80 20 T 120 30 T 160 18" stroke="#8B5CF6" strokeWidth="2" fill="none" />
                </svg>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">$5,839</p>
                    <p className="text-xs text-red-500">-11% last week</p>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-gray-900 text-white text-sm">{'>'}</button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-900">Income statistics</p>
                <span className="text-xs text-green-600">+8%</span>
              </div>
              <div className="mt-4 flex items-end gap-3 h-24">
                <div className="flex-1 rounded-md bg-teal-200 h-12"></div>
                <div className="flex-1 rounded-md bg-teal-300 h-16"></div>
                <div className="flex-1 rounded-md bg-orange-400 h-24"></div>
              </div>
              <div className="mt-3 flex gap-4 text-xs text-gray-500">
                <span>15%</span>
                <span>21%</span>
                <span>32%</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-400 to-teal-500 rounded-2xl p-6 text-white relative">
              <div className="absolute right-5 top-5 w-3 h-3 rounded-full bg-white/70"></div>
              <p className="text-3xl font-bold">$95.9</p>
              <p className="text-xs text-teal-100">Per Month</p>
              <p className="mt-6 text-sm font-semibold">Choose Best Plan
                <br />For You!</p>
              <div className="mt-6 flex gap-3">
                <button className="bg-white text-gray-900 px-4 py-2 rounded-full text-xs font-semibold">Details</button>
                <button className="bg-gray-900 text-white px-4 py-2 rounded-full text-xs font-semibold">Upgrade</button>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Recently Payments</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl px-6 py-4 border border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-300"></div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Emma Ryan Jr.</p>
                    <p className="text-xs text-gray-500">Mar 9, 2023</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-gray-900">$4,823</span>
                  <span className="bg-teal-100 text-teal-700 text-xs px-3 py-1 rounded-full font-semibold">Done</span>
                  <button className="text-gray-400 text-lg">...</button>
                </div>
              </div>
              <div className="bg-white rounded-2xl px-6 py-4 border border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-300"></div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Justin Weber</p>
                    <p className="text-xs text-gray-500">Mar 2, 2023</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-gray-900">$3,937</span>
                  <span className="bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full font-semibold">Pending</span>
                  <button className="text-gray-400 text-lg">...</button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Transactions</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Transaction ID</th>
                    <th className="px-6 py-4 font-semibold">SIP ID</th>
                    <th className="px-6 py-4 font-semibold">Investor ID</th>
                    <th className="px-6 py-4 font-semibold">Fund ID</th>
                    <th className="px-6 py-4 font-semibold">Invested Amount</th>
                    <th className="px-6 py-4 font-semibold">NAV at Purchase</th>
                    <th className="px-6 py-4 font-semibold">Units Purchased</th>
                    <th className="px-6 py-4 font-semibold">Purchase Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {transactions.length === 0 && !transactionsError ? (
                    <tr>
                      <td className="px-6 py-6 text-gray-500" colSpan={8}>
                        No transactions found.
                      </td>
                    </tr>
                  ) : null}
                  {transactionsError ? (
                    <tr>
                      <td className="px-6 py-6 text-red-600" colSpan={8}>
                        {transactionsError}
                      </td>
                    </tr>
                  ) : null}
                  {transactions.map((transaction) => (
                    <tr key={transaction.transaction_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{transaction.transaction_id}</td>
                      <td className="px-6 py-4 text-gray-600">{transaction.sip_id}</td>
                      <td className="px-6 py-4 text-gray-600">{transaction.investor_id}</td>
                      <td className="px-6 py-4 text-gray-600">{transaction.fund_id}</td>
                      <td className="px-6 py-4 text-gray-900">{transaction.invested_amount}</td>
                      <td className="px-6 py-4 text-gray-600">{transaction.nav_at_purchase}</td>
                      <td className="px-6 py-4 text-gray-600">{transaction.units_purchased}</td>
                      <td className="px-6 py-4 text-gray-600">{transaction.purchase_date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
