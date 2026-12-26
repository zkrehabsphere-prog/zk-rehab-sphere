import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity, CheckCircle2, Star, Clock,
  Dumbbell, Compass, ChevronRight, Zap
} from 'lucide-react';
import { bodyConditions } from '../../services/seedData';
import { BodyPartCondition } from '../../types';
import { useSiteData } from '../../context/SiteDataContext';
import { useCursor } from '../../context/CursorContext';

// Import high-resolution condition images
import bodyNeckImg from '../../assets/treatments/body_neck.png';
import bodyShoulderImg from '../../assets/treatments/joint_pain_management.png';
import bodyBackImg from '../../assets/treatments/lower_back_pain.png';
import bodyKneeImg from '../../assets/treatments/post_surgery_rehab.png';
import fallbackImg from '../../assets/physio-treatment.png';

interface BodyNavigatorProps {
  onOpenBooking: (serviceName?: string) => void;
}

const regionVisuals: Record<string, {
  image: string;
  timeline: string;
  explanation: string;
  milestones: { week: string; goal: string }[];
}> = {
  neck: {
    image: bodyNeckImg,
    timeline: '2–4 Weeks (8–10 Sessions)',
    explanation: 'Cervical spondylosis and neck stiffness are treated using gentle joint decompression, myofascial release, and upper trapezius posture realignment.',
    milestones: [
      { week: 'Week 1', goal: 'Relieve pain & release muscle stiffness' },
      { week: 'Week 2', goal: 'Restore range of head rotation' },
      { week: 'Week 3-4', goal: 'Ergonomic training & posture correction' }
    ]
  },
  shoulder: {
    image: bodyShoulderImg,
    timeline: '4–8 Weeks (12–16 Sessions)',
    explanation: 'Adhesive capsulitis (Frozen Shoulder) and rotator cuff tendinitis require progressive joint capsular stretching, passive elevation, and active resistance training.',
    milestones: [
      { week: 'Week 1-2', goal: 'Pain mitigation & passive flex mobilization' },
      { week: 'Week 3-4', goal: 'Active assistive rotation exercises' },
      { week: 'Week 5-8', goal: 'Functional strength load recovery' }
    ]
  },
  elbow: {
    image: bodyShoulderImg,
    timeline: '3–5 Weeks (8–12 Sessions)',
    explanation: "Tennis elbow, golfer's elbow, and post-fracture forearm stiffness respond rapidly to IASTM soft-tissue release, eccentric tendon loading, and targeted ultrasound therapy.",
    milestones: [
      { week: 'Week 1', goal: 'Tendon inflammation relief & pain control' },
      { week: 'Week 2-3', goal: 'Eccentric forearm & grip strengthening' },
      { week: 'Week 4-5', goal: 'Full pain-free lifting & sports return' }
    ]
  },
  wrist: {
    image: bodyNeckImg,
    timeline: '2–4 Weeks (6–10 Sessions)',
    explanation: "Carpal tunnel syndrome, De Quervain's tendinopathy, and post-stroke hand spasticity are treated with median nerve gliding, myofascial release, and fine motor dexterity drills.",
    milestones: [
      { week: 'Week 1', goal: 'Nerve decompression & swelling reduction' },
      { week: 'Week 2', goal: 'Tendon gliding & pain-free thumb pinch' },
      { week: 'Week 3-4', goal: 'Wrist stability & daily hand endurance' }
    ]
  },
  back: {
    image: bodyBackImg,
    timeline: '3–6 Weeks (10–14 Sessions)',
    explanation: 'Sciatica and disc herniation (L4-L5) respond rapidly to McKenzie disc extension centralization, core stabilization, and sciatic nerve flossing.',
    milestones: [
      { week: 'Week 1', goal: 'Decompression & pain centralization' },
      { week: 'Week 2-3', goal: 'Lumbar spine stability & core activation' },
      { week: 'Week 4-6', goal: 'Flexibility retention & lift training' }
    ]
  },
  hip: {
    image: 'https://images.unsplash.com/photo-1582719471384-894fca16e374?auto=format&fit=crop&w=1200&q=80',
    timeline: '4–8 Weeks Post-Op',
    explanation: 'Total Hip Replacement (THR) and hip osteoarthritis home rehab focuses on progressive weight-bearing, gait correction, and gluteus medius strengthening.',
    milestones: [
      { week: 'Week 1-2', goal: 'Assisted mobilization & scar management' },
      { week: 'Week 3-4', goal: 'Hip abductor activation & gait stance correction' },
      { week: 'Week 5-8', goal: 'Unassisted balance & stairs climbing' }
    ]
  },
  knee: {
    image: bodyKneeImg,
    timeline: '3–6 Weeks Post-Op',
    explanation: 'Total Knee Replacement (TKR) and ACL ligament tears require early terminal knee extension, quad activation, swelling reduction, and stairs training.',
    milestones: [
      { week: 'Week 1', goal: 'Pain management & 90-degree flexion arc' },
      { week: 'Week 2-3', goal: 'Terminal quad extension & leg raise' },
      { week: 'Week 4-6', goal: 'Progressive load bearing & gait cycle' }
    ]
  },
  ankle: {
    image: 'https://images.unsplash.com/photo-1597764690523-15bea4c581c9?auto=format&fit=crop&w=1200&q=80',
    timeline: '2–4 Weeks (6–8 Sessions)',
    explanation: 'Plantar fasciitis and chronic ankle sprains are managed with proprioception balance training, calf stretching, and arch support guidance.',
    milestones: [
      { week: 'Week 1', goal: 'Joint stability & swelling reduction' },
      { week: 'Week 2', goal: 'Proprioception balance board practice' },
      { week: 'Week 3-4', goal: 'Achilles loading & dynamic mobility' }
    ]
  }
};

