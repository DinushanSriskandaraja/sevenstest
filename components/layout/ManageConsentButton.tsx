"use client";

export function ManageConsentButton() {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(new CustomEvent("sevens:open-cookie-consent"))
      }
      className="rounded-md bg-[#161616] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#ed4716]"
    >
      Update Cookie Preferences
    </button>
  );
}
