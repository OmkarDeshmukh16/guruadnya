export const DEFAULT_TRUST_DATA = {
  slug: 'primary',
  name: 'Guru Aadnya Charitable Trust',
  tagline: 'Every street animal deserves a way home.',
  subtitle:
    'A registered charitable trust stewarding animal rescue, veterinary rehabilitation, sanctuary care, and civic compassion through DOG’G and HumBha.',
  initiatives: [
    {
      code: 'DOGG',
      name: "DOG'G",
      fullName: 'Door Open for Goodwork, GuruAadnya',
      summary:
        'An open door for animals in distress and for citizens who wish to aid them—encompassing emergency rescue, clinical treatment, daily feeding, and vetted rehoming.',
    },
    {
      code: 'HUMBHA',
      name: 'HumBha',
      fullName: 'Hum Bhartiya',
      summary:
        'A civic initiative uniting neighbourhoods around shared stewardship, humane coexistence, and dignified community responsibility.',
    },
  ],
  stats: [
    { key: 'operated', label: 'Animals Operated', value: '—' },
    { key: 'treated', label: 'Animals Treated', value: '—' },
    { key: 'meals', label: 'Meals Served', value: '—' },
    { key: 'founded', label: 'Year Established', value: '—' },
  ],
  mealTiers: [
    {
      id: 'dog-cat',
      title: 'One Dog or Cat · Single Day',
      amount: 'To be confirmed',
      description: 'Provides two freshly prepared, nourishing meals.',
    },
    {
      id: 'cow',
      title: 'One Cow · Single Day',
      amount: 'To be confirmed',
      description: 'Provides green fodder, dry roughage, and clean water.',
    },
    {
      id: 'shelter',
      title: 'Entire Sanctuary · Single Day',
      amount: 'To be confirmed',
      description: 'Sustains every resident animal across all wards for a full day.',
    },
  ],
  contact: {
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    mapUrl: '',
  },
  bank: {
    accountName: 'Guru Aadnya Charitable Trust',
    bankName: '',
    accountNumber: '',
    ifsc: '',
    upiId: '',
    upiPhone: '',
    paymentUrl: '',
    regNo: '12A & 80G registration particulars pending update',
  },
  socials: {
    instagram: '',
    linkedin: '',
    youtube: '',
    facebook: '',
    wishlistUrl: '',
    annualReportUrl: '',
  },
  founder: {
    name: 'Founder & Managing Trustee',
    note:
      'Established on a straightforward conviction: that civic dignity is measured by how we care for the most vulnerable lives on our streets. From our earliest street-side rescues to dedicated rehabilitation wards, every animal is met with patience, clinical rigour, and respect.',
  },
  milestones: [
    { period: 'Phase I', detail: 'Guru Aadnya Charitable Trust formally established.' },
    { period: 'Phase II', detail: "DOG'G (Door Open for Goodwork, GuruAadnya) commenced rescue and medical outreach." },
    { period: 'Phase III', detail: 'HumBha (Hum Bhartiya) launched to organise neighbourhood stewardship.' },
    { period: 'Phase IV', detail: 'Dedicated sanctuary, special-needs ward, and Gaushala expansion.' },
  ],
  team: [
    { role: 'Founder & President', name: 'Trustee Chair' },
    { role: 'Co-Founder', name: 'Managing Trustee' },
    { role: 'Chief Veterinarian', name: 'Veterinary Lead' },
    { role: 'Outreach Manager', name: 'Community Director' },
    { role: 'Veterinary Technician', name: 'Clinical Support' },
    { role: 'Senior Animal Caretaker', name: 'Sanctuary Warden' },
  ],
  dropOffPoints: [
    { area: 'Central Ward', contactPerson: 'Coordinating Volunteer', phone: 'To be updated' },
    { area: 'Western Suburbs', contactPerson: 'Coordinating Volunteer', phone: 'To be updated' },
    { area: 'Sanctuary Gate', contactPerson: 'Receiving Desk', phone: 'To be updated' },
  ],
};

export const DEFAULT_STORIES = [
  {
    slug: 'highway-trauma-recovery',
    category: 'Rescue & Trauma',
    plateNumber: 'PLATE I',
    title: 'Roadside Trauma & Orthopaedic Recovery',
    summary:
      'Rescued after a late-evening roadside collision, stabilised through emergency orthopaedic care, and rehabilitated over eight weeks until walking steadily again.',
    outcome: 'Recovered & Rehomed',
    featured: true,
  },
  {
    slug: 'mange-rehabilitation',
    category: 'Dermatology Ward',
    plateNumber: 'PLATE II',
    title: 'Long-Term Skin & Nutritional Rehabilitation',
    summary:
      'Admitted with severe mange and malnutrition into our isolated skin-care ward; treated with medicated baths, targeted nutrition, and patient daily care.',
    outcome: 'Full Coat Restoration',
    featured: true,
  },
  {
    slug: 'special-needs-sanctuary',
    category: 'Adoption & Sanctuary',
    plateNumber: 'PLATE III',
    title: 'Permanent Sanctuary & Home Placement',
    summary:
      'Following thorough home checks and family introductions, recovered residents transition into vetted households—while elderly and blind dogs remain cared for at our sanctuary.',
    outcome: 'Lifelong Stewardship',
    featured: true,
  },
];
