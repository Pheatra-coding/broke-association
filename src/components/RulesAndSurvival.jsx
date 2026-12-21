import React, { useState } from 'react';
import { ScrollText, Flame, X, Clock, Coins } from 'lucide-react';

export default function RulesAndSurvival({ showRulesSection }) {
  const [isKitchenOpen, setIsKitchenOpen] = useState(false);

  const rules = [
    {
      kh: 'សមាជិកត្រូវពិនិត្យសមតុល្យ ABA មុនពេលចុចកម្ម៉ង់ GrabFood ឬ TikTok Shop ជានិច្ច។',
      en: 'Always check your ABA balance before opening GrabFood or TikTok Shop.',
    },
    {
      kh: 'ពេលមិត្តភក្តិបបួលផឹកកាហ្វេប្រេន ពាក្យថា "អត់សូវឃ្លានទេ" មានន័យថា "អត់លុយទេ"។',
      en: '"I am not thirsty" when invited to a café always means "I have $0.12 left."',
    },
    {
      kh: 'ហាមបើកប្រអប់សំបុត្រ ឬឆាត Telegram ពេលឃើញរូបធៀបការនៅចុងខែ។',
      en: 'Never open Telegram messages containing wedding invitations after the 20th of the month.',
    },
    {
      kh: 'ប្រាក់ខែបើកថ្ងៃទី ១ ធ្វើសេដ្ឋីបាន ៣ ថ្ងៃ ដល់ថ្ងៃទី ៥ ក្លាយជាសមាជិកសមាគមវិញដោយស្វ័យប្រវត្តិ។',
      en: 'Rich on the 1st, broke again by the 5th—automatic membership renewal applies.',
    },
    {
      kh: 'ប្រធានសមាគមក៏កំពុងជំពាក់លុយកាហ្វេអ្នកលក់មុខផ្ទះដែរ ដូច្នេះសូមកុំសុំខ្ចីលុយប្រធាន។',
      en: 'Even the Association President owes money to the street coffee vendor. Do not ask for loans.',
    },
  ];

  const survivalMeals = [
    {
      name: 'មីកញ្ចប់ពងទា (Instant Noodles + Egg)',
      cost: '២,៥០០៛ (~$0.60)',
      time: '៥ នាទី',
      steps: ['ដាំទឹកឱ្យពុះ ដាក់មីចូល', 'គោះពងទា ១ គ្រាប់ចូលដើម្បីបង្កើនប្រូតេអ៊ីន', 'ញ៉ាំយឺតៗ ដើម្បីឱ្យឆ្អែតបានយូរ'],
    },
    {
      name: 'បាយស ពងទាចៀនទឹកត្រី (Rice + Fried Egg)',
      cost: '៣,០០០៛ (~$0.75)',
      time: '៧ នាទី',
      steps: ['ចៀនពងទាឱ្យស្រួយគែម', 'លាយទឹកត្រី ម្ទេស ក្រូចឆ្មារ បន្តិច', 'អាហារស្តង់ដារចុងខែរបស់សមាជិក'],
    },
    {
      name: 'ត្រីខកំប៉ុង ជាមួយបាយកក (Canned Sardines)',
      cost: '៣,៥០០៛ (~$0.85)',
      time: '៣ នាទី',
      steps: ['បើកកំប៉ុងត្រីខ ចាក់ចូលចាន', 'ច្របាច់ក្រូចឆ្មារ និងហាន់ខ្ទឹមក្រហមដាក់បន្ទែម', 'ឆ្ងាញ់ដូចម្ហូបភោជនីយដ្ឋានពេលអត់លុយ'],
    },
  ];
  return (
    <>
      {showRulesSection && (
        <section className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-5 sm:p-7 animate-fade-up">
          <div className="border-b border-slate-100 pb-4 mb-5 flex items-center gap-2.5">
            <ScrollText className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <h2 className="font-moul text-lg sm:text-xl text-slate-900">
                ច្បាប់សមាគម (Association Rules)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                ចូលជាធរមានចាប់ពីថ្ងៃសល់លុយក្រោម ៥ ដុល្លារតទៅ
              </p>
            </div>
          </div>

          <ol className="space-y-3">
            {rules.map((rule, idx) => (
              <li
                key={idx}
                className="flex gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100"
              >
                <span className="w-7 h-7 rounded-full bg-slate-900 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{rule.kh}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{rule.en}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Floating Red Emergency Button (Hidden when modal is open) */}
      {!isKitchenOpen && (
        <button
          type="button"
          onClick={() => setIsKitchenOpen(true)}
          className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-3 rounded-full shadow-lg flex items-center gap-2 text-xs sm:text-sm animate-bounce cursor-pointer"
        >
          <Flame className="w-4 h-4 fill-amber-300 text-amber-300" />
          <span>🚨 អាសន្ន · ផ្ទះបាយចុងខែ</span>
        </button>
      )}

      {/* Full-Screen Centered Emergency Survival Kitchen Modal */}
      {isKitchenOpen && (
        <div
          onClick={() => setIsKitchenOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-slate-200 animate-fade-up"
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-3 mb-4">
              <div>
                <h3 className="font-moul text-base sm:text-lg text-red-600">
                  🍲 ផ្ទះបាយសង្គ្រោះបន្ទាន់ចុងខែ
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  End-of-Month Survival Recipes · ឆ្ងាញ់ ហើយចំណាយក្រោម $1
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsKitchenOpen(false)}
                className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5">
              {survivalMeals.map((meal, i) => (
                <div key={i} className="border border-slate-200 rounded-2xl p-4 bg-amber-50/40">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="font-bold text-sm text-slate-900">{meal.name}</h4>
                    <div className="flex items-center gap-2 text-[11px] font-semibold">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Coins className="w-3 h-3" /> {meal.cost}
                      </span>
                      <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {meal.time}
                      </span>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                    {meal.steps.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
