import React, { useState } from 'react';
import { api } from '../api/client.js';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { FormResult } from '../components/FormResult.jsx';

const VOLUNTEER_ROLES = [
  'Washing and grooming',
  'Physiotherapy for special-needs dogs',
  'Time with old and blind dogs',
  'Feeding drives',
  'Rescue and transport',
  'Events, photography or social media',
];

export function VolunteerPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    area: '',
    helpType: VOLUNTEER_ROLES[0],
    note: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitVolunteer(form);
      const summary = [
        'VOLUNTEER APPLICATION — GURU AADNYA CHARITABLE TRUST',
        `Name: ${form.name}`,
        `Telephone: ${form.phone}`,
        `Neighbourhood / Area: ${form.area}`,
        `Preferred Service: ${form.helpType}`,
        form.note ? `Additional Notes: ${form.note}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      setResult({ id: res.data?._id, summary });
      setForm({
        name: '',
        phone: '',
        area: '',
        helpType: VOLUNTEER_ROLES[0],
        note: '',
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
        eyebrow="Civic Participation"
        title="Volunteer Registry"
        lead="If you hold care for animals and can dedicate regular hours, your steady presence strengthens our wards and field rounds."
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Application"
            title="Apply to Serve"
            lead="Registrations are logged with our volunteer coordinator and matched to sanctuary or neighbourhood needs."
          />

          <div className="form-panel">
            <form className="heritage-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="vol-name">Full Name</label>
                <input
                  id="vol-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="vol-phone">Telephone Number</label>
                <input
                  id="vol-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="vol-area">Neighbourhood / Area</label>
                <input
                  id="vol-area"
                  type="text"
                  required
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="vol-help">Area of Service</label>
                <select
                  id="vol-help"
                  value={form.helpType}
                  onChange={(e) => setForm({ ...form, helpType: e.target.value })}
                >
                  {VOLUNTEER_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="vol-note">Availability &amp; Prior Experience</label>
                <textarea
                  id="vol-note"
                  rows={3}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
              </div>
              <div>
                <button className="btn" type="submit" disabled={submitting}>
                  {submitting ? 'Submitting Application…' : 'Submit Volunteer Application'}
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