export const BodyNavigator: React.FC<BodyNavigatorProps> = ({ onOpenBooking }) => {
  const { experts, getManagedImage, getAltText } = useSiteData();
  const { setCursorMode, setCursorText } = useCursor();
  const [viewAngle, setViewAngle] = useState<'front' | 'back'>('front');
  const [selectedPartKey, setSelectedPartKey] = useState<string>('knee');

  const selectedCondition: BodyPartCondition =
    bodyConditions.find((b) => b.partKey === selectedPartKey) || bodyConditions[0];

  const assignedExperts = experts.filter((e) => selectedCondition.relatedExpertIds.includes(e.id));
  const activeVisual = regionVisuals[selectedPartKey] || regionVisuals['knee'];

  const nodes = [
    { key: 'neck', name: 'Neck', view: 'both', top: '17.2%', left: '50%' },
    { key: 'shoulder', name: 'Shoulder', view: 'both', top: '22.4%', left: '36.7%' },
    { key: 'elbow', name: 'Elbow', view: 'both', top: '38.3%', left: '69.4%' },
    { key: 'wrist', name: 'Wrist', view: 'both', top: '53.4%', left: '21.9%' },
    { key: 'back', name: 'Lumbar Back', view: 'back', top: '41%', left: '50%' },
    { key: 'hip', name: 'Hip', view: 'both', top: '50.7%', left: '61.7%' },
    { key: 'knee', name: 'Knee', view: 'both', top: '71.7%', left: '41.9%' },
    { key: 'ankle', name: 'Ankle', view: 'both', top: '89.7%', left: '57.5%' },
  ];

  const visibleNodes = nodes.filter((node) => node.view === 'both' || node.view === viewAngle);
  const selectedNode = visibleNodes.find((n) => n.key === selectedPartKey) || visibleNodes[0];

  return (
    <section id="navigator" className="pt-8 pb-20 relative z-10 overflow-hidden bg-bg-primary">

      <div className="container mx-auto px-4 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-brand-primary px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20">
            <Zap size={14} className="text-brand-primary" /> Interactive Joint Assessment
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
            Anatomical Body <span className="text-brand-primary">Explorer</span>
          </h2>
          <p className="text-base text-text-secondary font-medium">
            Select a highlighted joint node on the diagnostic blueprint to view the clinical recovery roadmap, home protocols, and matched specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-7xl mx-auto">

          {/* Left Column: Clinical Blueprint Map */}
          <div className="lg:col-span-5 flex flex-col items-center space-y-4">
            {/* Clean Blueprint Container matching reference aesthetic */}
            <div
              className="relative w-full max-w-[380px] rounded-[28px] overflow-hidden border border-slate-700/80 shadow-2xl pt-6 pb-5 px-4 flex flex-col items-center"
              style={{
                backgroundColor: '#1E2746',
                backgroundImage:
                  'linear-gradient(to right, rgba(148, 163, 184, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.09) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            >
              {/* Front / Back Segmented Switcher */}
              <div className="relative z-20 inline-flex items-center p-1 rounded-xl bg-slate-900/55 border border-slate-500/35 backdrop-blur-sm mb-3">
                <button
                  type="button"
                  onClick={() => {
                    setViewAngle('front');
                    if (selectedPartKey === 'back') setSelectedPartKey('hip');
                  }}
                  className={`px-6 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                    viewAngle === 'front'
                      ? 'bg-[#D6EEFF] text-[#0F172A] shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Front
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewAngle('back');
                    setSelectedPartKey('back');
                  }}
                  className={`px-6 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                    viewAngle === 'back'
                      ? 'bg-[#D6EEFF] text-[#0F172A] shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Back
                </button>
              </div>

              {/* Interactive Anatomical Silhouette Frame */}
              <div className="relative w-full aspect-[360/580] max-w-[330px] select-none">
                {/* Ambient warm radial glow centered behind active joint */}
                {selectedNode && (
                  <div
                    className="absolute w-40 h-40 rounded-full pointer-events-none transition-all duration-500 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      top: selectedNode.top,
                      left: selectedNode.left,
                      background:
                        'radial-gradient(circle, rgba(249,115,22,0.34) 0%, rgba(249,115,22,0.12) 45%, rgba(249,115,22,0) 75%)',
                    }}
                  />
                )}

                {/* Detailed Vector Anatomical Silhouette SVG (with complete Ankles, Feet & Toes) */}
                <svg
                  viewBox="0 0 360 580"
                  className="w-full h-full relative z-10 pointer-events-none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Target Crosshair + Active Joint Label (matches blueprint reticle) */}
                  <g>
                    <g stroke="#F97316" strokeWidth="1.5" opacity="0.88">
                      <circle cx="256" cy="398" r="14" />
                      <line x1="256" y1="378" x2="256" y2="418" />
                      <line x1="236" y1="398" x2="276" y2="398" />
                    </g>
                    {selectedNode && (
                      <text
                        x="278"
                        y="422"
                        fill="#F97316"
                        fontSize="11"
                        fontWeight="800"
                        letterSpacing="1.4"
                      >
                        {selectedNode.name.toUpperCase()}
                      </text>
                    )}
                  </g>

                  {/* Head, Ears, Neck, Full Torso, Arms/Hands, Legs, Ankles & 5-Toe Feet Contour */}
                  <path
                    d="
                      M180 28
                      C196 28 205 40 205 56
                      C208 57 209 64 205 69
                      C203 77 198 86 192 92
                      L192 108
                      C205 113 226 118 238 130
                      C249 142 252 162 255 182
                      L262 220
                      L282 276
                      L290 302
                      C296 306 305 314 310 318
                      C312 320 310 324 306 323
                      L296 318
                      L303 341
                      C304 344 300 346 298 343
                      L291 324
                      L295 348
                      C295 351 291 352 290 348
                      L284 326
                      L285 349
                      C285 352 281 352 280 348
                      L277 325
                      L274 343
                      C273 346 269 345 270 341
                      L272 316
                      L268 306
                      L244 236
                      L232 192
                      L227 166
                      C226 184 221 206 218 228
                      C217 244 227 264 232 284
                      C236 302 234 322 231 344
                      L224 402
                      C224 416 223 426 220 442
                      C222 464 218 486 214 510
                      C216 516 218 522 221 530
                      C226 538 231 545 231 551
                      C231 556 225 558 221 556
                      C217 559 212 560 207 559
                      C202 561 196 560 194 556
                      C191 551 193 541 195 532
                      C196 523 196 516 196 508
                      C194 478 192 452 195 426
                      C192 414 192 404 194 394
                      L184 342
                      L180 328
                      L176 342
                      L166 394
                      C168 404 168 414 165 426
                      C168 452 166 480 164 508
                      C164 516 164 523 165 532
                      C167 541 169 551 166 556
                      C164 560 158 561 153 559
                      C148 560 143 559 139 556
                      C135 558 129 556 129 551
                      C129 545 134 538 139 530
                      C142 522 144 516 146 510
                      C142 486 138 464 140 442
                      C137 426 136 416 136 402
                      L129 344
                      C126 322 124 302 128 284
                      C133 264 143 244 142 228
                      C139 206 134 184 133 166
                      L128 192
                      L116 236
                      L92 306
                      L88 316
                      L90 341
                      C91 345 87 346 86 343
                      L83 325
                      L80 348
                      C79 352 75 352 75 349
                      L76 326
                      L70 348
                      C69 352 65 351 65 348
                      L69 324
                      L62 343
                      C60 346 56 344 57 341
                      L64 318
                      L54 323
                      C50 324 48 320 50 318
                      C55 314 64 306 70 302
                      L78 276
                      L98 220
                      L105 182
                      C108 162 111 142 122 130
                      C134 118 155 113 168 108
                      L168 92
                      C162 86 157 77 155 69
                      C151 64 152 57 155 56
                      C155 40 164 28 180 28
                      Z
                    "
                    stroke="#C7E6FF"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    fill="rgba(186, 230, 253, 0.05)"
                  />

                  {/* Ankle Malleolus & Toe Line Details */}
                  <g stroke="#C7E6FF" strokeWidth="1.2" strokeLinecap="round" opacity="0.75">
                    {/* Left foot toes & ankle */}
                    <path d="M148 518 Q154 522 162 518" />
                    <path d="M159 551 L159 559" />
                    <path d="M152 550 L152 559" />
                    <path d="M145 550 L145 558" />
                    <path d="M138 549 L138 556" />
                    {/* Right foot toes & ankle */}
                    <path d="M198 518 Q206 522 212 518" />
                    <path d="M201 551 L201 559" />
                    <path d="M208 550 L208 559" />
                    <path d="M215 550 L215 558" />
                    <path d="M222 549 L222 556" />
                  </g>

                  {/* Hairline & Jaw Contour */}
                  <path d="M161 44 C172 36 188 36 199 44" stroke="#93C5FD" strokeWidth="1.2" opacity="0.7" />
                  <path d="M168 92 Q180 99 192 92" stroke="#C7E6FF" strokeWidth="1.4" />

                  {viewAngle === 'front' ? (
                    <g stroke="#C7E6FF" strokeLinecap="round" opacity="0.88">
                      {/* Clavicle lines */}
                      <path d="M150 120 Q168 127 177 123" strokeWidth="1.3" />
                      <path d="M210 120 Q192 127 183 123" strokeWidth="1.3" />
                      {/* Athletic Top Straps & Band */}
                      <path d="M156 113 L152 156 Q180 165 208 156 L204 113" strokeWidth="1.4" />
                      <path d="M140 140 L146 192 Q180 198 214 192 L220 140" strokeWidth="1.4" />
                      <path d="M138 197 Q180 203 222 197" strokeWidth="1.4" />
                      {/* Core & Navel */}
                      <path d="M160 212 Q162 232 161 250" strokeWidth="1" opacity="0.45" />
                      <path d="M200 212 Q198 232 199 250" strokeWidth="1" opacity="0.45" />
                      <path d="M179 242 C179 240 181 240 181 242" strokeWidth="1.4" />
                      {/* Shorts Contour */}
                      <path d="M135 270 Q180 278 225 270" strokeWidth="1.6" />
                      <path d="M134 277 Q180 285 226 277" strokeWidth="1.2" opacity="0.7" />
                      <path d="M130 338 Q154 345 174 338" strokeWidth="1.4" />
                      <path d="M230 338 Q206 345 186 338" strokeWidth="1.4" />
                      {/* Knee / Patella Detail */}
                      <path d="M144 410 Q152 405 159 411" strokeWidth="1.2" opacity="0.65" />
                      <path d="M145 424 Q152 428 158 424" strokeWidth="1.1" opacity="0.55" />
                      <path d="M216 410 Q208 405 201 411" strokeWidth="1.2" opacity="0.65" />
                      <path d="M215 424 Q208 428 202 424" strokeWidth="1.1" opacity="0.55" />
                    </g>
                  ) : (
                    <g stroke="#C7E6FF" strokeLinecap="round" opacity="0.88">
                      {/* Posterior Neck & Scapulae */}
                      <path d="M148 136 Q162 152 156 176" strokeWidth="1.3" opacity="0.75" />
                      <path d="M212 136 Q198 152 204 176" strokeWidth="1.3" opacity="0.75" />
                      {/* Central Spine Vertebrae */}
                      <line x1="180" y1="106" x2="180" y2="266" stroke="#FDBA74" strokeWidth="1.6" strokeDasharray="4 4" />
                      {/* Back Top Band */}
                      <path d="M156 113 L154 156 Q180 162 206 156 L204 113" strokeWidth="1.3" />
                      <path d="M138 195 Q180 200 222 195" strokeWidth="1.4" />
                      {/* Shorts & Gluteal Contours */}
                      <path d="M135 270 Q180 278 225 270" strokeWidth="1.6" />
                      <path d="M130 338 Q154 345 174 338" strokeWidth="1.4" />
                      <path d="M230 338 Q206 345 186 338" strokeWidth="1.4" />
                      {/* Posterior Knee Crease */}
                      <path d="M143 418 Q152 422 160 418" strokeWidth="1.2" opacity="0.6" />
                      <path d="M217 418 Q208 422 200 418" strokeWidth="1.2" opacity="0.6" />
                    </g>
                  )}
                </svg>

                {/* Glowing Coral-Orange Hotspot Dots */}
                {visibleNodes.map((node) => {
                  const isSelected = selectedPartKey === node.key;

                  return (
                    <button
                      type="button"
                      key={node.key}
                      aria-label={`Select ${node.name}`}
                      style={{
                        top: node.top,
                        left: node.left,
                        transform: 'translate(-50%, -50%)',
                      }}
                      onClick={() => setSelectedPartKey(node.key)}
                      onMouseEnter={() => {
                        setCursorMode('explore');
                        setCursorText(node.name);
                      }}
                      onMouseLeave={() => {
                        setCursorMode('default');
                        setCursorText('');
                      }}
                      className="absolute group cursor-pointer z-30 p-2 focus:outline-none"
                    >
                      {/* Concentric faint ring around every dot (stronger when selected/hovered) */}
                      <span
                        className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 ${
                          isSelected
                            ? 'w-11 h-11 border-[#F97316]/65 scale-100 animate-pulse'
                            : 'w-8 h-8 border-[#F97316]/25 group-hover:w-10 group-hover:h-10 group-hover:border-[#F97316]/55'
                        }`}
                      />

                      {/* Inner Glowing Coral-Orange Dot */}
                      <span
                        className={`relative block rounded-full border-2 border-[#0F172A] transition-all duration-300 ${
                          isSelected
                            ? 'w-5 h-5 bg-[#FB923C] shadow-[0_0_16px_rgba(249,115,22,0.9)] scale-110'
                            : 'w-3.5 h-3.5 bg-[#F97316] shadow-[0_0_8px_rgba(249,115,22,0.65)] group-hover:scale-125 group-hover:bg-[#FB923C]'
                        }`}
                      />

                      {/* Clean Hover / Active Tooltip Pill */}
                      <span
                        className={`pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 whitespace-nowrap px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider shadow-lg transition-all duration-200 ${
                          isSelected
                            ? 'opacity-100 bg-[#0F172A]/95 text-[#FB923C] border border-[#F97316]/50'
                            : 'opacity-0 group-hover:opacity-100 bg-[#0F172A]/95 text-white border border-slate-600/60'
                        }`}
                      >
                        {node.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Clean Quick-Tap Joint Chips Below Figure */}
              <div className="relative z-20 flex flex-wrap justify-center gap-1.5 mt-3 pt-3 border-t border-slate-600/35 w-full">
                {visibleNodes.map((node) => {
                  const isSelected = selectedPartKey === node.key;
                  return (
                    <button
                      type="button"
                      key={node.key}
                      onClick={() => setSelectedPartKey(node.key)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#F97316] text-white shadow-sm'
                          : 'bg-slate-800/75 text-slate-300 hover:text-white border border-slate-600/40'
                      }`}
                    >
                      {node.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Detail Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCondition.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[32px] bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-6 shadow-lg"
              >
                {/* Header Pane */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary">
                      Anatomical Diagnostic Region
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-text-primary">
                      {selectedCondition.partName}
                    </h3>
                  </div>

                  <button
                    onClick={() => onOpenBooking(`${selectedCondition.partName} Care`)}
                    className="px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover hover:scale-[1.03] active:scale-95 transition-all shadow-md cursor-pointer"
                  >
                    Book Home Consult
                  </button>
                </div>

                {/* Treatment Image & Recovery Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 relative aspect-[16/11] rounded-2xl overflow-hidden bg-bg-secondary border border-border-subtle shadow-sm">
                    <img
                      src={getManagedImage(`condition.${selectedPartKey}`, activeVisual.image)}
                      alt={getAltText(`condition.${selectedPartKey}`, selectedCondition.partName)}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = fallbackImg;
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded bg-bg-surface/95 border-l-2 border-brand-primary text-[8px] font-black uppercase text-text-primary shadow-sm tracking-widest">
                      ZK REHAB SPHERE
                    </div>
                    <span className="absolute bottom-3 left-3 text-[9px] font-black uppercase tracking-widest text-brand-primary bg-bg-surface/95 px-2.5 py-1 rounded-md border border-border-subtle">
                      Verified Session
                    </span>
                  </div>

                  <div className="sm:col-span-7 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-brand-soft border border-brand-primary/25 text-brand-primary text-xs font-black uppercase tracking-wider">
                      <Clock size={14} className="text-brand-primary" />
                      <span>Timeline: {activeVisual.timeline}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-medium">
                      {activeVisual.explanation}
                    </p>
                  </div>
                </div>

                {/* Stage Progression Milestones */}
                <div className="p-5 rounded-2xl bg-bg-secondary border border-border-subtle space-y-3.5">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-2">
                    <Compass size={14} className="text-brand-primary" /> Clinical Progression Timeline
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {activeVisual.milestones?.map((m, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs">
                        <span className="px-2.5 py-0.5 rounded bg-brand-soft border border-brand-primary/25 text-brand-primary font-black text-[10px] uppercase tracking-wide shrink-0">
                          {m.week}
                        </span>
                        <p className="text-text-primary font-semibold leading-relaxed">{m.goal}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Symptoms & Diagnoses */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-2">
                    <Activity size={14} className="text-brand-primary" /> Symptoms & Diagnoses
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCondition.commonSymptoms.map((sym, idx) => (
                      <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-bg-secondary border border-border-subtle text-xs font-bold text-text-primary">
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended Exercises */}
                {selectedCondition.exercises && selectedCondition.exercises.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-text-secondary flex items-center gap-2">
                      <Dumbbell size={14} className="text-brand-primary" /> Recommended Home Exercises
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCondition.exercises.map((ex, idx) => (
                        <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-brand-soft border border-brand-primary/20 text-xs font-bold text-brand-primary">
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Matched Specialist */}
                {assignedExperts.length > 0 && (
                  <div className="pt-5 mt-2 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={assignedExperts[0].image}
                        alt={assignedExperts[0].name}
                        className="w-12 h-12 rounded-xl object-cover border border-brand-primary/30 shadow-sm shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs sm:text-sm font-black text-text-primary">{assignedExperts[0].name}</p>
                          <div className="flex items-center text-[#F59E0B] text-[10px] font-bold">
                            <Star size={10} className="fill-[#F59E0B] mr-0.5" />
                            <span>{assignedExperts[0].rating}</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-brand-primary font-bold">{assignedExperts[0].role} • {assignedExperts[0].qualification}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => onOpenBooking(assignedExperts[0].name)}
                      className="px-4 py-2.5 rounded-xl bg-bg-secondary border border-brand-primary/30 hover:bg-brand-primary hover:text-text-inverse text-xs font-bold text-brand-primary transition-all flex items-center gap-1.5 group/btn cursor-pointer"
                    >
                      <span>Book with {assignedExperts[0].name.split(' ')[0]}</span>
                      <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
