import React, { useState, useRef, useEffect } from 'react';
import { toPng } from 'html-to-image';
import { Camera, Download, X, BadgeCheck, Shield } from 'lucide-react';

export default function MemberCardGenerator({ initialLevel }) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('ប្រុស (Male)');
  const [age, setAge] = useState('');
  const [reason, setReason] = useState('កាហ្វេប្រចាំថ្ងៃ (Daily Iced Coffee)');
  const [level, setLevel] = useState(initialLevel || 'ធ្ងន់ធ្ងរ (ABA នៅសល់ $0.12)');
  const [photo, setPhoto] = useState(null);
  const [memberId] = useState(() => `ABP-${Math.floor(1000 + Math.random() * 9000)}`);
  const [isDownloading, setIsDownloading] = useState(false);

  const cardRef = useRef(null);

  useEffect(() => {
    if (initialLevel) {
      setLevel(initialLevel);
    }
  }, [initialLevel]);

  const today = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `${memberId}-card.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to generate card image:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-5 sm:p-7">
      <div className="border-b border-slate-100 pb-4 mb-6">
        <h2 className="font-moul text-lg sm:text-xl text-slate-900">
          បង្កើតកាតសមាជិកសមាគម
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Digital Broke Member ID Card · បំពេញព័ត៌មានរួចទាញយកទុកអួតមិត្តភក្តិ
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Input Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              ឈ្មោះសមាជិក (Member Name)
            </label>
            <input
              type="text"
              placeholder="ឧ. សុខ សំណាង / Sok Samnang"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                ភេទ (Sex)
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="ប្រុស (Male)">ប្រុស (Male)</option>
                <option value="ស្រី (Female)">ស្រី (Female)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                អាយុ (Age)
              </label>
              <input
                type="number"
                placeholder="22"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              មូលហេតុអត់លុយ (Main Cause)
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="កាហ្វេប្រចាំថ្ងៃ (Daily Iced Coffee)">កាហ្វេប្រចាំថ្ងៃ (Daily Iced Coffee)</option>
              <option value="ធៀបការមិត្តភក្តិ (Wedding Invites)">ធៀបការមិត្តភក្តិ (Wedding Invites)</option>
              <option value="Online Shopping / Food Delivery">Online Shopping / Food Delivery</option>
              <option value="ប្រាក់ខែមិនទាន់បើក (Waiting for Payday)">ប្រាក់ខែមិនទាន់បើក (Waiting for Payday)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              កម្រិតអត់លុយ (Broke Level)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                'ស្រាល (សល់ $5)',
                'មធ្យម (សល់ $1.50)',
                'ធ្ងន់ធ្ងរ (ABA នៅសល់ $0.12)',
                'អាសន្ន (ជំពាក់គេជុំទិស)',
              ].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`text-left text-xs px-3 py-2 rounded-xl border transition cursor-pointer ${
                    level === lvl
                      ? 'bg-amber-100 border-amber-500 text-slate-900 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              រូបថតរបស់អ្នក (Your Photo)
            </label>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium cursor-pointer transition">
                <Camera className="w-4 h-4" />
                <span>ជ្រើសរើសរូបថត (Choose Photo)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {photo && (
                <button
                  type="button"
                  onClick={() => setPhoto(null)}
                  className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                  title="ដករូបចេញ"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">
              🔒 រូបថតនៅតែក្នុងទូរស័ព្ទ/កុំព្យូទ័ររបស់អ្នក មិនត្រូវបានផ្ញើទៅណាទេ។
            </p>
          </div>
        </div>

        {/* Right: Upgraded Institutional ID Card Preview & Download */}
        <div className="flex flex-col items-center">
          <div
            ref={cardRef}
            className="w-full max-w-sm rounded-2xl overflow-hidden shadow-xl border-2 border-amber-400/80 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 text-white relative"
          >
            {/* Gold Institutional Header with Custom SVG Crest */}
            <div className="bg-linear-to-r from-amber-400 via-amber-300 to-amber-400 text-slate-950 px-4 py-2.5 flex items-center justify-between border-b border-amber-500">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center border border-amber-500 shadow-xs">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-moul text-xs leading-tight">សមាគមមនុស្សអត់លុយ</p>
                  <p className="text-[8px] font-extrabold tracking-widest uppercase opacity-80">
                    Official Broke Citizen Card
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-extrabold bg-slate-950 text-amber-400 px-2 py-0.5 rounded-md border border-amber-500/40">
                {memberId}
              </span>
            </div>

            {/* Card Body */}
            <div className="p-4 flex gap-3.5 items-center relative">
              <div className="w-24 h-28 rounded-xl bg-slate-800 border-2 border-amber-400/70 overflow-hidden shrink-0 flex items-center justify-center shadow-inner">
                {photo ? (
                  <img src={photo} alt="Member" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center text-slate-400 p-2">
                    <Camera className="w-7 h-7 mx-auto mb-1 opacity-60" />
                    <span className="text-[10px] block">គ្មានរូបថត</span>
                  </div>
                )}
              </div>

              <div className="space-y-1.5 text-xs flex-1 min-w-0">
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-slate-400">ឈ្មោះ / Full Name</p>
                  <p className="font-bold text-sm text-amber-300 truncate">
                    {name.trim() || 'ឈ្មោះរបស់អ្នក'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-[9px] uppercase text-slate-400">ភេទ / Sex</p>
                    <p className="font-medium truncate">{gender}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase text-slate-400">អាយុ / Age</p>
                    <p className="font-medium">{age ? `${age} ឆ្នាំ` : '—'}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[9px] uppercase text-slate-400">មូលហេតុ / Cause</p>
                  <p className="font-medium text-slate-200 truncate">{reason}</p>
                </div>

                <div>
                  <p className="text-[9px] uppercase text-slate-400">កម្រិត / Broke Level</p>
                  <span className="inline-block bg-red-500/20 text-red-300 border border-red-400/40 px-2 py-0.5 rounded text-[10px] font-bold">
                    {level}
                  </span>
                </div>
              </div>

              {/* Official Red Stamp */}
              <div className="absolute bottom-2 right-3 -rotate-12 border-2 border-red-500/80 text-red-400/90 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 pointer-events-none">
                <BadgeCheck className="w-3 h-3" />
                <span>អត់លុយពិតប្រាកដ</span>
              </div>
            </div>

            {/* Card Footer with Fake QR Verification Grid */}
            <div className="bg-slate-950 px-4 py-2 text-[10px] text-slate-400 flex justify-between items-center border-t border-slate-800">
              <div>
                <span className="block text-[9px] text-slate-500">ចេញថ្ងៃ / Issued: {today}</span>
                <span className="text-[9px] text-amber-400/80">មិនមែនស្ថាប័នពិតប្រាកដទេ · PARODY</span>
              </div>
              <svg className="w-7 h-7 text-amber-400/80 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm11-2h2v2h-2v-2zm-2 2h2v2h-2v-2zm4 0h3v3h-3v-3zm-4 3h2v2h-2v-2zm3 1h2v1h-2v-1z" />
              </svg>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="mt-4 w-full max-w-sm bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold py-2.5 px-4 rounded-xl shadow flex items-center justify-center gap-2 text-sm transition cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloading ? 'កំពុងទាញយក...' : 'ទាញយកកាតសមាជិក (Download Card)'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}