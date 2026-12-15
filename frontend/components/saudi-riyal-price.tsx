type Props = { value: number; ar?: boolean; className?: string; iconSize?: number };

export function SaudiRiyalPrice({ value, ar = false, className = "", iconSize = 18 }: Props) {
  const amount = new Intl.NumberFormat(ar ? "ar-SA" : "en-SA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);

  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${className}`} dir="ltr">
    <span>{amount}</span>
    <img src="/images/saudi-riyal.svg" alt={ar ? "ريال سعودي" : "Saudi Riyal"} width={iconSize} height={iconSize} onLoad={event => { const fallback = event.currentTarget.nextElementSibling; if (fallback instanceof HTMLElement) fallback.hidden = true; }} onError={event => { event.currentTarget.hidden = true; }} className="inline-block shrink-0 object-contain"/>
    <span hidden className="text-[.72em] font-semibold">ر.س</span>
  </span>;
}
