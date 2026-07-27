import type { PromoState } from "../types";

type PromoCodeProps = {
  promo: PromoState;
  onChange: (code: string) => void;
  onApply: () => void;
  onRemove: () => void;
};

export const PromoCode = ({
  promo,
  onChange,
  onApply,
  onRemove,
}: PromoCodeProps) => (
  <div className="promo-block">
    <div className="promo-label">
      <span>Promo code</span>
      {promo.applied && <span className="promo-badge">20% off</span>}
    </div>
    <div className="promo-form">
      <input
        aria-label="Promo code"
        value={promo.code}
        placeholder="Enter code"
        disabled={promo.applied}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") onApply();
        }}
      />
      <button
        type="button"
        className={promo.applied ? "promo-remove" : ""}
        onClick={promo.applied ? onRemove : onApply}
      >
        {promo.applied ? "Remove" : "Apply"}
      </button>
    </div>
    {promo.message && (
      <p
        className={promo.applied ? "promo-message success" : "promo-message"}
        role="status"
      >
        {promo.message}
      </p>
    )}
  </div>
);
