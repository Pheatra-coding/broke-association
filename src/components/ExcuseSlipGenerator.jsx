import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { FileText, Copy, Check, Download, Stamp } from 'lucide-react';

export default function ExcuseSlipGenerator() {
  const [sender, setSender] = useState('');
  const [recipient, setRecipient] = useState('');
  const [preset, setPreset] = useState('សុំលើកលែងចងដៃការ (Wedding Exemption)');
  const [customReason, setCustomReason] = useState('');
  const [paybackDate, setPaybackDate] = useState('ថ្ងៃបើកប្រាក់ខែ (Payday)');
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [letterNo] = useState(() => `DOC-${Math.floor(10000 + Math.random() * 90000)}`);

  const slipRef = useRef(null);

  const presets = [
    'សុំលើកលែងចងដៃការ (Wedding Exemption)',
    'សុំផឹកកាហ្វេជំពាក់សិន (Coffee on Credit)',
    'សុំមិនទាន់សងលុយ ៥ ដុល្លារ (Delay $5 Debt)',
    'សុំអង្គុយមើលគេញ៉ាំអី (Watch Friends Eat)',
  ];

  const finalPurpose = customReason.trim() || preset;
  const senderDisplay = sender.trim() || 'សមាជិកអត់លុយ';
  const recipientDisplay = recipient.trim() || 'មិត្តភក្តិ / ម្ចាស់កម្មវិធី';

  const handleCopy = () => {
    const text = `🏛 លិខិតបញ្ជាក់ផ្លូវការ (លេខ: ${letterNo})\nសមាគមមនុស្សអត់លុយ (ABP)\n\nសូមគោរពជូន៖ ${recipientDisplay}\nពីឈ្មោះ៖ ${senderDisplay}\nកម្មវត្ថុ៖ ${finalPurpose}\nកាលបរិច្ឆេទសងវិញ៖ ${paybackDate}\n\nបញ្ជាក់៖ សាមីខ្លួនពិតជាអត់លុយមែន (ABA នៅសល់ $0.12)។ សូមមេត្តាយោគយល់!`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    if (!slipRef.current) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(slipRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `${letterNo}-slip.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to download letter:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-4 mb-6">
        <h2 className="font-moul text-lg sm:text-xl text-slate-900">
          ម៉ាស៊ីនបង្កើតលិខិតសុំលើកលែង / សុំជំពាក់
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Official (Funny) Broke Exemption Letter · ចេញលិខិតផ្លូវការផ្ញើចូលគ្រុប Telegram
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Form Inputs */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                ឈ្មោះអ្នកស្នើសុំ (Your Name)
              </label>
              <input
                type="text"
                placeholder="ឧ. ដារ៉ា / Dara"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                ផ្ញើជូនអ្នកណា (Recipient)
              </label>
              <input
                type="text"
                placeholder="ឧ. មិត្តភក្តិ / កូនកំលោះ"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              គោលបំណង (Purpose)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {presets.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setPreset(item);
                    setCustomReason('');
                  }}
                  className={`text-left text-xs px-3 py-2 rounded-xl border transition cursor-pointer ${
                    preset === item && !customReason.trim()
                      ? 'bg-amber-100 border-amber-500 text-slate-900 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              ឬសរសេរខ្លួនឯង (Or write custom reason)
            </label>
            <input
              type="text"
              placeholder="សរសេរហេតុផលផ្ទាល់ខ្លួននៅទីនេះ..."
              value={customReason}
              onChange={(e) => setCustomReason(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              សន្យាដោះស្រាយនៅពេល (Expected Payback)
            </label>
            <select
              value={paybackDate}
              onChange={(e) => setPaybackDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="ថ្ងៃបើកប្រាក់ខែ (Next Payday)">ថ្ងៃបើកប្រាក់ខែ (Next Payday)</option>
              <option value="ពេលត្រូវឆ្នោត (When I Win the Lottery)">ពេលត្រូវឆ្នោត (When I Win the Lottery)</option>
              <option value="ជាតិក្រោយ (Next Lifetime)">ជាតិក្រោយ (Next Lifetime)</option>
              <option value="ពេលមានសង្សារអ្នកមាន (When I Find a Rich Partner)">ពេលមានសង្សារអ្នកមាន (When I Find a Rich Partner)</option>
            </select>
          </div>
        </div>
        {/* Right: Official Stamped Letter Preview */}
        <div className="flex flex-col items-center">
          <div
            ref={slipRef}
            className="w-full max-w-md bg-[#fffdf7] border-2 border-slate-800 rounded-xl p-5 shadow-md text-slate-900 relative"
          >
            {/* Letterhead */}
            <div className="text-center border-b-2 border-slate-800 pb-3 mb-4">
              <p className="font-moul text-sm text-slate-900">
                សមាគមមនុស្សអត់លុយ (មិនផ្លូវការ)
              </p>
              <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase mt-0.5">
                Association of Broke People · Official Excuse Slip
              </p>
              <p className="text-[11px] font-mono text-amber-700 font-bold mt-1">
                លេខលិខិត / Ref: {letterNo}
              </p>
            </div>

            {/* Body Text */}
            <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
              <p>
                <span className="font-bold">សូមគោរពជូន៖</span>{' '}
                <span className="underline decoration-dotted font-semibold">{recipientDisplay}</span>
              </p>
              <p>
                <span className="font-bold">ពីសមាជិកឈ្មោះ៖</span>{' '}
                <span className="underline decoration-dotted font-semibold">{senderDisplay}</span>
              </p>
              <p>
                <span className="font-bold">កម្មវត្ថុ៖</span>{' '}
                <span className="bg-amber-100 px-1.5 py-0.5 rounded font-bold text-slate-900">
                  {finalPurpose}
                </span>
              </p>
              <p className="text-slate-700 text-xs pt-1">
                សមាគមមនុស្សអត់លុយ សូមបញ្ជាក់ថា សាមីខ្លួនខាងលើពិតជាកំពុងជួបវិបត្តិហិរញ្ញវត្ថុធ្ងន់ធ្ងរ (សល់តែកាក់ក្នុងកាបូប) ពិតប្រាកដមែន។ សូមមេត្តាយោគយល់ និងអនុគ្រោះដល់៖{' '}
                <span className="font-bold text-slate-900">{paybackDate}</span>។
              </p>
            </div>

            {/* Stamp & Signature Row */}
            <div className="mt-6 pt-3 border-t border-slate-200 flex items-end justify-between">
              <div className="text-[10px] text-slate-400">
                <p>* លិខិតនេះគ្មានតម្លៃផ្លូវច្បាប់ទេ</p>
                <p>For parody & entertainment only</p>
              </div>

              <div className="text-center relative">
                <div className="rotate-[-10deg] border-2 border-red-600 text-red-600 px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase flex items-center gap-1 bg-red-50/70">
                  <Stamp className="w-3.5 h-3.5" />
                  <span>អនុម័ត · អត់លុយមែន</span>
                </div>
                <p className="text-[10px] font-bold text-slate-700 mt-1">ប្រធានសមាគម</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 w-full max-w-md grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="bg-slate-800 hover:bg-slate-900 text-white font-semibold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 text-xs sm:text-sm transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'បានចម្លង!' : 'ចម្លងអត្ថបទ (Copy)'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 text-xs sm:text-sm transition cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isDownloading ? 'កំពុងទាញ...' : 'ទាញយកជារូបភាព'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}