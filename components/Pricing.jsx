'use client';

import { useState } from 'react';
import { APP_CONFIG } from '@/lib/config';
import {
  Check,
  ArrowRight,
  Crown,
  PhoneCall,
  Info
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import ContactSalesModal from './ContactSalesModal';

export default function Pricing() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState('MONTHLY'); // 'MONTHLY' | 'ANNUAL'

  const { basic, standard, premium, lifetime } = APP_CONFIG.plans;
  const isAnnual = billingCycle === 'ANNUAL';

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-slate-50/70 border-t border-slate-200/60 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Section Header */}
        <ScrollReveal animation="fade-up" duration={600}>
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/70 text-blue-700 text-xs font-semibold mb-3">
              <span>Transparent Pricing Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Choose the Right Plan for Your Business
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Affordable plans built for Indian small businesses, retailers, textile & garment shops, and wholesalers.
            </p>

            {/* Monthly / Annual Billing Toggle */}
            <div className="mt-8 inline-flex items-center p-1.5 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <button
                type="button"
                onClick={() => setBillingCycle('MONTHLY')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  !isAnnual
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('ANNUAL')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer flex items-center gap-2 ${
                  isAnnual
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Annual</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                  isAnnual ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  Save ~17%
                </span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* 4 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">

          {/* CARD 1: BASIC */}
          <ScrollReveal animation="fade-up" delay={50} duration={500} className="h-full">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                    {basic.badge}
                  </span>
                  <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                    {basic.statusBadge}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-950 tracking-tight">{basic.name}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{basic.description}</p>

                <div className="mt-4 mb-5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-slate-900">
                      {isAnnual ? basic.annualPrice : basic.monthlyPrice}
                    </span>
                    <span className="text-xs font-bold text-slate-600">
                      {isAnnual ? '/ year' : '/ month'}
                    </span>
                  </div>
                  <p className={`text-[11px] mt-1 font-semibold ${isAnnual ? 'text-emerald-700' : 'text-slate-500'}`}>
                    {isAnnual ? basic.annualSavings : `Or ${basic.annualPrice}/year billed annually`}
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  {basic.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <a
                  href={isAnnual ? basic.ctaAnnualHref : basic.ctaHref}
                  className="w-full py-3 px-4 rounded-xl text-xs font-black text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition flex items-center justify-center gap-2"
                >
                  <span>{basic.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* CARD 2: STANDARD (MOST POPULAR) */}
          <ScrollReveal animation="fade-up" delay={100} duration={500} className="h-full">
            <div className="bg-white rounded-3xl p-6 border-2 border-blue-600 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-bl-xl tracking-wider uppercase">
                {standard.popularBadge}
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                    {standard.badge}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-950 tracking-tight">{standard.name}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{standard.description}</p>

                <div className="mt-4 mb-5 p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-slate-900">
                      {isAnnual ? standard.annualPrice : standard.monthlyPrice}
                    </span>
                    <span className="text-xs font-bold text-blue-700">
                      {isAnnual ? '/ year' : '/ month'}
                    </span>
                  </div>
                  <p className={`text-[11px] mt-1 font-semibold ${isAnnual ? 'text-emerald-700' : 'text-slate-600'}`}>
                    {isAnnual ? standard.annualSavings : `Or ${standard.annualPrice}/year billed annually`}
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  {standard.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <a
                  href={isAnnual ? standard.ctaAnnualHref : standard.ctaHref}
                  className="w-full py-3 px-4 rounded-xl text-xs font-black text-white bg-blue-600 hover:bg-blue-700 transition shadow-md shadow-blue-600/20 flex items-center justify-center gap-2"
                >
                  <span>{standard.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* CARD 3: PREMIUM */}
          <ScrollReveal animation="fade-up" delay={150} duration={500} className="h-full">
            <div className="bg-white rounded-3xl p-6 border border-indigo-200/90 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {premium.badge}
                  </span>
                  <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700">
                    {premium.statusBadge}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-950 tracking-tight">{premium.name}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{premium.description}</p>

                <div className="mt-4 mb-5 p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-slate-900">
                      {isAnnual ? premium.annualPrice : premium.monthlyPrice}
                    </span>
                    <span className="text-xs font-bold text-indigo-700">
                      {isAnnual ? '/ year' : '/ month'}
                    </span>
                  </div>
                  <p className={`text-[11px] mt-1 font-semibold ${isAnnual ? 'text-emerald-700' : 'text-slate-600'}`}>
                    {isAnnual ? premium.annualSavings : `Or ${premium.annualPrice}/year billed annually`}
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  {premium.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <a
                  href={isAnnual ? premium.ctaAnnualHref : premium.ctaHref}
                  className="w-full py-3 px-4 rounded-xl text-xs font-black text-white bg-indigo-600 hover:bg-indigo-700 transition shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2"
                >
                  <span>{premium.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* CARD 4: LIFETIME (BEST VALUE — LIFETIME) */}
          <ScrollReveal animation="fade-up" delay={200} duration={500} className="h-full">
            <div className="bg-white rounded-3xl p-6 border border-slate-300 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-slate-900 text-white text-[10px] font-black px-3 py-1 rounded-bl-xl tracking-wider uppercase">
                {lifetime.ribbonBadge}
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-blue-700 font-extrabold text-[10px] uppercase tracking-wider mb-3">
                  <Crown className="w-4 h-4 text-blue-600" />
                  <span>{lifetime.badge}</span>
                </div>

                <h3 className="text-xl font-black text-slate-950 tracking-tight">{lifetime.name}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{lifetime.description}</p>

                <div className="mt-4 mb-5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-slate-900">{lifetime.price}</span>
                    <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wide">One-Time</span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 font-medium">
                    Lifetime software licence. Zero monthly software fees.
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  {lifetime.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-[10.5px] text-amber-900 leading-relaxed flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                  <span>{lifetime.termsText}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsContactModalOpen(true)}
                  className="w-full py-3 px-4 rounded-xl text-xs font-black text-white bg-slate-900 hover:bg-slate-800 transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{lifetime.ctaText}</span>
                </button>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>

      <ContactSalesModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </section>
  );
}
