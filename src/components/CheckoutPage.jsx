import React, { useState } from 'react';
import BillingForm from './BillingForm';
import OrderSummary from './OrderSummary';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const [toast, setToast] = useState(false);

  const handleSave = (data) => {
    console.log('Saved:', data);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <main className="cp">
      <div className="cp__inner">
        <a href="#plans" className="cp__back">
          ← Back to plans
        </a>
        <div className="cp__card">
          <BillingForm onCancel={() => window.history.back()} onSave={handleSave} />
          <OrderSummary />
        </div>
      </div>

      {toast && (
        <div className="cp__toast" role="alert">
          ✓ Billing details saved successfully!
        </div>
      )}
    </main>
  );
};

export default CheckoutPage;
