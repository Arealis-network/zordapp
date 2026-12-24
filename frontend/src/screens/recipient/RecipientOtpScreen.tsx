import React from 'react';
import { AlertCircle, ShieldCheck } from 'lucide-react';
import { ZordLogo } from '../../components/common/ZordLogo';
import {
  primaryBtn,
  primaryText,
  secondaryBtn,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../../components/ui/Primitives';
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
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <div
        className={`pb-3 border-b border-dotted flex items-center justify-between ${
          darkMode ? 'border-[#333A52]' : 'border-[#B8BED9]'
        }`}
      >
        <ZordLogo size="sm" dark={darkMode} />
        <span className="text-[14px] font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
          #{activeOrder.code}
        </span>
      </div>

      <div className="space-y-1.5 pt-1">
        <p className={`text-xs font-bold uppercase tracking-wider ${secondaryText(darkMode)}`}>
          {t.sharedRecord}
        </p>
        <h1 className={`text-[26px] leading-[1.16] font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          {activeOrder.buyerName} {t.sharedOrderHeading}
        </h1>
        <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>{t.verifyNoSignup}</p>
      </div>

      {/* Why verification is needed */}
      <div
        className={`rounded-lg px-3.5 py-3 border text-xs leading-relaxed flex items-start gap-2.5 ${subtleSurface(
          darkMode
        )}`}
      >
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#282D86] dark:text-[#9BA1F7]" />
        <span className={primaryText(darkMode)}>{t.whyOtpDesc}</span>
      </div>

      <div className={`${surfaceCard(darkMode)} p-4 space-y-4`}>
        <form onSubmit={handleSendOtp} className="space-y-2.5">
          <label className={`block text-xs font-bold ${primaryText(darkMode)}`}>
            {t.mobileNumber}
          </label>
          <div className="flex gap-2">
            <input
              type="tel"
              value={recipientPhone}
              onChange={(e) => setRecipientPhone(e.target.value)}
              placeholder="+91 98201 44510"
              className={`flex-1 min-w-0 px-3 py-2.5 rounded-lg border text-sm font-bold focus:outline-none focus:border-[#282D86] ${
                darkMode
                  ? 'bg-[#1E2233] border-[#2E344D] text-white'
                  : 'bg-white border-[#D9DCE6] text-[#171A2B]'
              }`}
            />
            <button type="submit" className={`px-4 py-2.5 text-xs shrink-0 ${secondaryBtn(darkMode)}`}>
              {t.getOtp}
            </button>
          </div>
        </form>

        {otpSent && (
          <form
            onSubmit={handleVerifyOtp}
            className={`space-y-3 pt-3 border-t animate-fadeIn ${
              darkMode ? 'border-[#2A2F3F]' : 'border-[#D9DCE6]'
            }`}
          >
            <div className="flex items-center justify-between">
              <label className={`text-xs font-bold ${primaryText(darkMode)}`}>
                {t.enter6DigitOtp}
              </label>
              <button
                type="button"
                onClick={() => setOtpCode('123456')}
                className={`text-[11px] font-bold underline ${
                  darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
                }`}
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
              className={`w-full px-4 py-3 rounded-lg border text-center text-lg font-extrabold tracking-[0.35em] tabular-nums focus:outline-none focus:border-[#282D86] ${
                darkMode
                  ? 'bg-[#1E2233] border-[#2E344D] text-white'
                  : 'bg-white border-[#D9DCE6] text-[#171A2B]'
              }`}
            />
            <button type="submit" className={`w-full py-3.5 px-5 text-sm ${primaryBtn()}`}>
              {t.verifyAndOpen}
            </button>
          </form>
        )}

        {otpError && (
          <p className="text-xs font-bold text-[#A8281A] dark:text-[#E87C6E] flex items-center gap-1.5">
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
        className={`w-full py-2 text-xs font-bold underline underline-offset-2 ${
          darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
        }`}
      >
        Skip OTP & jump straight to shared order →
      </button>
    </div>
  );
};
