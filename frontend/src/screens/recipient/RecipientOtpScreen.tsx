import React from 'react';
import { AlertCircle, Lock, ShieldCheck } from 'lucide-react';
import { ZordLogo } from '../../components/common/ZordLogo';
import { primaryText, secondaryText, surfaceCard } from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';

export const RecipientOtpScreen: React.FC = () => {
  const {
    darkMode,
    t,
    activeOrder,
    recipientPhone,
    setRecipientPhone,
    handleSendOtp,
    otpSent,
    otpCode,
    setOtpCode,
    handleVerifyOtp,
    otpError,
    setOtpVerified,
    setScreen,
  } = useZord();

  return (
    <div className="px-5 pt-5 pb-10 space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <ZordLogo size="sm" dark={darkMode} />
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
            darkMode
              ? 'bg-[#151D2E] border-[#232D42] text-[#94A3B8]'
              : 'bg-white border-[#E6E9F2] text-[#718096]'
          }`}
        >
          <Lock className="w-3 h-3 text-[#5B5CE2]" />
          #{activeOrder.code}
        </span>
      </div>

      <div className="space-y-2 pt-1">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
            darkMode ? 'bg-[#5B5CE2]/20 text-[#A5A6F6]' : 'bg-[#EEF0FF] text-[#5B5CE2]'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" /> {t.sharedRecord}
        </span>
        <h1 className={`text-[22px] leading-snug font-bold tracking-tight ${primaryText(darkMode)}`}>
          {activeOrder.buyerName} {t.sharedOrderHeading}
        </h1>
        <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>{t.verifyNoSignup}</p>
      </div>

      {/* Why verification is needed */}
      <div
        className={`rounded-2xl px-3.5 py-3 border text-xs leading-relaxed flex items-start gap-2.5 ${
          darkMode
            ? 'bg-[#151D2E]/80 border-[#232D42] text-[#94A3B8]'
            : 'bg-[#EEF0FF]/55 border-[#DCE0FE] text-[#4B4CD4]'
        }`}
      >
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#5B5CE2]" />
        <span>{t.whyOtpDesc}</span>
      </div>

      <div className={`${surfaceCard(darkMode)} p-5 space-y-4`}>
        <form onSubmit={handleSendOtp} className="space-y-3">
          <label className={`block text-xs font-bold ${primaryText(darkMode)}`}>
            {t.mobileNumber}
          </label>
          <div className="flex gap-2">
            <input
              type="tel"
              value={recipientPhone}
              onChange={(e) => setRecipientPhone(e.target.value)}
              placeholder="+91 98201 44510"
              className={`flex-1 min-w-0 px-3.5 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:border-[#5B5CE2] ${
                darkMode
                  ? 'bg-[#1C263B] border-[#27334D] text-white'
                  : 'bg-[#F8F9FC] border-[#E6E9F2] text-[#172033]'
              }`}
            />
            <button
              type="submit"
              className={`px-4 py-3 rounded-xl font-bold text-xs shrink-0 transition active:scale-95 ${
                darkMode
                  ? 'bg-[#5B5CE2]/20 text-[#A5A6F6] hover:bg-[#5B5CE2]/30'
                  : 'bg-[#EEF0FF] text-[#5B5CE2] hover:bg-[#E0E3FF]'
              }`}
            >
              {t.getOtp}
            </button>
          </div>
        </form>

        {otpSent && (
          <form
            onSubmit={handleVerifyOtp}
            className={`space-y-3 pt-3 border-t animate-fadeIn ${
              darkMode ? 'border-[#232D42]' : 'border-[#EEF1F7]'
            }`}
          >
            <div className="flex items-center justify-between">
              <label className={`text-xs font-bold ${primaryText(darkMode)}`}>
                {t.enter6DigitOtp}
              </label>
              <button
                type="button"
                onClick={() => setOtpCode('123456')}
                className="text-[11px] font-semibold text-[#5B5CE2] underline"
              >
                {t.autoFillOtp}
              </button>
            </div>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              placeholder="123456"
              className={`w-full px-4 py-3 rounded-xl border text-center text-lg font-extrabold tracking-[0.35em] tabular-nums focus:outline-none focus:border-[#5B5CE2] ${
                darkMode
                  ? 'bg-[#1C263B] border-[#27334D] text-white'
                  : 'bg-[#F8F9FC] border-[#E6E9F2] text-[#172033]'
              }`}
            />
            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white font-semibold text-sm shadow-sm shadow-[#5B5CE2]/20 transition active:scale-[0.98]"
            >
              {t.verifyAndOpen}
            </button>
          </form>
        )}

        {otpError && (
          <p className="text-xs font-semibold text-rose-500 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 shrink-0" /> {otpError}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          setOtpVerified(true);
          setScreen('recipient_order');
        }}
        className={`w-full py-2.5 text-xs font-semibold hover:underline ${
          darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'
        }`}
      >
        Skip OTP & jump straight to shared order →
      </button>
    </div>
  );
};
