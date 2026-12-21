import React, { useState } from 'react';
import { Calculator, Coffee, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';

export default function SurvivalCalculator({ onApplyToCard }) {
  const [balance, setBalance] = useState(15);
  const [dailySpend, setDailySpend] = useState(4.5);

  const daysLeft = dailySpend > 0 ? Math.floor(balance / dailySpend) : 99;

  const getStatus = () => {
    if (balance <= 1) {
      return {
        title: 'កម្រិតអាសន្ន (ABA នៅសល់ $0.12)',
        badge: 'ដាច់ខ្យល់ស្អែកនេះហើយ!',
        color: 'text-red-600 bg-red-50 border-red-200',
        advice: 'បិទ App GrabFood ភ្លាម ហើយបើកទូរកកមើលពងទា និងមីកញ្ចប់ជាបន្ទាន់។',
      };
    }
    if (daysLeft <= 3) {
      return {
        title: 'ធ្ងន់ធ្ងរ (ABA នៅសល់ $0.12)',
        badge: `រស់បានត្រឹម ${daysLeft} ថ្ងៃទៀតប៉ុណ្ណោះ`,
        color: 'text-orange-600 bg-orange-50 border-orange-200',
        advice: 'ប្តូរពីកាហ្វេប្រេន មកផឹកកាហ្វេទឹកដោះគោទឹកកកតាមផ្លូវ (៣,០០០៛) ជាបន្ទាន់!',
      };
    }
    if (daysLeft <= 10) {
      return {
        title: 'មធ្យម (សល់ $1.50)',
        badge: `អាចទប់ទល់បាន ${daysLeft} ថ្ងៃ`,
        color: 'text-amber-700 bg-amber-50 border-amber-200',
        advice: 'ប្រយ័ត្នធៀបការមិត្តភក្តិ ១ សន្លឹក អាចធ្វើឱ្យអ្នកដាច់ខ្យល់មុនកំណត់!',
      };
    }
    return {
      title: 'ស្រាល (សល់ $5)',
      badge: `សេដ្ឋីបណ្តោះអាសន្ន (${daysLeft} ថ្ងៃ)`,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      advice: 'សូមរក្សាជំហរនេះឱ្យបានយូរ កុំទាន់ចូលមើលអីវ៉ាន់អនឡាញឱ្យសោះ!',
    };
  };

  const status = getStatus();

  return (
    <section className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100/80 px-2.5 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Tool
          </span>
          <h2 className="font-moul text-lg sm:text-xl text-slate-900">
            ម៉ាស៊ីនគណនាថ្ងៃដាច់ខ្យល់
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Payday Survival Calculator · វាស់ស្ទង់ថាតើលុយក្នុង ABA អាចរស់បានប៉ុន្មានថ្ងៃទៀត?
          </p>
        </div>
        <div className="w-11 h-11 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
          <Calculator className="w-5 h-5" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        {/* Sliders */}
        <div className="space-y-5 bg-slate-50/80 p-4 sm:p-5 rounded-2xl border border-slate-200/60">
          <div>
            <div className="flex justify-between text-sm font-bold mb-2">
              <span className="text-slate-700">លុយសល់ក្នុងកាបូប / ABA ($)</span>
              <span className="text-slate-900 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
                ${balance.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="200"
              step="1"
              value={balance}
              onChange={(e) => setBalance(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>$0 (អស់រលីង)</span>
              <span>$100</span>
              <span>$200 (ទើបបើកប្រាក់ខែ)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm font-bold mb-2">
              <span className="text-slate-700 flex items-center gap-1.5">
                <Coffee className="w-4 h-4 text-amber-600" /> ចំណាយប្រចាំថ្ងៃ (កាហ្វេ + បាយ + ឡាន)
              </span>
              <span className="text-slate-900 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
                ${dailySpend.toFixed(2)}/ថ្ងៃ
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="25"
              step="0.5"
              value={dailySpend}
              onChange={(e) => setDailySpend(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>$1 (សន្សំសំចៃ)</span>
              <span>$10 (ធម្មតា)</span>
              <span>$25 (ចាយដូចសេដ្ឋី)</span>
            </div>
          </div>
        </div>
        {/* Live Diagnosis Result Card */}
        <div className={`rounded-2xl border-2 p-5 transition-all ${status.color}`}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-extrabold uppercase tracking-wider opacity-80">
              លទ្ធផលវិភាគស្ថានភាព
            </span>
            <AlertTriangle className="w-5 h-5" />
          </div>

          <p className="font-moul text-xl sm:text-2xl mb-1">{status.badge}</p>
          <p className="text-xs font-bold opacity-90 mb-3">ចំណាត់ថ្នាក់៖ {status.title}</p>

          <p className="text-xs sm:text-sm bg-white/80 text-slate-800 p-3 rounded-xl leading-relaxed border border-black/5">
            💡 <strong>ដំបូន្មានសមាគម៖</strong> {status.advice}
          </p>

          {onApplyToCard && (
            <button
              type="button"
              onClick={() => onApplyToCard(status.title)}
              className="mt-4 w-full bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>យកចំណាត់ថ្នាក់នេះទៅធ្វើកាតសមាជិក</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}