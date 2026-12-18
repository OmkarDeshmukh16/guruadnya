import React, { useState } from 'react';
import { api } from '../api/client.js';
import { useTrust } from '../context/TrustContext.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { FormResult } from '../components/FormResult.jsx';

export function ContactPage() {
  const { trust } = useTrust();
  const [form, setForm] = useState({
    name: '',
    contact: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitContact(form);
      const summary = [
        'FORMAL ENQUIRY — GURU AADNYA CHARITABLE TRUST',
        `From: ${form.name}`,
        `Contact: ${form.contact}`,
        `Message: ${form.message}`,
      ].join('\n');
      setResult({ id: res.data?._id, summary });
      setForm({ name: '', contact: '', message: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageBanner
        eyebrow="Trust Office"
        title="Contact &amp; Correspondence"
        lead="For CSR partnerships, shelter visits, press enquiries, and general correspondence."
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Particulars" title="Office &amp; Sanctuary Coordinates" />
          <div className="card" style={{ maxWidth: '640px' }}>
            <dl className="ledger-dl">
              <div className="ledger-dl-row">
                <dt>Sanctuary Address</dt>
                <dd>{trust?.contact?.address || 'Address pending publication'}</dd>
              </div>
              <div className="ledger-dl-row">
                <dt>Telephone / WhatsApp</dt>
                <dd>{trust?.contact?.phone || 'Number pending publication'}</dd>
              </div>
              <div className="ledger-dl-row">
                <dt>Electronic Mail</dt>
                <dd>{trust?.contact?.email || 'Email pending publication'}</dd>
              </div>
              <div className="ledger-dl-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                <dt>Location Map</dt>
                <dd>
                  {trust?.contact?.mapUrl ? (
                    <a href={trust.contact.mapUrl} target="_blank" rel="noopener noreferrer">
                      Open Location Map
                    </a>
                  ) : (
                    'Map link pending publication'
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader eyebrow="Write to Us" title="Send an Enquiry" />
          <div className="form-panel">
            <form className="heritage-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="con-name">Your Name</label>
                <input
                  id="con-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="con-contact">Telephone or Email</label>
                <input
                  id="con-contact"
                  type="text"
                  required
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="con-msg">Message</label>
                <textarea
                  id="con-msg"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <div>
                <button className="btn" type="submit" disabled={submitting}>
                  {submitting ? 'Sending Enquiry…' : 'Send Correspondence'}
                </button>
              </div>
            </form>
            <FormResult result={result} error={error} />
          </div>
        </div>
      </section>
    </div>
  );
}
