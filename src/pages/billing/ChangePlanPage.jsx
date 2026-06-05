import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { ChevronLeft, Check, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import Modal from '../../components/ui/Modal';

const ChangePlanPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [billing, setBilling] = useState(null);
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Calculation details
  const [prorationAmount, setProrationAmount] = useState(0);

  useEffect(() => {
    setBilling(mockDb.getBilling());
    setPlans(mockDb.getPlans());
  }, []);

  const handleSelectPlan = (plan) => {
    // If selecting current plan, do nothing
    const currentName = billing.planName.split(' ')[0]; // 'Premium' from 'Premium Employer'
    if (plan.name === currentName) {
      toast.info('You are already subscribed to this plan.');
      return;
    }

    // Calculate simulated proration mid-cycle (assuming 15 days remaining)
    const currentPlanObj = plans.find(p => p.name === currentName);
    const currentPriceNum = currentPlanObj ? parseInt(currentPlanObj.price.replace(/[^\d]/g, '')) : 0;
    const targetPriceNum = parseInt(plan.price.replace(/[^\d]/g, ''));

    if (targetPriceNum > currentPriceNum) {
      // Upgrade proration
      const diff = targetPriceNum - currentPriceNum;
      const prorated = Math.round((diff / 30) * 18); // assume 18 days left
      setProrationAmount(prorated);
    } else {
      // Downgrade
      setProrationAmount(0); // Appears on next cycle
    }

    setSelectedPlan(plan);
  };

  const handleConfirmUpgrade = () => {
    setIsProcessing(true);
    toast.info('Processing subscription change payment...');

    setTimeout(() => {
      mockDb.changePlan(selectedPlan.name);
      setIsProcessing(false);
      setSelectedPlan(null);
      toast.success(`Plan successfully changed to ${selectedPlan.name}!`);
      navigate('/billing');
    }, 2000);
  };

  if (!billing || plans.length === 0) return null;

  const currentPlanName = billing.planName.split(' ')[0];

  return (
    <div className="space-y-6 text-left animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/billing" className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
          <ChevronLeft className="w-5 h-5 text-slate-500" />
        </Link>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Change Subscription Plan</h2>
          <p className="text-xs text-slate-500">Upgrade or adjust your system limits for job postings, mobile accounts and AI interviews</p>
        </div>
      </div>

      {/* Grid of Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map(plan => {
          const isCurrent = plan.name === currentPlanName;

          return (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl border p-6 flex flex-col justify-between relative transition-all duration-300 hover:shadow-md ${
                isCurrent
                  ? 'border-indigo-600 ring-2 ring-indigo-500/10 shadow-sm'
                  : 'border-slate-250/70 hover:border-slate-350'
              }`}
            >
              {isCurrent && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white text-[10px] font-bold rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  Your Active Plan
                </span>
              )}

              <div className="space-y-4">
                <div className="text-center pt-2">
                  <span className="text-xs font-semibold text-slate-450 uppercase tracking-widest">{plan.name} Plan</span>
                  <div className="mt-2 flex items-baseline justify-center gap-0.5">
                    <span className="text-3xl font-black text-slate-800 font-mono">{plan.price}</span>
                    <span className="text-slate-400 text-xs">{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex gap-2 text-xs text-slate-600">
                      <Check className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isCurrent
                      ? 'bg-slate-100 text-slate-500 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white shadow-md shadow-indigo-600/10'
                  }`}
                >
                  {isCurrent ? 'Current Plan' : `Select ${plan.name}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Plan Upgrade / Payment Flow Modal */}
      <Modal
        isOpen={selectedPlan !== null}
        onClose={() => !isProcessing && setSelectedPlan(null)}
        title="Confirm Plan Subscription"
      >
        {selectedPlan && (
          <div className="space-y-5 text-slate-750">
            <p className="text-sm">
              You are switching your subscription from <span className="font-bold text-slate-800">{currentPlanName}</span> to the <span className="font-bold text-indigo-600">{selectedPlan.name} Plan</span>.
            </p>

            {/* Calculations Box */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="flex justify-between text-xs text-slate-600">
                <span>New monthly rate:</span>
                <span className="font-bold font-mono text-slate-800">{selectedPlan.price}/mo</span>
              </div>

              {prorationAmount > 0 ? (
                <>
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Upgrade adjustment (18 days remaining):</span>
                    <span className="font-bold font-mono text-slate-800">₹{prorationAmount}</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 flex justify-between text-xs font-bold text-slate-800">
                    <span>Due today:</span>
                    <span className="font-mono text-indigo-600">₹{prorationAmount}</span>
                  </div>
                </>
              ) : (
                <div className="border-t border-slate-200 pt-2 flex justify-between text-xs font-bold text-slate-850">
                  <span>Due today:</span>
                  <span className="font-mono text-indigo-650">₹0 (Adjusted next cycle)</span>
                </div>
              )}
            </div>

            {/* Confirm buttons */}
            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                disabled={isProcessing}
                className="px-4 py-2 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 disabled:opacity-40"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmUpgrade}
                disabled={isProcessing}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-1.5 disabled:opacity-70"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    Authorize & Switch
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ChangePlanPage;
