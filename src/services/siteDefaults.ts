import { EquipmentSetting, FAQSetting, StatSetting, TrustPillarSetting } from '../types';

export const DEFAULT_HERO_TITLES: string[] = [
  'Evidence-Based Home Visit Physiotherapy',
  'Specialized Neurological & Stroke Rehab',
  'Post-Surgical Joint & Knee Recovery',
  'Expert Spine & Sciatica Decompression',
];

export const DEFAULT_STATS: StatSetting[] = [
  { value: 500, suffix: '+', label: 'Patients Treated', sub: 'Successful Recoveries' },
  { value: 1000, suffix: '+', label: 'Sessions Completed', sub: 'Home visits completed' },
  { value: 4.9, suffix: '★', label: 'Google Rating', sub: 'Verified Patient Feedback' },
  { value: 2, suffix: '+', label: 'Years Experience', sub: 'Clinical Excellence' },
];

export const DEFAULT_TRUST_PILLARS: TrustPillarSetting[] = [
  {
    id: 'assessment',
    badge: 'CLINICAL ASSESSMENT',
    title: 'Certified Doctor Assessment',
    description: 'Start with a professional assessment to understand your condition, movement, strength, and recovery needs.',
  },
  {
    id: 'home-visit',
    badge: 'HOME VISIT',
    title: 'Sanitized Home Therapy',
    description: 'Receive professional physiotherapy in the comfort of your home with a clean and patient-focused approach.',
  },
  {
    id: 'evidence-based',
    badge: 'EVIDENCE-BASED',
    title: 'Evidence-Based Protocols',
    description: 'Treatment plans follow clinically informed rehabilitation techniques selected for your condition and goals.',
  },
  {
    id: 'functional-rehab',
    badge: 'PERSONALIZED CARE',
    title: 'Supervised Functional Rehab',
    description: 'Progressive rehabilitation helps improve movement, strength, mobility, and everyday function.',
  },
];

export const DEFAULT_EQUIPMENTS: EquipmentSetting[] = [
  {
    title: 'Clinical Portable Ultrasound',
    desc: 'High-frequency sound waves to reduce deep tissue inflammation, accelerate muscle healing, and alleviate joint pain.',
    badge: 'FDA Approved',
  },
  {
    title: 'TENS & Muscle Stimulator',
    desc: 'Dual-channel electrical nerve stimulation to block chronic pain signals and prevent muscle atrophy during stroke recovery.',
    badge: 'Hospital Grade',
  },
  {
    title: 'Spinal Decompression Belts',
    desc: 'Mechanical decompression belts to relieve nerve pinching caused by herniated discs or severe sciatica flare-ups.',
    badge: 'Certified Spine Care',
  },
  {
    title: 'Active Mobility & Resistance Kit',
    desc: 'Specialized therapy bands, balance boards, and posture trainers tailored for functional gait retraining at home.',
    badge: 'Hygiene Assured',
  },
];

export const DEFAULT_FAQS: FAQSetting[] = [
  {
    q: 'What is ZK Rehab Sphere?',
    a: "ZK Rehab Sphere is Chandigarh Tricity's premier platform for certified, evidence-based home visit physiotherapy. We bring high-grade hospital equipment and clinical specialists directly to your home.",
  },
  {
    q: 'What conditions do you treat at home?',
    a: "We specialize in Neurological Rehabilitation (Stroke hemiplegia, Parkinson's, Spinal Cord injury), Post-Surgical Joint recovery (Knee/Hip replacement, fracture stiffness), Spine care (Sciatica, Cervical spondylosis), and Sports/Orthopedic injuries.",
  },
  {
    q: 'Which areas in Tricity do you cover?',
    a: 'We actively serve Chandigarh (all sectors), Mohali (including SAS Nagar phases & local sectors), and Kharar. We ensure prompt therapist allocation to these localities.',
  },
  {
    q: 'Are your physiotherapists certified?',
    a: 'Yes, 100% of our therapists are university-certified BPT/MPT clinical specialists with clinical experience in orthopedics, neurology, and cardiopulmonary rehabilitation.',
  },
  {
    q: 'How do I book a home visit session?',
    a: 'You can book instantly using the online booking form on this website, calling our support line (+91 7340820883), or sending a direct WhatsApp message.',
  },
  {
    q: 'How long does a single session last?',
    a: "A typical treatment session lasts between 45 to 60 minutes, depending on the patient's fatigue tolerance, treatment plan, and condition complexity.",
  },
  {
    q: 'What equipment do you bring during a home visit?',
    a: 'Our therapists carry clinical-grade portable modalities including high-frequency Ultrasound therapy devices, TENS/EMS muscle stimulators, traction belts, and standard exercise kits.',
  },
  {
    q: 'Is home physiotherapy as effective as clinic visits?',
    a: 'Yes, often more effective. Treating patients in their natural environment reduces travel-induced pain, eliminates commute strain, and allows functional exercises adapted directly to home geometry.',
  },
  {
    q: 'What are the charges per session?',
    a: 'Pricing depends on the specific condition, required modalities, and location. Our sessions are highly affordable and completely transparent, starting around ₹500-₹800, with no hidden travel fees.',
  },
  {
    q: 'Do you offer packages or monthly subscriptions?',
    a: 'Yes. For chronic conditions like stroke or post-surgical joint replacement requiring daily sessions, we offer discounted 10-session or monthly packages.',
  },
  {
    q: 'How quickly can a therapist reach my home in an emergency?',
    a: 'For acute pain conditions or urgent requirements, our response team aims to deploy a certified therapist to your doorstep within 60 minutes.',
  },
  {
    q: 'Can I choose my preferred treatment time slot?',
    a: 'Yes, you can schedule visits based on your comfort, whether morning, afternoon, or evening. We confirm slots during appointment scheduling.',
  },
  {
    q: 'Do you provide dedicated stroke rehabilitation?',
    a: 'Yes. We design evidence-based neuro-rehabilitation protocols using Bobath, PNF, and task-oriented gait training to help stroke patients regain independence.',
  },
  {
    q: 'Can you help with post-surgery knee replacement recovery?',
    a: 'Absolutely. We initiate early-stage mobilization, joint range-of-motion exercises, swelling management, and gait training to ensure full recovery after TKR.',
  },
  {
    q: 'What safety and hygiene protocols do you follow?',
    a: 'Our therapists follow strict clinical hygiene: sanitizing all equipment before and after visits, wearing protective face masks, and utilizing disposable sanitization sheets.',
  },
  {
    q: 'Do you treat elderly patients with severe mobility restrictions?',
    a: 'Yes. Home visits are ideal for elderly patients who are bedridden or suffer from balance issues, preventing painful travel stresses.',
  },
  {
    q: "Is a doctor's prescription mandatory for physiotherapy?",
    a: 'While a prescription is helpful, our specialists conduct a thorough initial clinical assessment and can formulate a diagnostic recovery path without one.',
  },
  {
    q: 'Do you provide official invoices for medical insurance claims?',
    a: 'Yes, we provide digital invoices and session summary reports detailing therapist registrations to assist you in claiming reimbursement.',
  },
  {
    q: 'What should I prepare before the therapist arrives?',
    a: 'Please secure a clean, well-lit room or bed space where the patient can lie down. Ensure the patient is wearing comfortable, loose-fitting clothing.',
  },
  {
    q: 'Can I get the same therapist for every session?',
    a: 'Yes. To maintain progress continuity and trust, we assign a dedicated therapist to handle your entire treatment package from start to finish.',
  },
];
