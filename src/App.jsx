import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import SurvivalCalculator from './components/SurvivalCalculator';
import MemberCardGenerator from './components/MemberCardGenerator';
import ExcuseSlipGenerator from './components/ExcuseSlipGenerator';
import RulesAndSurvival from './components/RulesAndSurvival';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedRank, setSelectedRank] = useState('');

  const handleApplyRank = (rankTitle) => {
    setSelectedRank(rankTitle);
    setActiveSection('id-card');
  };

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-slate-900 flex flex-col">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="max-w-4xl w-full mx-auto px-4 pt-6 pb-24 flex-1">
        {activeSection === 'home' && <HomePage onNavigate={setActiveSection} />}

        <div key={activeSection} className="animate-fade-up">
          {activeSection === 'calculator' && (
            <SurvivalCalculator onApplyToCard={handleApplyRank} />
          )}
          {activeSection === 'id-card' && (
            <MemberCardGenerator initialLevel={selectedRank} />
          )}
          {activeSection === 'slip' && (
            <ExcuseSlipGenerator />
          )}
        </div>

        <RulesAndSurvival showRulesSection={activeSection === 'rules'} />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-center pt-6 pb-24 md:pb-8 px-4 border-t border-slate-800">
        <p className="font-moul text-sm text-amber-400 mb-1">សមាគមមនុស្សអត់លុយ</p>
        <p className="text-xs max-w-xl mx-auto leading-relaxed">
          <strong className="text-slate-200">បញ្ជាក់៖</strong> គេហទំព័រនេះបង្កើតឡើងក្នុងគោលបំណងកម្សាន្តសប្បាយ (Parody / Just For Fun) តែប៉ុណ្ណោះ មិនមែនជាស្ថាប័នផ្លូវការឡើយ។
        </p>
        <p className="text-[11px] text-slate-500 mt-2">
          © {new Date().getFullYear()} សមាគមមនុស្សអត់លុយ · រក្សាសិទ្ធិគ្រប់យ៉ាង (លើកលែងតែសិទ្ធិខ្ចីលុយ)
        </p>
      </footer>
    </div>
  );
}