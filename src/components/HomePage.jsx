import React, { useState } from 'react';
import {
  Wallet,
  Sparkles,
  ArrowRight,
  IdCard,
  FileText,
  ScrollText,
  Calculator,
  RefreshCw,
  Copy,
  Check,
  Flame,
} from 'lucide-react';

const QUOTES = [
  '«លុយមិនអាចទិញសុភមង្គលបានទេ ប៉ុន្តែបើអត់លុយ សូម្បីតែកាហ្វេទឹកដោះគោទឹកកកក៏ទិញមិនបានដែរ!»',
  '«ដើមខែញ៉ាំអាហារជប៉ុន កណ្តាលខែញ៉ាំបាយស្រូប ចុងខែដាំទឹកឆុងមី!»',
  '«អ្វីដែលគួរឱ្យខ្លាចជាងខ្មោចនៅពេលយប់ គឺសារ Telegram ផ្ញើធៀបការនៅថ្ងៃទី ២៥!»',
  '«ប្រាក់ខែប្រៀបដូចជាភ្លៀងធ្លាក់នៅភ្នំពេញ ធ្លាក់មកមួយភ្លែត ហើយក៏រាំងបាត់ទៅវិញ!»',
  '«កុំហៅខ្ញុំថាមនុស្សអត់លុយ សូមហៅខ្ញុំថា អ្នកកំពុងរង់ចាំប្រាក់ខែចូលកុង!»',
];

const POLL_OPTIONS = [
  { id: 'rich', label: '🤑 ទើបបើកប្រាក់ខែ (សេដ្ឋី ៣ ថ្ងៃ)', percent: 12 },
  { id: 'coffee', label: '🧋 នៅសល់លុយផឹកកាហ្វេ ១ កែវ', percent: 24 },
  { id: 'cents', label: '😭 ABA នៅសល់ក្រោម $1.00', percent: 46 },
  { id: 'debt', label: '🏃‍♂️ កំពុងរត់គេចពីធៀបការ និងម្ចាស់បំណុល', percent: 18 },
];

