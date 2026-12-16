import React from 'react';
import { AlertCircle, ShieldCheck } from 'lucide-react';
import { ZordLogo } from '../../components/common/ZordLogo';
import { useZord } from '../../store/ZordContext';

export const RecipientOtpScreen: React.FC = () => {
  const {
    darkMode,
    t,
    goTab,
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
        <button
          onClick={() => goTab('home')}
          className="text-xs font-semibold text-slate-400 hover:text-slate-600"
        >
          {t.exitGuestView}
        </button>
      </div>

      <div className="space-y-2 pt-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
            darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" /> {t.sharedRecord} #{activeOrder.code}
        </span>
        <h1
          className={`text-[22px] leading-snug font-bold ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          {activeOrder.buyerName} {t.sharedOrderHeading}
        </h1>
        <p className="text-xs text-slate-500">{t.verifyNoSignup}</p>
      </div>

      <div
        className={`rounded-3xl p-5 border shadow-xs space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
        }`}
      >
        <form onSubmit={handleSendOtp} className="space-y-3">
          <label
            className={`block text-xs font-bold ${
              darkMode ? 'text-slate-200' : 'text-slate-800'
            }`}
          >
            {t.mobileNumber}
          </label>
          <div className="flex gap-2">
            <input
              type="tel"
              value={recipientPhone}
              onChange={(e) => setRecipientPhone(e.target.value)}
              placeholder="+91 98201 44510"
              className={`flex-1 px-3.5 py-3 rounded-2xl border text-sm font-semibold focus:outline-none focus:border-indigo-600 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            />
            <button
              type="submit"
              className={`px-4 py-3 rounded-2xl font-bold text-xs shrink-0 transition active:scale-95 ${
                darkMode
                  ? 'bg-indigo-950 text-indigo-300 hover:bg-indigo-900'
                  : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
              }`}
            >
              {t.getOtp}
            </button>
          </div>
        </form>

        {otpSent && (
          <form
            onSubmit={handleVerifyOtp}
            className={`space-y-3 pt-2 border-t animate-fadeIn ${
              darkMode ? 'border-slate-800' : 'border-slate-100'
            }`}
          >
            <div className="flex items-center justify-between">
              <label
                className={`text-xs font-bold ${
                  darkMode ? 'text-slate-200' : 'text-slate-800'
                }`}
              >
                {t.enter6DigitOtp}
              </label>
              <button
                type="button"
                onClick={() => setOtpCode('123456')}
                className="text-[11px] font-semibold text-indigo-500 underline"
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
              className={`w-full px-4 py-3 rounded-2xl border text-center text-lg font-extrabold tracking-[0.35em] focus:outline-none focus:border-indigo-600 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            />
            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition active:scale-[0.98]"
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
        className="w-full py-2.5 text-xs font-semibold text-indigo-500 hover:underline"
      >
        Skip OTP & jump straight to shared order →
      </button>
    </div>
  );
};
