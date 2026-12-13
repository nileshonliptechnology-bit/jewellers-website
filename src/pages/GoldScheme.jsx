import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Calendar, 
  Sparkles, 
  Gift, 
  ShoppingBag, 
  ShieldCheck, 
  Calculator, 
  TrendingUp, 
  ArrowRight,
  ChevronDown
} from 'lucide-react';
import colors from '../utils/colors';

function GoldScheme() {
  const [tokens, setTokens] = useState(1);
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const calculatorValues = {
    monthly: tokens * 2000,
    totalContributions: tokens * 24000,
    tenure: '12 Installments (~11 Months & 5 Days)',
    completionVoucher: tokens * 1000,
    totalDrawExemption: tokens * 24000
  };

  const faqs = [
    {
      q: "What is the token group limit in the KYAT Gold Scheme?",
      a: "Each investment group is strictly limited to 200 tokens. You can enroll for a single token or secure multiple tokens in a group to increase your probability of winning the monthly draw."
    },
    {
      q: "How does the monthly exemption draw work?",
      a: "Every month, a highly transparent draw is conducted to select one winning token. If your token is selected, you are immediately exempted from making any future monthly installments. However, you will still enjoy the full maturity benefits of the gold scheme!"
    },
    {
      q: "What happens if my token never wins the lucky draw?",
      a: "If your token is not selected throughout the 12 installments, you continue contributing monthly. Upon completion, you receive 100% of your accumulated savings to purchase jewelry, plus an extra guaranteed ₹1,000 jewelry voucher per token (equal to 50% of your first month's installment) as a special completion reward."
    },
    {
      q: "Where can I redeem my jewelry vouchers and savings?",
      a: "You can redeem your accumulated value and jewelry vouchers for gold, diamond, or silver jewelry through the premium KYAT online e-commerce platform or directly at any exclusive TC Jewellers physical showroom."
    },
    {
      q: "Are there making charges or special terms for redemption?",
      a: "Redemption follows standard transparent gold pricing rules on the day of purchase. Making charges and taxes will apply as per the specific design selected. We recommend verifying the full T&C with our store representative upon enrollment."
    }
  ];

  return (
    <div className="antialiased text-zinc-800 bg-[#F6F1E8] font-sans min-h-screen pt-24 pb-16">
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-zinc-900 text-white min-h-[500px] flex items-center">
          <div className="absolute inset-0 z-0">
            <img 
              src="/kyat_gold_hero.webp" 
              alt="KYAT Gold Scheme Hero" 
              className="w-full h-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-900/90 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-2xl px-8 sm:px-12 py-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#5A4A3A] text-[#F6F1E8] mb-6">
                ✨ Exclusive Savings Plan
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-wide leading-tight mb-6">
                KYAT <span className="text-[#D4AF37]">Gold Scheme</span>
              </h1>
              <p className="text-zinc-300 text-lg leading-relaxed mb-8">
                Unveiling a revolutionary gold jewelry purchase plan designed to let you secure your future while indulging in the luxury of fine craftsmanship. Invest smartly, build monthly savings, and stand a chance to win installment exemptions!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#calculator" 
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold transition-all duration-300 bg-[#5A4A3A] hover:bg-[#43372B] text-white shadow-lg"
                >
                  Calculate Benefits <ArrowRight className="ml-2 w-4 h-4" />
                </a>
                <a 
                  href="/contact" 
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold border-2 border-white/20 hover:border-white hover:bg-white/10 transition-all duration-300 text-white"
                >
                  Inquire Now
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Concept Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-zinc-900 mb-4 font-medium">
            How the KYAT Gold Scheme Works
          </h2>
          <p className="text-zinc-600">
            A premium combination of group-based savings, gamified monthly rewards, and exclusive jewelry store benefits designed for the smart investor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[
            {
              icon: <Users className="w-8 h-8 text-[#5A4A3A]" />,
              step: "Step 01",
              title: "Join a Group",
              desc: "Enroll in an exclusive investment circle strictly limited to 200 tokens."
            },
            {
              icon: <Calendar className="w-8 h-8 text-[#5A4A3A]" />,
              step: "Step 02",
              title: "Monthly Payment",
              desc: "Contribute ₹2,000 per token each month across 12 scheduled installments."
            },
            {
              icon: <Sparkles className="w-8 h-8 text-[#5A4A3A]" />,
              step: "Step 03",
              title: "Lucky Draw",
              desc: "A transparent monthly contest selects one token for total future payment exemption."
            },
            {
              icon: <Gift className="w-8 h-8 text-[#5A4A3A]" />,
              step: "Step 04",
              title: "Completion Bonus",
              desc: "Non-winning tokens receive a guaranteed ₹1,000 extra jewelry voucher (50% of month 1)."
            },
            {
              icon: <ShoppingBag className="w-8 h-8 text-[#5A4A3A]" />,
              step: "Step 05",
              title: "Jewelry Redemption",
              desc: "Redeem your savings + vouchers for gold, diamond, or silver at KYAT / TC Jewellers."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-zinc-200/50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="p-3 bg-[#F6F1E8] rounded-xl inline-block mb-6">
                  {item.icon}
                </div>
                <span className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">
                  {item.step}
                </span>
                <h3 className="font-serif text-lg font-semibold text-zinc-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lucky Draw Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-gradient-to-br from-[#5A4A3A] to-[#43372B] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-1/4 translate-x-1/4">
            <Sparkles className="w-96 h-96" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#F6F1E8]/10 text-[#F6F1E8] mb-4">
                👑 The Grand Reward
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium mb-6">
                The Monthly Lucky Exemption Draw
              </h3>
              <p className="text-zinc-200 leading-relaxed mb-6">
                Every month, we host a completely transparent, public lucky draw. If your token ID is drawn, your remaining installments are fully waived! Best of all, you receive the full 12-month value benefits upon maturity as if you completed all payments yourself.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-300">
                <div className="flex items-start">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37] mr-3 shrink-0" />
                  <span>100% transparent and audited selection process.</span>
                </div>
                <div className="flex items-start">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37] mr-3 shrink-0" />
                  <span>Exempt tokens retain all maturity gold advantages.</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center">
              <h4 className="font-serif text-xl font-medium mb-2 text-[#D4AF37]">
                Best-Case Exemption Scenario
              </h4>
              <p className="text-sm text-zinc-300 mb-6">
                Enroll early and stand to maximize your investment returns if selected.
              </p>
              <div className="bg-black/20 rounded-xl p-4 mb-4">
                <span className="block text-xs uppercase tracking-wider text-zinc-400">Winning Month 1</span>
                <span className="block text-2xl font-serif font-bold text-white mt-1">Pay ₹2,000 only</span>
                <span className="block text-xs text-zinc-400 mt-1">Get exempted from remaining ₹22,000!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator Section */}
      <section id="calculator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white/40 backdrop-blur-md border border-zinc-200/50 rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-[#5A4A3A]/10 rounded-lg">
                <Calculator className="w-6 h-6 text-[#5A4A3A]" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-zinc-900">
                Plan Estimator
              </h3>
            </div>
            <p className="text-zinc-600 mb-8">
              Adjust the slider or number of tokens to immediately calculate your guaranteed savings and special completion vouchers.
            </p>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-zinc-700 mb-2">
                Number of Tokens: <span className="text-[#5A4A3A] font-bold text-lg">{tokens}</span>
              </label>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={tokens}
                onChange={(e) => setTokens(parseInt(e.target.value))}
                className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-[#5A4A3A] mb-4"
              />
              <div className="flex justify-between text-xs text-zinc-400 font-bold">
                <span>1 Token</span>
                <span>5 Tokens</span>
                <span>10 Tokens</span>
              </div>
            </div>

            <div className="bg-[#F6F1E8] rounded-xl p-4 border border-zinc-200/80">
              <div className="flex items-center justify-between text-sm text-zinc-600 mb-2">
                <span>Monthly Installment:</span>
                <span className="font-semibold text-zinc-800">₹{calculatorValues.monthly.toLocaleString()}/mo</span>
              </div>
              <div className="flex items-center justify-between text-sm text-zinc-600">
                <span>Tenure Duration:</span>
                <span className="font-semibold text-zinc-800">12 Months</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-md">
              <span className="text-xs uppercase tracking-wider font-bold text-zinc-400">Total Contribution</span>
              <span className="block text-3xl font-serif font-bold text-[#5A4A3A] mt-2">
                ₹{calculatorValues.totalContributions.toLocaleString()}/-
              </span>
              <p className="text-xs text-zinc-500 mt-2">
                Excluding any potential lucky draw savings or exemption wins.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-md">
              <span className="text-xs uppercase tracking-wider font-bold text-[#D4AF37]">Guaranteed Voucher Reward</span>
              <span className="block text-3xl font-serif font-bold text-zinc-900 mt-2">
                +₹{calculatorValues.completionVoucher.toLocaleString()}/-
              </span>
              <p className="text-xs text-zinc-500 mt-2">
                50% of the first installment, issued as an exclusive shopping voucher on completion.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-md sm:col-span-2">
              <div className="flex items-center space-x-3 mb-2">
                <TrendingUp className="w-5 h-5 text-[#5A4A3A]" />
                <span className="text-xs uppercase tracking-wider font-bold text-zinc-900">Exemption Opportunity</span>
              </div>
              <span className="block text-lg font-serif font-semibold text-zinc-800">
                Waive up to ₹{calculatorValues.totalDrawExemption.toLocaleString()}/- in payments
              </span>
              <p className="text-xs text-zinc-500 mt-1">
                Your selected token could be exempt starting from Month 1, while providing full rewards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verification & Compliance */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-white border border-zinc-200 shadow-lg rounded-3xl p-8 sm:p-12">
          <div className="flex items-center space-x-3 mb-6">
            <ShieldCheck className="w-8 h-8 text-[#5A4A3A]" />
            <h3 className="font-serif text-2xl font-semibold text-zinc-900">
              Important Terms & Safe Investing
            </h3>
          </div>
          <p className="text-zinc-600 mb-8">
            At KYAT and TC Jewellers, we believe in complete transparency. We urge every investor to verify our scheme guidelines and operations:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="p-1.5 bg-[#F6F1E8] rounded-full text-[#5A4A3A] mr-3 shrink-0">✔</div>
                <div>
                  <h4 className="font-semibold text-zinc-800">Draw Transparency</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Every monthly lucky selection is audited and conducted publicly with participants.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-1.5 bg-[#F6F1E8] rounded-full text-[#5A4A3A] mr-3 shrink-0">✔</div>
                <div>
                  <h4 className="font-semibold text-zinc-800">Redemption Rules</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Vouchers and savings can be utilized on any gold, diamond, or silver designs at current gold market rates.</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="p-1.5 bg-[#F6F1E8] rounded-full text-[#5A4A3A] mr-3 shrink-0">✔</div>
                <div>
                  <h4 className="font-semibold text-zinc-800">Regulatory Compliance</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Full corporate transparency with all registrations and customer terms documented clearly.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-1.5 bg-[#F6F1E8] rounded-full text-[#5A4A3A] mr-3 shrink-0">✔</div>
                <div>
                  <h4 className="font-semibold text-zinc-800">Refund Policy & Tenure</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Secure lock-in ensuring continuous systematic savings with structured maturity release.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="font-serif text-3xl font-medium text-zinc-900">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-[#F6F1E8]/30 transition-all duration-200"
              >
                <span className="font-semibold text-zinc-800 text-base font-serif">
                  {faq.q}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`}
                />
              </button>

              {activeFaq === index && (
                <div className="px-6 pb-5 pt-1 text-sm text-zinc-600 border-t border-zinc-100 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default GoldScheme;
