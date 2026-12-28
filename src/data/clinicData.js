export const clinicInfo = {
  doctor: {
    name: 'Dr. Harish P. Bedekar',
    credentials: 'MBBS, MD – Psychiatry',
    title: 'Psychiatrist & Sexologist',
    experienceYears: '30+',
    registrationNumber: 'Maharashtra Medical Council Reg. No. 71086',
    tagline: '30+ Years of Experience in Mental Health Care',
    summary:
      'A senior psychiatrist with over 30 years of experience, Dr. Bedekar is known for his empathetic, non-judgemental and holistic approach to mental and sexual health. He specialises in the diagnosis, treatment and long-term management of a wide range of emotional, behavioural and sexual health concerns.',
  },
  contact: {
    phone: '+91 90040 97064',
    email: 'info@drharishbedekar.com',
    hours: [
      {
        days: 'Tue & Fri',
        time: '11:00 AM – 1:00 PM',
        location: 'Holy Spirit Hospital',
      },
      {
        days: 'Other timings',
        time: 'By appointment',
        location: 'Pancure Clinic & AllCure SuperSpeciality Hospital',
      },
    ],
  },
  locations: [
    {
      id: 'pancure',
      name: 'Pancure Clinic',
      shortArea: 'Santacruz West',
      address: 'Shop No. 4, Desai Apartment, Dattatray Road, Santacruz West, Mumbai – 400054',
    },
    {
      id: 'holy-spirit',
      name: 'Holy Spirit Hospital',
      shortArea: 'Andheri East',
      address: 'Mahakali Caves Road, Andheri East, Mumbai – 400093',
    },
    {
      id: 'allcure',
      name: 'AllCure SuperSpeciality Hospital',
      shortArea: 'Jogeshwari East',
      address: 'Jogeshwari Station Road, above ICICI Bank ATM, Jogeshwari East, Mumbai – 400060',
    },
  ],
  recognitions: [
    {
      id: 'guinness',
      title: 'Guinness World Record',
      subtitle: 'Recognition for Sexual Health Awareness Lessons (2017)',
    },
    {
      id: 'samajbhushan',
      title: 'Samajbhushan Award',
      subtitle: 'by Mumbai Nagarik Samiti (2013)',
    },
    {
      id: 'asect',
      title: 'Member, ASECT',
      subtitle: '(Association for Sexual & Couple Therapy)',
    },
    {
      id: 'aimc',
      title: 'Member, All India Medical Council',
      subtitle: '(as listed in directories)',
    },
  ],
};

export const consultationRates = {
  currency: 'INR',
  currencySymbol: '₹',
  packages: [
    {
      id: 'psychiatric-evaluation',
      name: 'Psychiatric Evaluation (Initial)',
      fee: 2600,
      formattedFee: '₹2,600',
      duration: '45 mins',
      displayPrice: '₹2,600 / 45 mins',
    },
    {
      id: 'sexology-consultation',
      name: 'Sexology Consultation',
      fee: 2500,
      formattedFee: '₹2,500',
      duration: '45 mins',
      displayPrice: '₹2,500 / 45 mins',
    },
    {
      id: 'therapy-counselling',
      name: 'Therapy / Counselling Session',
      fee: 2000,
      formattedFee: '₹2,000',
      duration: '60 mins',
      displayPrice: '₹2,000 / 60 mins',
    },
    {
      id: 'couples-therapy',
      name: 'Couples & Relationship Therapy',
      fee: 3000,
      formattedFee: '₹3,000',
      duration: '60 mins',
      displayPrice: '₹3,000 / 60 mins',
    },
    {
      id: 'follow-up',
      name: 'Follow-up Consultation',
      fee: 1500,
      formattedFee: '₹1,500',
      duration: null,
      displayPrice: '₹1,500',
    },
  ],
  notes: [
    'Transparent Pricing',
    'Prior Appointment Recommended',
    'In-Clinic & Online Consultation Available',
  ],
};

function cleanText(value, maxLength = 250) {
  if (typeof value !== 'string') return '';
  return value.replace(/<[^>]*>?/gm, '').trim().slice(0, maxLength);
}

/**
 * Validates appointment request details on the client and returns a local
 * confirmation summary along with pre-filled WhatsApp and email fallback links.
 */
export function submitLocalAppointment(payload) {
  const fullName = cleanText(payload.fullName, 100);
  const phone = cleanText(payload.contactNumber || payload.phone, 24);
  const email = cleanText(payload.email, 120).toLowerCase();
  const location = cleanText(payload.location, 140);
  const preferredDate = cleanText(payload.preferredDate, 32);
  const preferredTime = cleanText(payload.preferredTime, 60);
  const serviceType = cleanText(payload.serviceType, 120);
  const notes = cleanText(payload.notes, 600);
  const age =
    payload.age !== undefined && payload.age !== '' && payload.age !== null
      ? Number(payload.age)
      : null;

  if (fullName.length < 2) {
    throw new Error('Full name must be at least 2 characters.');
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    throw new Error('Please provide a valid 10 to 15 digit contact number.');
  }

  if (age !== null && (!Number.isInteger(age) || age < 1 || age > 120)) {
    throw new Error('Please enter a valid age between 1 and 120.');
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Please provide a valid email address.');
  }

  if (!location) {
    throw new Error('Please select a preferred consultation location.');
  }

  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    throw new Error('Preferred date must be in YYYY-MM-DD format.');
  }

  const randomCode = Math.random().toString(36).slice(2, 8).toUpperCase();
  const confirmationId = `HB-${randomCode}`;

  const summaryLines = [
    `Reference ID: ${confirmationId}`,
    `Name: ${fullName}`,
    age ? `Age: ${age}` : null,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    serviceType ? `Service: ${serviceType}` : null,
    `Location: ${location}`,
    preferredDate ? `Preferred Date: ${preferredDate}` : null,
    preferredTime ? `Preferred Time: ${preferredTime}` : null,
    notes ? `Notes: ${notes}` : null,
  ].filter(Boolean);

  const summaryText = summaryLines.join('\n');

  return {
    success: true,
    confirmationId,
    message:
      'Your consultation request summary is ready. For immediate confirmation, you may also send it via WhatsApp or email.',
    summary: {
      fullName,
      phone,
      location,
      preferredDate: preferredDate || 'Flexible',
      preferredTime: preferredTime || 'To be confirmed',
      serviceType: serviceType || null,
    },
    whatsappUrl: `https://wa.me/919004097064?text=${encodeURIComponent(
      `Hello, I would like to request an appointment with Dr. Harish P. Bedekar.\n\n${summaryText}`
    )}`,
    mailtoUrl: `mailto:${clinicInfo.contact.email}?subject=${encodeURIComponent(
      `Appointment Request (${confirmationId}) — ${fullName}`
    )}&body=${encodeURIComponent(summaryText)}`,
  };
}
