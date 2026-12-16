import React from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronLeft,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  Upload,
} from 'lucide-react';
import { useZord } from '../store/ZordContext';

export const CreateOrderScreen: React.FC = () => {
  const {
    darkMode,
    t,
    goTab,
    draftOrder,
    setDraftOrder,
    counterparties,
    captureInputRef,
    galleryInputRef,
    fileInputRef,
    genieAttachAnim,
    setGenieAttachAnim,
    showToast,
    handleContinueToReview,
  } = useZord();

  const handleSourceSelection = (
    e: React.ChangeEvent<HTMLInputElement>,
    mode: 'photo' | 'whatsapp',
    fallbackTitle: string
  ) => {
    const file = e?.target?.files?.[0];
    const fileName = file?.name || fallbackTitle;
    setGenieAttachAnim(true);
    setTimeout(() => setGenieAttachAnim(false), 650);
    setDraftOrder((prev) => ({
      ...prev,
      sourceType: mode,
      sourcePreviewTitle: fileName,
      product: 'Cement bags',
      quantity: 100,
      rate: 350,
      deliveryDate: 'Friday',
    }));
    showToast(`Attached ${fileName}`, 'indigo');
  };

  const clearAttachedFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDraftOrder((prev) => ({
      ...prev,
      sourcePreviewTitle: '',
    }));
  };

  return (
    <div className="px-5 pt-4 pb-28 space-y-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <button
          onClick={() => goTab('home')}
          className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-95 transition ${
            darkMode
              ? 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-semibold text-slate-400">{t.step1of3}</span>
        <div className="w-10" />
      </div>

      <div className="space-y-1">
        <h1
          className={`text-2xl font-bold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          {t.whatAreWeWorkingOn}
        </h1>
        <p className="text-xs text-slate-500">{t.createSubtitle}</p>
      </div>

      <div
        className={`rounded-2xl px-3.5 py-2.5 border flex items-center justify-between gap-2 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
              darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-600'
            }`}
          >
            {draftOrder.counterpartyName.slice(0, 2).toUpperCase()}
          </div>
          <div className="truncate">
            <p className="text-[10px] font-medium text-slate-400 leading-none">
              {t.counterparty}
            </p>
            <p
              className={`text-sm font-bold truncate mt-0.5 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {draftOrder.counterpartyName}
            </p>
          </div>
        </div>
        <select
          value={draftOrder.counterpartyId}
          onChange={(e) => {
            const cp = counterparties.find((c) => c.id === e.target.value);
            if (cp) {
              setDraftOrder((prev) => ({
                ...prev,
                counterpartyId: cp.id,
                counterpartyName: cp.name,
              }));
            }
          }}
          className={`text-xs font-semibold px-2.5 py-1.5 rounded-xl border focus:outline-none shrink-0 ${
            darkMode
              ? 'text-indigo-300 bg-indigo-950 border-indigo-800'
              : 'text-indigo-600 bg-indigo-50 border-indigo-100'
          }`}
        >
          {counterparties.map((cp) => (
            <option key={cp.id} value={cp.id}>
              {cp.name}
            </option>
          ))}
        </select>
      </div>

      {/* Hidden Camera, Gallery, and File Inputs */}
      <input
        ref={captureInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleSourceSelection(e, 'photo', 'Captured_Order_Photo.jpg')}
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleSourceSelection(e, 'whatsapp', 'Gallery_Order_Snapshot.png')}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={(e) => handleSourceSelection(e, 'photo', 'Order_Document_ABC.pdf')}
      />

      {/* 1. Big Upload Button */}
      <button
        type="button"
        onClick={() => {
          if (!draftOrder.sourcePreviewTitle) {
            setGenieAttachAnim(true);
            setTimeout(() => setGenieAttachAnim(false), 650);
            setDraftOrder((prev) => ({
              ...prev,
              sourceType: 'photo',
              sourcePreviewTitle: 'PO_ABC_Traders_Cement.pdf',
            }));
            showToast('Sample PO attached — tap Continue to extract', 'indigo');
          } else if (fileInputRef.current) {
            fileInputRef.current.value = '';
            fileInputRef.current.click();
          }
        }}
        className={`w-full rounded-3xl p-5 border-2 border-dashed text-center transition active:scale-[0.99] flex flex-col items-center justify-center gap-2.5 overflow-hidden ${
          genieAttachAnim ? 'animate-genieEmerge' : ''
        } ${
          draftOrder.sourcePreviewTitle
            ? darkMode
              ? 'bg-indigo-950/50 border-indigo-500'
              : 'bg-indigo-50/70 border-indigo-600 shadow-xs'
            : darkMode
            ? 'bg-slate-900 hover:bg-slate-800/80 border-slate-700 hover:border-indigo-500'
            : 'bg-white hover:bg-indigo-50/35 border-indigo-200 hover:border-indigo-400 shadow-2xs'
        }`}
      >
        <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
          <Upload className="w-6 h-6" />
        </div>

        {draftOrder.sourcePreviewTitle ? (
          <div className="space-y-1 w-full">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
              <CheckCircle2 className="w-3 h-3" />
              <span>{t.attached}</span>
            </div>
            <p
              className={`text-sm font-bold truncate px-2 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {draftOrder.sourcePreviewTitle}
            </p>
            <div className="flex items-center justify-center gap-3 pt-0.5">
              <span
                className={`text-[11px] font-semibold underline ${
                  darkMode ? 'text-indigo-400' : 'text-indigo-600'
                }`}
              >
                {t.replaceFile}
              </span>
              <span
                onClick={clearAttachedFile}
                className="text-[11px] font-semibold text-slate-400 hover:text-rose-500 underline"
              >
                {t.remove}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            <p
              className={`text-[16px] font-extrabold tracking-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {t.uploadAnything}
            </p>
            <p className="text-xs text-slate-500">{t.uploadHint}</p>
          </div>
        )}
      </button>

      {/* 2. Single Line: Capture, Gallery, File */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => {
            if (captureInputRef.current) {
              captureInputRef.current.value = '';
              captureInputRef.current.click();
            }
          }}
          className={`py-3 px-2 rounded-2xl border font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition active:scale-95 whitespace-nowrap ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-200'
              : 'bg-white hover:bg-indigo-50/60 border-slate-200 hover:border-indigo-300 text-slate-800'
          }`}
        >
          <Camera
            className={`w-4 h-4 shrink-0 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
          />
          <span>{t.capture}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (galleryInputRef.current) {
              galleryInputRef.current.value = '';
              galleryInputRef.current.click();
            }
          }}
          className={`py-3 px-2 rounded-2xl border font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition active:scale-95 whitespace-nowrap ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-200'
              : 'bg-white hover:bg-indigo-50/60 border-slate-200 hover:border-indigo-300 text-slate-800'
          }`}
        >
          <ImageIcon
            className={`w-4 h-4 shrink-0 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
          />
          <span>{t.gallery}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (fileInputRef.current) {
              fileInputRef.current.value = '';
              fileInputRef.current.click();
            }
          }}
          className={`py-3 px-2 rounded-2xl border font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition active:scale-95 whitespace-nowrap ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-200'
              : 'bg-white hover:bg-indigo-50/60 border-slate-200 hover:border-indigo-300 text-slate-800'
          }`}
        >
          <FileText
            className={`w-4 h-4 shrink-0 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
          />
          <span>{t.file}</span>
        </button>
      </div>

      {/* 3. Next Line: 2-Line Order Text Input with Watermark Placeholder */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between px-0.5">
          <label
            htmlFor="two-line-order-input"
            className={`text-[11px] font-bold ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {t.quickOrderNoteLabel}
          </label>
        </div>
        <div
          className={`rounded-2xl border focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-600/15 px-3.5 py-2.5 flex items-start gap-2.5 transition ${
            darkMode
              ? 'bg-slate-900 border-slate-800 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <MessageSquare className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
          <textarea
            id="two-line-order-input"
            rows={2}
            value={draftOrder.rawText}
            onChange={(e) => {
              setDraftOrder((prev) => ({
                ...prev,
                sourceType: 'text',
                rawText: e.target.value,
              }));
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleContinueToReview();
              }
            }}
            placeholder={t.quickOrderPlaceholder}
            className={`w-full bg-transparent text-sm leading-5 font-medium placeholder:text-slate-400/75 focus:outline-none resize-none ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          />
        </div>
      </div>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={handleContinueToReview}
        className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
      >
        <span>{t.continueBtn}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
