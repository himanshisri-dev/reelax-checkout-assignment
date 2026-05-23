import React, { useState } from 'react';
import './BillingForm.css';

const INDIAN_STATES = [
  'Andhra Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana',
  'Uttar Pradesh','Uttarakhand','West Bengal',
];

const CITY_MAP = {
  'Uttar Pradesh': ['Lucknow','Noida','Agra','Kanpur','Varanasi','Ghaziabad','Meerut'],
  'Maharashtra':   ['Mumbai','Pune','Nagpur','Nashik','Thane','Aurangabad'],
  'Karnataka':     ['Bengaluru','Mysuru','Hubli','Mangaluru'],
  'Delhi':         ['New Delhi','Dwarka','Rohini','Saket','Noida Extension'],
  'Gujarat':       ['Ahmedabad','Surat','Vadodara','Rajkot'],
  'Tamil Nadu':    ['Chennai','Coimbatore','Madurai','Salem'],
  'Telangana':     ['Hyderabad','Warangal','Nizamabad'],
  'Haryana':       ['Gurugram','Faridabad','Panipat','Ambala'],
  'Rajasthan':     ['Jaipur','Jodhpur','Udaipur','Kota'],
  'West Bengal':   ['Kolkata','Howrah','Siliguri','Durgapur'],
};

const INITIAL = {
  companyName: 'abhigyan',
  email: 'abhigyan.pandey@getreelax.com',
  gstNumber: '',
  panNumber: '',
  premise: '',
  street: '',
  state: '',
  city: '',
  country: 'India',
  pinCode: '',
};

const BillingForm = ({ onCancel, onSave }) => {
  const [form,   setForm]   = useState(INITIAL);
  const [errors, setErrors] = useState({});

  const update = (field, value) => {
    setForm(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'state' ? { city: '' } : {}),
    }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.companyName.trim()) e.companyName = 'Company name is required';
    if (!form.email.trim())       e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email address';
    if (!form.premise.trim())     e.premise = 'Premise / House no. is required';
    if (!form.street.trim())      e.street  = 'Street is required';
    if (!form.state)              e.state   = 'Please select a state';
    if (!form.city)               e.city    = 'Please select a city';
    if (!form.pinCode.trim())     e.pinCode = 'Pin code is required';
    else if (!/^\d{6}$/.test(form.pinCode)) e.pinCode = 'Must be 6 digits';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => { if (validate()) onSave(form); };

  const cities = CITY_MAP[form.state] || [];

  const Field = ({ id, label, optional, children }) => (
    <div className="bf__group">
      <label className="bf__label" htmlFor={id}>
        {label}{optional && <span className="bf__optional"> (Optional)</span>}
      </label>
      {children}
      {errors[id] && <span className="bf__error">{errors[id]}</span>}
    </div>
  );

  return (
    <section className="bf">
      <h1 className="bf__title">Review your details</h1>
      <h2 className="bf__subtitle">Billing Information</h2>

      {/* Row 1 */}
      <div className="bf__row">
        <Field id="companyName" label="Company Name">
          <input id="companyName" className={`bf__input${errors.companyName ? ' bf__input--error' : ''}`}
            type="text" placeholder="Company Name"
            value={form.companyName} onChange={e => update('companyName', e.target.value)} />
        </Field>
        <Field id="email" label="Email">
          <input id="email" className={`bf__input${errors.email ? ' bf__input--error' : ''}`}
            type="email" placeholder="Email"
            value={form.email} onChange={e => update('email', e.target.value)} />
        </Field>
      </div>

      {/* Row 2 */}
      <div className="bf__row">
        <Field id="gstNumber" label="GST Number" optional>
          <input id="gstNumber" className="bf__input"
            type="text" placeholder="GST Number"
            value={form.gstNumber} onChange={e => update('gstNumber', e.target.value)} />
        </Field>
        <Field id="panNumber" label="PAN Number" optional>
          <input id="panNumber" className="bf__input"
            type="text" placeholder="PAN Number"
            value={form.panNumber} onChange={e => update('panNumber', e.target.value)} />
        </Field>
      </div>

      {/* Row 3 */}
      <div className="bf__row">
        <Field id="premise" label="Premise/House no.">
          <input id="premise" className={`bf__input${errors.premise ? ' bf__input--error' : ''}`}
            type="text" placeholder="Premise/House no."
            value={form.premise} onChange={e => update('premise', e.target.value)} />
        </Field>
        <Field id="street" label="Street">
          <input id="street" className={`bf__input${errors.street ? ' bf__input--error' : ''}`}
            type="text" placeholder="Street"
            value={form.street} onChange={e => update('street', e.target.value)} />
        </Field>
      </div>

      {/* Row 4 */}
      <div className="bf__row">
        <Field id="state" label="State">
          <div className={`bf__select-wrap${errors.state ? ' bf__select-wrap--error' : ''}`}>
            <select id="state" className="bf__select"
              value={form.state} onChange={e => update('state', e.target.value)}>
              <option value="">Select state</option>
              {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <svg className="bf__chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
        </Field>
        <Field id="city" label="City">
          <div className={`bf__select-wrap${errors.city ? ' bf__select-wrap--error' : ''}${!form.state ? ' bf__select-wrap--disabled' : ''}`}>
            <select id="city" className="bf__select"
              value={form.city} onChange={e => update('city', e.target.value)} disabled={!form.state}>
              <option value="">Select city</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <svg className="bf__chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
        </Field>
      </div>

      {/* Row 5 */}
      <div className="bf__row">
        <Field id="country" label="Country">
          <input id="country" className="bf__input bf__input--readonly"
            type="text" value={form.country} readOnly />
        </Field>
        <Field id="pinCode" label="Pin Code">
          <input id="pinCode" className={`bf__input${errors.pinCode ? ' bf__input--error' : ''}`}
            type="text" placeholder="Pincode" maxLength={6}
            value={form.pinCode} onChange={e => update('pinCode', e.target.value)} />
        </Field>
      </div>

      {/* Actions */}
      <div className="bf__actions">
        <button className="bf__btn bf__btn--cancel" onClick={onCancel}>Cancel</button>
        <button className="bf__btn bf__btn--save"   onClick={handleSave}>Save Details</button>
      </div>
    </section>
  );
};

export default BillingForm;
