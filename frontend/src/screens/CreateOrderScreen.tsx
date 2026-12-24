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
import {
  ScreenHeader,
  primaryBtn,
  primaryText,
  secondaryBtn,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../components/ui/Primitives';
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
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => goTab('home')}
        backLabel={t.back}
        rightSlot={
          <span className="text-[13px] font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
            {t.step1of3}
          </span>
        }
      />

      <div className="space-y-1">
        <h1 className={`text-[26px] leading-[1.16] font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          {t.whatAreWeWorkingOn}
        </h1>
        <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>{t.createSubtitle}</p>
      </div>

      {/* Counterparty Selector */}
      <div className={`${surfaceCard(darkMode)} px-3.5 py-2.5 flex items-center justify-between gap-2`}>
        <div className="min-w-0">
          <p className={`text-[11px] font-semibold leading-none ${secondaryText(darkMode)}`}>
            {t.counterparty}
          </p>
          <p className={`text-sm font-extrabold truncate mt-1 ${primaryText(darkMode)}`}>
            {draftOrder.counterpartyName}
          </p>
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
          className={`text-xs font-bold px-3 py-1.5 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#282D86] shrink-0 ${
            darkMode
              ? 'text-[#9BA1F7] bg-[#1E2233] border-[#2E344D]'
              : 'text-[#282D86] bg-[#ECEEFF] border-[#DCE0F9]'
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
          className={`w-full rounded-lg p-5 border text-center transition active:scale-[0.99] flex flex-col items-center justify-center gap-2.5 overflow-hidden ${
            genieAttachAnim ? 'animate-genieEmerge' : ''
          } ${
            draftOrder.sourcePreviewTitle
              ? subtleSurface(darkMode)
              : darkMode
              ? 'bg-[#161922] hover:bg-[#1D212D] border-dashed border-[#333A52]'
              : 'bg-[#ECEEFF]/45 hover:bg-[#ECEEFF]/80 border-dashed border-[#282D86]/50'
          }`}
        >
          <div className="w-10 h-10 rounded-lg bg-[#282D86] text-white flex items-center justify-center">
            <Upload className="w-5 h-5" />
          </div>

          {draftOrder.sourcePreviewTitle ? (
            <div className="space-y-1.5 w-full">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#1E6B45]/15 text-[#1E6B45] dark:text-emerald-300 text-[11px] font-bold">
                <CheckCircle2 className="w-3 h-3" />
                <span>{t.attached}</span>
              </div>
              <p className={`text-sm font-extrabold truncate px-2 ${primaryText(darkMode)}`}>
                {draftOrder.sourcePreviewTitle}
              </p>
              <div className="flex items-center justify-center gap-4 pt-0.5">
                <span
                  className={`text-xs font-bold underline ${
                    darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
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
                  className="text-xs font-bold text-[#A8281A] dark:text-[#E87C6E] underline"
                >
                  {t.remove}
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-1">
              <p className={`text-[15px] font-extrabold tracking-tight ${primaryText(darkMode)}`}>
                {t.uploadAnything}
              </p>
              <p className={`text-xs ${secondaryText(darkMode)}`}>{t.uploadHint}</p>
            </div>
          )}
        </button>

        {/* Source Picker Row */}
        <div className="grid grid-cols-3 gap-2">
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
                className={`py-2.5 px-2 text-xs flex items-center justify-center gap-1.5 whitespace-nowrap ${secondaryBtn(
                  darkMode
                )}`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clear Visual Divider */}
      <div className="flex items-center gap-3">
        <div className={`h-px flex-1 ${darkMode ? 'bg-[#2A2F3F]' : 'bg-[#D9DCE6]'}`} />
        <label
          htmlFor="two-line-order-input"
          className={`text-[11px] font-bold ${secondaryText(darkMode)}`}
        >
          {t.quickOrderNoteLabel}
        </label>
        <div className={`h-px flex-1 ${darkMode ? 'bg-[#2A2F3F]' : 'bg-[#D9DCE6]'}`} />
      </div>

      {/* Quick Text Entry */}
      <div
        className={`rounded-lg border focus-within:border-[#282D86] px-3.5 py-3 flex items-start gap-2.5 transition ${
          darkMode
            ? 'bg-[#161922] border-[#2A2F3F] text-[#F2F3F7]'
            : 'bg-white border-[#D9DCE6] text-[#171A2B]'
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
          className={`w-full bg-transparent text-sm leading-5 font-medium placeholder:text-slate-400/75 focus:outline-none resize-none ${primaryText(
            darkMode
          )}`}
        />
      </div>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={handleContinueToReview}
        className={`w-full py-3.5 px-5 text-[14px] flex items-center justify-center gap-2 ${primaryBtn()}`}
      >
        <span>{t.continueBtn}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
