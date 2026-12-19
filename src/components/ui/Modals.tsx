"use client";

import { useState } from "react";
import { CheckCircle2, Minus, Plus, X } from "lucide-react";

import { useShowcaseStore } from "@/store/useShowcaseStore";

import { cn } from "@/lib/utils";
import { COLORWAY_MAP } from "@/lib/constants";
import { TRANSLATIONS } from "@/lib/translations";

const COMPARE_ROW_KEYS = [
  "driver",
  "freq",
  "anc",
  "battery",
  "charge",
  "codec",
  "price",
] as const;

export function Modals() {
  const locale = useShowcaseStore((state) => state.locale);
  const isPreOrderOpen = useShowcaseStore((state) => state.isPreOrderOpen);
  const isCompareOpen = useShowcaseStore((state) => state.isCompareOpen);
  const colorway = useShowcaseStore((state) => state.colorway);
  const finish = useShowcaseStore((state) => state.finish);
  const cushionStyle = useShowcaseStore((state) => state.cushionStyle);
  const setPreOrderOpen = useShowcaseStore((state) => state.setPreOrderOpen);
  const setCompareOpen = useShowcaseStore((state) => state.setCompareOpen);

  const [quantity, setQuantity] = useState(1);
  const [customerEmail, setCustomerEmail] = useState("");
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [emailError, setEmailError] = useState("");

  const tm = TRANSLATIONS[locale].modals;
  const tc = TRANSLATIONS[locale].customizer;
  const isThai = locale === "th";

  const colorOpt = COLORWAY_MAP[colorway];
  const colorName = tc.colors[colorway];
  const finishName = tc.finishes[finish];
  const cushionName = tc.cushions[cushionStyle];
  const totalAmount = tc.unitPrice * quantity;
  const totalFormatted = `${tc.currencySymbol}${totalAmount.toLocaleString("en-US")}`;

  const closePreOrder = () => {
    setPreOrderOpen(false);
    setOrderSubmitted(false);
    setEmailError("");
  };

  const handleOrderSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = customerEmail.trim();

    if (!trimmed || !trimmed.includes("@") || !trimmed.includes(".")) {
      setEmailError(tm.emailError);

      return;
    }

    setEmailError("");
    setOrderSubmitted(true);
  };

  return (
    <>
      {isPreOrderOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C0E]/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={tm.preOrderTitle}
          onClick={closePreOrder}
        >
          <div
            className="w-full max-w-md rounded-lg border border-white/12 bg-[#1A1C20] p-6 text-[#F1F5F9] shadow-2xl"
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <div
                  className={cn(
                    isThai &&
                      "text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                    !isThai &&
                      "font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]",
                  )}
                >
                  {tm.preOrderEyebrow}
                </div>
                <h2
                  className={cn(
                    isThai &&
                      "mt-1 text-[20px] font-light leading-relaxed tracking-normal text-[#F1F5F9]",
                    !isThai &&
                      "mt-1 text-[20px] font-light tracking-[0.01em] text-[#F1F5F9]",
                  )}
                >
                  {tm.preOrderTitle}
                </h2>
              </div>
              <button
                type="button"
                aria-label={tm.close}
                onClick={closePreOrder}
                className="rounded-sm p-1.5 text-[#94A3B8] transition-colors hover:bg-white/10 hover:text-[#F1F5F9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {orderSubmitted ? (
              <div className="mt-6 rounded-md border border-white/10 bg-[#151618] p-5 text-center">
                <CheckCircle2
                  className="mx-auto h-7 w-7 text-[#F1F5F9]"
                  strokeWidth={1.5}
                />
                <h3 className="mt-3 text-[15px] font-medium leading-relaxed text-[#F1F5F9]">
                  {tm.confirmedTitle}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#94A3B8]">
                  {tm.confirmedBody({
                    color: colorName,
                    finish: finishName,
                    cushion: cushionName,
                    qty: quantity,
                    email: customerEmail,
                  })}
                </p>
                <button
                  type="button"
                  onClick={closePreOrder}
                  className={cn(
                    "mt-5 w-full rounded-[3px] border border-white/30 bg-[#F1F5F9] py-2.5 text-[#151618]",
                    isThai &&
                      "text-[12.5px] font-medium leading-relaxed tracking-normal",
                    !isThai &&
                      "text-[11px] font-medium uppercase tracking-[0.12em]",
                  )}
                >
                  {tm.returnBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="mt-5" noValidate>
                <div className="rounded-md border border-white/10 bg-[#151618]/75 p-4">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#94A3B8]">{tm.colorway}</span>
                    <span className="flex items-center gap-1.5 font-medium text-[#F1F5F9]">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-white/25"
                        style={{ backgroundColor: colorOpt.swatch }}
                      />
                      {colorName}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[12px]">
                    <span className="text-[#94A3B8]">{tm.material}</span>
                    <span className="font-medium text-[#F1F5F9]">
                      {finishName}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[12px]">
                    <span className="text-[#94A3B8]">{tm.cushion}</span>
                    <span className="font-medium text-[#F1F5F9]">
                      {cushionName}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-[3px] border border-white/12 bg-[#151618] p-1">
                    <button
                      type="button"
                      aria-label={tm.decreaseQty}
                      onClick={() => {
                        setQuantity((q) => Math.max(1, q - 1));
                      }}
                      className="rounded-sm p-1 text-[#94A3B8] hover:bg-white/10 hover:text-[#F1F5F9]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center font-mono text-[12px] text-[#F1F5F9]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={tm.increaseQty}
                      onClick={() => {
                        setQuantity((q) => Math.min(5, q + 1));
                      }}
                      className="rounded-sm p-1 text-[#94A3B8] hover:bg-white/10 hover:text-[#F1F5F9]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="text-[24px] font-light tracking-[-0.02em] text-[#F1F5F9]">
                    {totalFormatted}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="preorder-email"
                    className={cn(
                      isThai &&
                        "block text-[11.5px] leading-relaxed tracking-normal text-[#94A3B8]",
                      !isThai &&
                        "block font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]",
                    )}
                  >
                    {tm.emailLabel}
                  </label>
                  <input
                    id="preorder-email"
                    type="email"
                    value={customerEmail}
                    onChange={(event) => {
                      setCustomerEmail(event.target.value);

                      if (emailError) {
                        setEmailError("");
                      }
                    }}
                    placeholder={tm.emailPlaceholder}
                    className={cn(
                      "mt-1.5 w-full px-3 py-2 text-[13px]",
                      "rounded-[3px] border border-white/15 bg-[#151618] text-[#F1F5F9]",
                      "placeholder:text-[#64748B] focus:border-white/45 focus:outline-none",
                    )}
                  />
                  {emailError ? (
                    <p className="mt-1 text-[11px] text-[#FCA5A5]">
                      {emailError}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className={cn(
                    "mt-5 w-full rounded-[3px] border py-3 transition-colors",
                    "text-[#F1F5F9] border-white/30 bg-white/[0.08] hover:bg-[#F1F5F9] hover:text-[#151618]",
                    isThai &&
                      "text-[12.5px] font-medium leading-relaxed tracking-normal",
                    !isThai &&
                      "text-[11px] font-medium uppercase tracking-[0.14em]",
                  )}
                >
                  {tm.reservePrefix} {totalFormatted}
                </button>
                <p className="mt-2.5 text-center text-[10.5px] leading-relaxed text-[#64748B]">
                  {tm.demoNote}
                </p>
              </form>
            )}
          </div>
        </div>
      ) : null}

      {isCompareOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C0E]/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={tm.compareTitle}
          onClick={() => {
            setCompareOpen(false);
          }}
        >
          <div
            className={cn(
              "w-full max-w-2xl overflow-hidden rounded-lg border p-6",
              "border-white/12 bg-[#1A1C20] text-[#F1F5F9] shadow-2xl",
            )}
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <div
                  className={cn(
                    isThai &&
                      "text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                    !isThai &&
                      "font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]",
                  )}
                >
                  {tm.compareEyebrow}
                </div>
                <h2
                  className={cn(
                    isThai &&
                      "mt-1 text-[20px] font-light leading-relaxed tracking-normal text-[#F1F5F9]",
                    !isThai &&
                      "mt-1 text-[20px] font-light tracking-[0.01em] text-[#F1F5F9]",
                  )}
                >
                  {tm.compareTitle}
                </h2>
              </div>
              <button
                type="button"
                aria-label={tm.close}
                onClick={() => setCompareOpen(false)}
                className="rounded-sm p-1.5 text-[#94A3B8] transition-colors hover:bg-white/10 hover:text-[#F1F5F9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-left text-[12.5px]">
                <thead>
                  <tr className="border-b border-white/12">
                    <th
                      className={cn(
                        isThai &&
                          "py-2.5 pr-4 text-[11px] font-normal leading-relaxed tracking-normal text-[#94A3B8]",
                        !isThai &&
                          "py-2.5 pr-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[#94A3B8]",
                      )}
                    >
                      {tm.specColumn}
                    </th>
                    <th className="bg-white/[0.05] px-3 py-2.5 font-medium text-[#F1F5F9]">
                      AERO-9
                    </th>
                    <th className="px-3 py-2.5 font-normal text-[#94A3B8]">
                      Studio Air
                    </th>
                    <th className="pl-3 py-2.5 font-normal text-[#94A3B8]">
                      Acoustic One
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROW_KEYS.map((key) => {
                    const row = tm.compareRows[key];

                    return (
                      <tr
                        key={key}
                        className="border-b border-white/[0.06] last:border-b-0"
                      >
                        <td className="py-3 pr-4 leading-relaxed text-[#94A3B8]">
                          {row.label}
                        </td>
                        <td className="bg-white/[0.05] px-3 py-3 font-medium leading-relaxed text-[#F1F5F9]">
                          {row.aero9}
                        </td>
                        <td className="px-3 py-3 leading-relaxed text-[#94A3B8]">
                          {row.studioAir}
                        </td>
                        <td className="pl-3 py-3 leading-relaxed text-[#94A3B8]">
                          {row.acousticOne}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