export default function HomePage({ onNavigate }) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [copiedQuote, setCopiedQuote] = useState(false);
  const [votedId, setVotedId] = useState(null);

  const features = [
    {
      id: 'calculator',
      title: 'គណនាថ្ងៃដាច់ខ្យល់',
      subtitle: 'Payday Survival Meter',
      desc: 'វាស់ស្ទង់ថាតើលុយសល់ក្នុង ABA អាចរស់បានប៉ុន្មានថ្ងៃទៀត។',
      icon: Calculator,
    },
    {
      id: 'id-card',
      title: 'ធ្វើកាតសមាជិក',
      subtitle: 'Official Broke ID Card',
      desc: 'បញ្ចូលរូបថត និងកម្រិតអត់លុយ រួចទាញយកកាតសមាជិកផ្លូវការ។',
      icon: IdCard,
    },
    {
      id: 'slip',
      title: 'លិខិតសុំលើកលែង',
      subtitle: 'Excuse & Exemption Slip',
      desc: 'ចេញលិខិតសុំលើកលែងចងដៃការ ឬសុំផឹកកាហ្វេជំពាក់សិន។',
      icon: FileText,
    },
    {
      id: 'rules',
      title: 'ច្បាប់សមាគម',
      subtitle: 'Association Rules',
      desc: 'អានវិន័យ និងច្បាប់សំខាន់ៗសម្រាប់សមាជិកសមាគម។',
      icon: ScrollText,
    },
  ];

  const handleNextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    setCopiedQuote(false);
  };

  const handleCopyQuote = () => {
    navigator.clipboard.writeText(`${QUOTES[quoteIdx]} — សមាគមមនុស្សអត់លុយ`);
    setCopiedQuote(true);
    setTimeout(() => setCopiedQuote(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 1. Welcome Hero Banner */}
      <div className="bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 text-white rounded-3xl p-7 sm:p-10 text-center shadow-lg border border-slate-800 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-2xl bg-linear-to-b from-amber-300 to-amber-500 text-slate-950 flex flex-col items-center justify-center shadow-md border-2 border-amber-200 mb-4 animate-float">
          <Wallet className="w-8 h-8 stroke-[2.2]" />
          <span className="text-[8px] font-black tracking-widest uppercase mt-0.5">EST. 2026</span>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[11px] font-semibold px-3 py-0.5 rounded-full mb-3">
          <Sparkles className="w-3 h-3 animate-pulse" />
          <span>ស្វាគមន៍មកកាន់គេហទំព័រផ្លូវការ (PARODY)</span>
        </div>

        <h2 className="font-moul text-2xl sm:text-4xl text-amber-400 leading-relaxed">
          សមាគមមនុស្សអត់លុយ
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-lg mx-auto leading-relaxed">
          កន្លែងប្រមូលផ្តុំយុវជនដែលមានទឹកចិត្តទូលាយ តែកាបូបលុយចង្អៀត · រួមគ្នាអត់លុយ តែសប្បាយចិត្ត!
        </p>

        {/* Primary CTA Buttons */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('id-card')}
            className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-5 py-3 rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-md transition active:scale-95 cursor-pointer"
          >
            <IdCard className="w-4 h-4" />
            <span>ចុះឈ្មោះធ្វើកាតសមាជិកឥឡូវនេះ</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="bg-white/10 hover:bg-white/15 text-white border border-white/10 font-semibold px-5 py-3 rounded-2xl text-xs sm:text-sm flex items-center gap-2 transition active:scale-95 cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-amber-400" />
            <span>តេស្តថ្ងៃដាច់ខ្យល់</span>
          </button>
        </div>
      </div>

      {/* 2. Interactive Daily Mood Poll + Quote of the Day */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Live Broke Mood Check-in */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-moul text-sm sm:text-base text-slate-900 flex items-center gap-2">
              <Flame className="w-4 h-4 text-red-500" />
              <span>ស្ថានភាពកាបូបថ្ងៃនេះ</span>
            </h3>
            <span className="text-[11px] font-semibold text-slate-400">ចុចដើម្បីបោះឆ្នោត</span>
          </div>

          <div className="space-y-2.5">
            {POLL_OPTIONS.map((opt) => {
              const isSelected = votedId === opt.id;
              const displayPercent = votedId
                ? isSelected
                  ? opt.percent + 1
                  : opt.percent
                : opt.percent;

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVotedId(opt.id)}
                  className={`w-full text-left p-3 rounded-2xl border transition relative overflow-hidden cursor-pointer ${
                    isSelected
                      ? 'border-amber-500 bg-amber-50/60 font-bold'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {votedId && (
                    <div
                      className="absolute inset-y-0 left-0 bg-amber-400/20 transition-all duration-500"
                      style={{ width: `${displayPercent}%` }}
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-slate-800">{opt.label}</span>
                    {votedId && (
                      <span className="font-mono font-bold text-amber-700">{displayPercent}%</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Daily Broke Quote Generator */}
        <div className="bg-amber-50/80 rounded-3xl p-5 sm:p-6 border border-amber-200/80 flex flex-col justify-between">
          <div>
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-amber-400/30 text-amber-900 px-2.5 py-0.5 rounded-full mb-3">
              💬 ទស្សនៈមនុស្សអត់លុយប្រចាំថ្ងៃ
            </span>
            <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed min-h-[4.5rem]">
              {QUOTES[quoteIdx]}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-amber-200/70 flex items-center gap-2">
            <button
              type="button"
              onClick={handleNextQuote}
              className="flex-1 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>ពាក្យថ្មីទៀត</span>
            </button>
            <button
              type="button"
              onClick={handleCopyQuote}
              className="bg-white hover:bg-amber-100 text-slate-800 border border-amber-300 font-semibold py-2.5 px-3.5 rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              {copiedQuote ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedQuote ? 'បានចម្លង' : 'ចម្លង'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Service Directory Cards */}
      <div>
        <h3 className="font-moul text-base text-slate-900 mb-3 px-1">
          សេវាកម្មរបស់សមាគម (Services)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="group bg-white hover:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 shadow-xs text-left transition-all duration-200 hover:shadow-md cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-amber-400/20 group-hover:bg-amber-400 text-amber-600 group-hover:text-slate-950 flex items-center justify-center mb-3 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-moul text-base text-slate-900 group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 group-hover:text-slate-300 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 group-hover:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-amber-400">
                  <span>ចូលប្រើប្រាស់</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}