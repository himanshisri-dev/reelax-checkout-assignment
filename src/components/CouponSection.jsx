import React, { useState } from 'react';
import './CouponSection.css';

const COUPONS = [
  { code: 'WELCOME20', description: '20% off on your first month',  discount: 0.20 },
  { code: 'ANNUAL50',  description: '50% off on annual plans',       discount: 0.50 },
];

const CouponSection = ({ selectedCoupon, onSelectCoupon }) => {
  const [inputVal,    setInputVal]    = useState('');
  const [inputError,  setInputError]  = useState('');
  const [isOpen,      setIsOpen]      = useState(true);

  const handleApply = () => {
    const found = COUPONS.find(c => c.code === inputVal.trim().toUpperCase());
    if (found) {
      onSelectCoupon(found.code);
      setInputError('');
      setInputVal('');
    } else {
      setInputError('Invalid coupon code');
    }
  };

  const handleKeyDown = (e) => { if (e.key === 'Enter') handleApply(); };

  return (
    <div className="cs">
      {/* Header */}
      <button className="cs__header" onClick={() => setIsOpen(o => !o)} aria-expanded={isOpen}>
        <svg className="cs__tag-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
          <line x1="7" y1="7" x2="7.01" y2="7"/>
        </svg>
        <span className="cs__header-label">Apply Coupon</span>
        <svg
          className={`cs__chevron${isOpen ? ' cs__chevron--open' : ''}`}
          width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {isOpen && (
        <div className="cs__body">
          {/* Input row */}
          <div className="cs__input-row">
            <input
              className={`cs__input${inputError ? ' cs__input--error' : ''}`}
              type="text"
              placeholder="Enter coupon code"
              value={inputVal}
              onChange={e => { setInputVal(e.target.value); setInputError(''); }}
              onKeyDown={handleKeyDown}
            />
            <button className="cs__apply-btn" onClick={handleApply}>Apply</button>
          </div>
          {inputError && <p className="cs__input-error">{inputError}</p>}

          {/* Coupon list */}
          <div className="cs__list">
            {COUPONS.map((coupon) => {
              const isSelected = selectedCoupon === coupon.code;
              return (
                <label
                  key={coupon.code}
                  className={`cs__item${isSelected ? ' cs__item--selected' : ''}`}
                >
                  <div className="cs__item-info">
                    <span className="cs__item-code">{coupon.code}</span>
                    <span className="cs__item-desc">{coupon.description}</span>
                  </div>
                  <input
                    type="radio"
                    name="coupon"
                    className="cs__radio"
                    value={coupon.code}
                    checked={isSelected}
                    onChange={() => onSelectCoupon(coupon.code)}
                  />
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export { COUPONS };
export default CouponSection;
