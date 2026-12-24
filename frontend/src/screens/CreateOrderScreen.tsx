import React from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  Upload,
} from 'lucide-react';
import { ScreenHeader, primaryText, secondaryText, surfaceCard } from '../components/ui/Primitives';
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
    <div className="px-5 pt-4 pb-28 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => goTab('home')}
        rightSlot={
          <span className={`text-xs font-semibold ${secondaryText(darkMode)}`}>{t.step1of3}</span>
        }
      />

      <div className="space-y-1">
        <h1 className={`text-2xl font-bold tracking-tight ${primaryText(darkMode)}`}>
          {t.whatAreWeWorkingOn}
        </h1>
        <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>{t.createSubtitle}</p>
      </div>

      {/* Counterparty Selector */}
      <div className={`${surfaceCard(darkMode)} px-3.5 py-2.5 flex items-center justify-between gap-2`}>
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
              darkMode ? 'bg-[#5B5CE2]/20 text-[#A5A6F6]' : 'bg-[#EEF0FF] text-[#5B5CE2]'
            }`}
          >
            {draftOrder.counterpartyName.slice(0, 2).toUpperCase()}
          </div>
          <div className="truncate">
            <p className={`text-[10px] font-medium leading-none ${secondaryText(darkMode)}`}>
              {t.counterparty}
            </p>
            <p className={`text-sm font-bold truncate mt-1 ${primaryText(darkMode)}`}>
              {draftOrder.counterpartyName}
            </p>
          </div>
        </div>
        <select
          aria-label={t.counterparty}
          value={draftOrder.counterpartyId}
          onChange={(e) => {
            const cp = counterparties.find((c) => c.id === e.target.value);
            if (cp) {
              setDraftOrder((prev) => ({
                ...prev,
                counterpartyId: cp.id,
                counterpartyName: cp.name,
                paymentTerms: cp.defaultPaymentTerms || prev.paymentTerms,
              }));
            }
          }}
          className={`text-xs font-semibold px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5B5CE2] shrink-0 ${
            darkMode
              ? 'text-[#A5A6F6] bg-[#1C263B] border-[#2B3752]'
              : 'text-[#5B5CE2] bg-[#EEF0FF] border-[#DCE0FE]'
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

      {/* Upload Section */}
      <div className="space-y-2.5">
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
                ? 'bg-[#5B5CE2]/15 border-[#7576F0]'
                : 'bg-[#EEF0FF]/70 border-[#5B5CE2]'
              : darkMode
              ? 'bg-[#151D2E] hover:bg-[#1A2438] border-[#2A3650] hover:border-[#7576F0]'
              : 'bg-white hover:bg-[#EEF0FF]/35 border-[#D4D9E8] hover:border-[#5B5CE2]'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-[#5B5CE2] text-white flex items-center justify-center shadow-sm shadow-[#5B5CE2]/25">
            <Upload className="w-6 h-6" />
          </div>

          {draftOrder.sourcePreviewTitle ? (
            <div className="space-y-1.5 w-full">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                <CheckCircle2 className="w-3 h-3" />
                <span>{t.attached}</span>
              </div>
              <p className={`text-sm font-bold truncate px-2 ${primaryText(darkMode)}`}>
                {draftOrder.sourcePreviewTitle}
              </p>
              <div className="flex items-center justify-center gap-4 pt-0.5">
                <span
                  className={`text-xs font-semibold underline ${
                    darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'
                  }`}
                >
                  {t.replaceFile}
                </span>
                <span
                  role="button"
                  tabIndex={0}
                  onClick={clearAttachedFile}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      clearAttachedFile(e as unknown as React.MouseEvent);
                    }
                  }}
                  className={`text-xs font-semibold hover:text-rose-500 underline ${secondaryText(darkMode)}`}
                >
                  {t.remove}
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-1">
              <p className={`text-[15px] font-bold tracking-tight ${primaryText(darkMode)}`}>
                {t.uploadAnything}
              </p>
              <p className={`text-xs ${secondaryText(darkMode)}`}>{t.uploadHint}</p>
            </div>
          )}
        </button>

        {/* Source Picker Row */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: t.capture, icon: Camera, ref: captureInputRef },
            { label: t.gallery, icon: ImageIcon, ref: galleryInputRef },
            { label: t.file, icon: FileText, ref: fileInputRef },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.ref.current) {
                    item.ref.current.value = '';
                    item.ref.current.click();
                  }
                }}
                className={`py-3 px-2 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 whitespace-nowrap ${
                  darkMode
                    ? 'bg-[#151D2E] hover:bg-[#1C263B] border-[#232D42] text-[#F1F5F9]'
                    : 'bg-white hover:bg-[#F8F9FC] border-[#E6E9F2] text-[#172033]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'}`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clear Visual Divider */}
      <div className="flex items-center gap-3">
        <div className={`h-px flex-1 ${darkMode ? 'bg-[#232D42]' : 'bg-[#E6E9F2]'}`} />
        <label
          htmlFor="two-line-order-input"
          className={`text-[11px] font-semibold ${secondaryText(darkMode)}`}
        >
          {t.quickOrderNoteLabel}
        </label>
        <div className={`h-px flex-1 ${darkMode ? 'bg-[#232D42]' : 'bg-[#E6E9F2]'}`} />
      </div>

      {/* Quick Text Entry */}
      <div
        className={`rounded-2xl border focus-within:border-[#5B5CE2] focus-within:ring-2 focus-within:ring-[#5B5CE2]/15 px-3.5 py-3 flex items-start gap-2.5 transition ${
          darkMode
            ? 'bg-[#151D2E] border-[#232D42] text-[#F1F5F9]'
            : 'bg-white border-[#E6E9F2] text-[#172033]'
        }`}
      >
        <MessageSquare className={`w-4 h-4 shrink-0 mt-1 ${secondaryText(darkMode)}`} />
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
          className={`w-full bg-transparent text-sm leading-5 font-medium placeholder:text-slate-400/75 focus:outline-none resize-none ${primaryText(darkMode)}`}
        />
      </div>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={handleContinueToReview}
        className="w-full py-4 px-5 rounded-2xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white font-semibold text-[15px] shadow-sm shadow-[#5B5CE2]/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
      >
        <span>{t.continueBtn}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
