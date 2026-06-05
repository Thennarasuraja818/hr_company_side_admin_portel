import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { ChevronLeft, Download, CreditCard, CheckCircle, Loader2 } from 'lucide-react';

const BillingHistory = () => {
  const { toast } = useToast();
  const [history, setHistory] = useState([]);
  const [loadingInvoiceId, setLoadingInvoiceId] = useState(null);

  useEffect(() => {
    setHistory(mockDb.getBillingHistory());
  }, []);

  const handleDownloadInvoice = (id, date) => {
    setLoadingInvoiceId(id);
    toast.info(`Generating invoice PDF for transaction ${id}...`);

    setTimeout(() => {
      setLoadingInvoiceId(null);
      toast.success(`Invoice_${date.replace(/,?\s/g, '_')}.pdf downloaded successfully!`);
    }, 1200);
  };

  return (
    <div className="space-y-6 text-left animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/billing" className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
          <ChevronLeft className="w-5 h-5 text-slate-500" />
        </Link>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Billing History</h2>
          <p className="text-xs text-slate-500">Access invoices, transaction logs, and update payment information</p>
        </div>
      </div>

      {/* Payment Method Card */}
      <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-8 bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center text-slate-400">
            <CreditCard className="w-6 h-6 text-slate-650" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-700 block">Primary Card Payment</span>
            <span className="text-[11px] text-slate-450 mt-0.5 block">Visa ending in <span className="font-mono font-bold text-slate-700">4242</span> (Expires 12/28)</span>
          </div>
        </div>
        <button
          onClick={() => toast.info('Simulated Payment Method update form!')}
          className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-all"
        >
          Update Card
        </button>
      </div>

      {/* Invoices List */}
      <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h4 className="font-bold text-slate-800 text-sm">Past Transactions & Invoices</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200/60">
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Invoice ID</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Invoice Date</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Subscription Plan</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Amount Billed</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-center">Status</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {history.map(item => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-slate-700">{item.id}</td>
                  <td className="px-6 py-4 text-slate-500 text-xs">{item.date}</td>
                  <td className="px-6 py-4 text-slate-700 text-xs font-semibold">{item.planName}</td>
                  <td className="px-6 py-4 font-bold text-slate-700 font-mono text-xs">{item.amount}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold text-emerald-600 bg-emerald-50">
                      <CheckCircle className="w-3.5 h-3.5" />
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDownloadInvoice(item.id, item.date)}
                      disabled={loadingInvoiceId === item.id}
                      className="p-1.5 rounded-lg text-indigo-650 hover:text-indigo-800 hover:bg-indigo-50 border border-transparent hover:border-indigo-100 disabled:opacity-50 transition-all"
                    >
                      {loadingInvoiceId === item.id ? (
                        <Loader2 className="w-4.5 h-4.5 animate-spin" />
                      ) : (
                        <Download className="w-4.5 h-4.5" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BillingHistory;
