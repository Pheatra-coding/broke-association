import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { Copy, Check, Download, Shield } from 'lucide-react';

export default function ExcuseSlipGenerator() {
  const [sender, setSender] = useState('');
  const [recipient, setRecipient] = useState('');
  const [preset, setPreset] = useState('សុំលើកលែងចងដៃការ (Wedding Exemption)');
  const [customReason, setCustomReason] = useState('');
  const [paybackDate, setPaybackDate] = useState('ថ្ងៃបើកប្រាក់ខែ (Next Payday)');
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [letterNo] = useState(() => `${Math.floor(100 + Math.random() * 899)}/ស.ម.អ`);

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

  const todayKh = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const handleCopy = () => {
    const text = `🏛 សមាគមមនុស្សអត់លុយ (លេខ៖ ${letterNo})\nពាក្យស្នើសុំអនុគ្រោះផ្លូវការ (PARODY)\n\nសូមគោរពជូន៖ ${recipientDisplay}\nពីសមាជិកឈ្មោះ៖ ${senderDisplay}\nកម្មវត្ថុ៖ ${finalPurpose}\nកាលបរិច្ឆេទសងវិញ៖ ${paybackDate}\n\nបញ្ជាក់៖ សាមីខ្លួនពិតជាអត់លុយមែន (ABA នៅសល់ $0.12)។ សូមមេត្តាយោគយល់!`;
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
      link.download = `ABP-Letter-${letterNo.replace('/', '-')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to download letter:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-5 sm:p-7">
      <div className="border-b border-slate-100 pb-4 mb-6">
        <h2 className="font-moul text-lg sm:text-xl text-slate-900">
          ម៉ាស៊ីនបង្កើតលិខិតសុំលើកលែង / សុំជំពាក់
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Official (Parody) Administrative Letter · ចេញលិខិតរដ្ឋបាលផ្ញើចូលគ្រុប Telegram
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
              កម្មវត្ថុ (Purpose)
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
                  className={`text-left text-xs px-3 py-2.5 rounded-xl border transition cursor-pointer ${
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
        {/* Right: Formal Cambodian Administrative Letter Preview */}
        <div className="flex flex-col items-center">
          <div
            ref={slipRef}
            className="w-full max-w-md bg-[#fcfaf2] border-4 border-double border-slate-800 rounded-lg p-6 shadow-md text-slate-900 relative"
          >
            {/* Formal Institutional Letterhead */}
            <div className="text-center mb-4">
              <div className="w-9 h-9 mx-auto mb-1.5 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center border border-amber-500">
                <Shield className="w-4 h-4" />
              </div>
              <p className="font-moul text-sm text-slate-900">
                សមាគមមនុស្សអត់លុយ
              </p>
              <p className="font-moul text-[11px] text-slate-700 mt-0.5">
                រួមគ្នាអត់លុយ តែសប្បាយចិត្ត
              </p>
              <div className="flex items-center justify-center gap-1.5 mt-1.5">
                <span className="h-[1.5px] w-12 bg-slate-800" />
                <span className="text-[10px] text-amber-600">❖</span>
                <span className="h-[1.5px] w-12 bg-slate-800" />
              </div>
            </div>

            {/* Document Ref Number */}
            <div className="flex justify-between items-center text-[11px] text-slate-700 mb-3">
              <span className="font-semibold">លេខ៖ {letterNo}</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                PARODY DOCUMENT
              </span>
            </div>

            {/* Formal Title */}
            <h3 className="font-moul text-xs sm:text-sm text-center text-slate-900 underline underline-offset-4 mb-4">
              លិខិតបញ្ជាក់ និងស្នើសុំអនុគ្រោះ
            </h3>

            {/* Body Paragraphs */}
            <div className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-800">
              <p>
                <span className="font-bold">សូមគោរពជូន៖</span>{' '}
                <span className="font-bold text-slate-950">{recipientDisplay}</span>
              </p>

              <p className="pl-4">
                <span className="font-bold">កម្មវត្ថុ៖</span>{' '}
                <span className="font-bold text-slate-950 underline decoration-dotted">
                  {finalPurpose}
                </span>
              </p>

              <p className="indent-6 text-justify pt-1">
                សេចក្តីដូចមានចែងក្នុងកម្មវត្ថុខាងលើ សមាគមមនុស្សអត់លុយ សូមបញ្ជាក់ជូនថា សមាជិកឈ្មោះ{' '}
                <strong className="text-slate-950">{senderDisplay}</strong>{' '}
                ពិតជាកំពុងជួបវិបត្តិហិរញ្ញវត្ថុធ្ងន់ធ្ងរ (សមតុល្យ ABA នៅសល់ក្រោម $0.50) ពិតប្រាកដមែន។
              </p>

              <p className="indent-6 text-justify">
                អាស្រ័យហេតុនេះ សូម <strong className="text-slate-950">{recipientDisplay}</strong>{' '}
                មេត្តាយោគយល់ និងអនុគ្រោះរង់ចាំរហូតដល់{' '}
                <strong className="bg-amber-200/70 px-1.5 py-0.5 rounded text-slate-950">
                  {paybackDate}
                </strong>{' '}
                ដោយក្តីអនុគ្រោះ។
              </p>
            </div>

            {/* Date & Signature Block with Circular Crimson Seal */}
            <div className="mt-6 pt-2 flex items-end justify-between">
              <div className="text-[9px] text-slate-400 max-w-[140px] leading-tight">
                * ឯកសារនេះបង្កើតឡើងសម្រាប់កម្សាន្ត (Parody) ប៉ុណ្ណោះ គ្មានតម្លៃផ្លូវច្បាប់ឡើយ។
              </div>

              <div className="text-center relative pr-2">
                <p className="text-[10px] text-slate-700">
                  ធ្វើនៅភ្នំពេញ, ថ្ងៃទី {todayKh}
                </p>
                <p className="font-moul text-[10px] text-slate-900 mt-0.5">
                  ប្រធានសមាគម
                </p>

                {/* Circular Crimson Official Stamp */}
                <div className="w-20 h-20 mx-auto -mt-2 rounded-full border-2 border-red-600/85 flex flex-col items-center justify-center text-red-600/90 -rotate-12 select-none pointer-events-none bg-red-500/5">
                  <div className="w-16 h-16 rounded-full border border-red-600/70 flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[7px] font-extrabold leading-tight">សមាគមមនុស្សអត់លុយ</span>
                    <span className="text-[8px] font-black tracking-tighter my-0.5">★ អនុម័ត ★</span>
                    <span className="text-[6px] font-bold uppercase">PARODY SEAL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 w-full max-w-md grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 text-xs sm:text-sm transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'បានចម្លង!' : 'ចម្លងអត្ថបទ (Copy)'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 text-xs sm:text-sm transition cursor-pointer disabled:opacity-50"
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