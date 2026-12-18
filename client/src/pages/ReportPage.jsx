import React, { useState } from 'react';
import { api } from '../api/client.js';
import { useTrust } from '../context/TrustContext.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { FormResult } from '../components/FormResult.jsx';

export function ReportPage() {
  const { trust } = useTrust();
  const [form, setForm] = useState({
    animal: 'Dog',
    problem: '',
    location: '',
    reporterName: '',
    reporterPhone: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitReport(form);
      const summary = [
        'URGENT ANIMAL RESCUE DISPATCH — GURU AADNYA CHARITABLE TRUST',
        `Animal: ${form.animal}`,
        `Condition / Incident: ${form.problem}`,
        `Exact Location & Landmark: ${form.location}`,
        `Reporter: ${form.reporterName}`,
        `Telephone: ${form.reporterPhone}`,
      ].join('\n');
      setResult({ id: res.data?._id, summary });
      setForm({
        animal: 'Dog',
        problem: '',
        location: '',
        reporterName: '',
        reporterPhone: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageBanner
        eyebrow="Field Dispatch"
        title="Report an Animal in Need"
        lead="Submit exact location particulars and clinical observations so our rescue desk can coordinate response."
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Incident Log"
            title="Rescue Dispatch Form"
            lead="Please remain near the animal if it is safe to do so until coordinates are confirmed."
          />

          <div className="form-panel">
            <form className="heritage-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="rep-animal">Animal</label>
                <select
                  id="rep-animal"
                  value={form.animal}
                  onChange={(e) => setForm({ ...form, animal: e.target.value })}
                >
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Cow">Cow</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="rep-problem">Nature of Injury or Distress</label>
                <textarea
                  id="rep-problem"
                  rows={3}
                  required
                  value={form.problem}
                  onChange={(e) => setForm({ ...form, problem: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="rep-location">Exact Location &amp; Nearest Landmark</label>
                <input
                  id="rep-location"
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="rep-name">Your Name</label>
                <input
                  id="rep-name"
                  type="text"
                  required
                  value={form.reporterName}
                  onChange={(e) => setForm({ ...form, reporterName: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="rep-phone">Your Telephone Number</label>
                <input
                  id="rep-phone"
                  type="tel"
                  required
                  value={form.reporterPhone}
                  onChange={(e) => setForm({ ...form, reporterPhone: e.target.value })}
                />
              </div>
              <div>
                <button className="btn" type="submit" disabled={submitting}>
                  {submitting ? 'Logging Dispatch…' : 'Log Rescue Report'}
                </button>
              </div>
            </form>
            <FormResult result={result} error={error} />
          </div>
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <div className="urgent-callout">
            <span className="eyebrow" style={{ color: '#6B2323' }}>
              Critical Care Protocol
            </span>
            <h3>If the Case Is Life-Threatening</h3>
            <p>
              Do not await a delayed reply. If it is safe to transport the animal, convey it
              immediately to the nearest veterinary clinic, or contact an adjacent municipal or
              charitable animal helpline. We operate a compact field team and may already be
              attending an active emergency.
            </p>
            <p style={{ marginBottom: 0, fontWeight: 600 }}>
              Rescue WhatsApp Desk: {trust?.contact?.phone || 'Number pending publication'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
