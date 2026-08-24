'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import { Receipt, DollarSign, CreditCard, Printer, CheckCircle } from 'lucide-react';

export default function FeesPage() {
  const [feeData, setFeeData] = useState<any>(null);
  const [showReceipt, setShowReceipt] = useState<any>(null);
  const [payAmount, setPayAmount] = useState('1400');
  const [payMethod, setPayMethod] = useState('ONLINE');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    apiRequest('/fees').then((res) => {
      if (res.success && res.data) setFeeData(res.data);
    });
  }, []);

  const handleRecordPayment = async (studentFeeId: string) => {
    const res = await apiRequest('/fees/payments', {
      method: 'POST',
      body: JSON.stringify({
        studentFeeId,
        amount: Number(payAmount),
        method: payMethod,
        transactionId: `TXN-${Date.now()}`,
      }),
    });

    if (res.success && res.data) {
      setShowReceipt(res.data);
      setSavedMsg('Payment recorded and receipt generated!');
      setTimeout(() => setSavedMsg(''), 3000);
    }
  };

  const studentFees = feeData?.studentFees || [];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between no-print">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Receipt className="w-6 h-6 text-emerald-600" />
              Fees Management & Receipts
            </h1>
            <p className="text-xs text-slate-500 mt-1">Manage fee structures, collection receipts, and pending dues.</p>
          </div>

          <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md">
            + Add Fee Category
          </button>
        </div>

        {savedMsg && (
          <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-xl flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{savedMsg}</span>
          </div>
        )}

        {/* Student Fee Dues List */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 no-print">
          <h3 className="font-bold text-slate-900 text-sm">Student Fee Accounts</h3>
          <div className="space-y-3">
            {studentFees.map((sf: any) => (
              <div key={sf.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">
                      {sf.student?.user ? `${sf.student.user.firstName} ${sf.student.user.lastName}` : 'Clark Kent'}
                    </h4>
                    <span className={`px-2 py-0.5 font-bold text-[10px] rounded-md ${sf.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {sf.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Category: {sf.feeStructure?.feeCategory?.name || 'Tuition Fee - Q1'} • Net Amount: ${sf.netAmount} • Paid: ${sf.paidAmount}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="w-24 px-2.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-center"
                  />
                  <select
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value)}
                    className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold"
                  >
                    <option value="ONLINE">ONLINE</option>
                    <option value="CASH">CASH</option>
                    <option value="BANK_TRANSFER">BANK TRANSFER</option>
                    <option value="UPI">UPI</option>
                  </select>
                  <button
                    onClick={() => handleRecordPayment(sf.id)}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs"
                  >
                    Record Payment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Printable Official Payment Receipt Modal */}
        {showReceipt && (
          <div className="bg-white p-8 rounded-3xl border-2 border-slate-900 shadow-2xl space-y-6 max-w-xl mx-auto">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-4">
              <div>
                <h2 className="text-xl font-black text-slate-900">APEX INTERNATIONAL SCHOOL</h2>
                <p className="text-xs font-bold text-slate-600">OFFICIAL FEE PAYMENT RECEIPT</p>
              </div>
              <button
                onClick={() => window.print()}
                className="px-3 py-1.5 bg-slate-900 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 no-print"
              >
                <Printer className="w-3.5 h-3.5" /> Print Receipt
              </button>
            </div>

            <div className="space-y-2 text-xs font-semibold text-slate-800">
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500">Receipt No:</span>
                <span className="font-bold">{showReceipt.receiptNo || 'REC-2026-00891'}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500">Payment Date:</span>
                <span>{new Date().toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500">Payment Method:</span>
                <span>{payMethod}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500">Amount Paid:</span>
                <span className="font-extrabold text-emerald-700 text-base">${payAmount}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-500 text-center font-medium">
              Thank you for your payment. This receipt is computer generated and valid without signature.
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
