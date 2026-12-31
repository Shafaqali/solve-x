export default function ProcessIcon({ step }) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {step === 0 && <><path d="M20 11a7 7 0 0 1-7 7H6l-4 3V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3Z" /><path d="M7 8h8M7 12h5" /></>}
    {step === 1 && <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m12 12 8-8" /></>}
    {step === 2 && <><rect x="5" y="4" width="14" height="17" rx="2" /><rect x="9" y="2" width="6" height="4" rx="1" /><path d="M9 11h6M9 15h6" /></>}
    {step === 3 && <><path d="m14 4 6-1-1 6-7 7-5-5 7-7Z" /><path d="m7 11-4 1 4 3m5 1-1 5-3-4M5 19l-2 2" /><circle cx="15.5" cy="7.5" r="1" /></>}
  </svg>;
}
