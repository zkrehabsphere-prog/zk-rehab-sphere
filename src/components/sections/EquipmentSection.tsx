import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Zap, Activity, Dumbbell } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { DEFAULT_EQUIPMENTS } from '../../services/siteDefaults';
import portableElectrotherapy from '../../assets/portable-electrotherapy.png';
import physioTreatment from '../../assets/physio-treatment.png';
import physioGym from '../../assets/physio-gym.png';
import zkReception from '../../assets/zk-reception.png';

export const EquipmentSection: React.FC = () => {
  const { settings, getManagedImage } = useSiteData();
  const icons = [
    <Cpu className="text-brand-primary" />,
    <Zap className="text-brand-primary" />,
    <Activity className="text-brand-primary" />,
    <Dumbbell className="text-brand-primary" />,
  ];
  const images = [
    getManagedImage('service.electrotherapy', portableElectrotherapy),
    physioTreatment,
    zkReception,
    physioGym,
  ];
  const sourceEquipments = settings.equipments?.length ? settings.equipments : DEFAULT_EQUIPMENTS;
  const equipments = sourceEquipments.map((item, idx) => ({
    ...item,
    icon: icons[idx % icons.length],
    image: images[idx % images.length],
  }));

  return (
    <section id="equipment" className="py-24 relative z-10 overflow-hidden bg-bg-primary">

      <div className="container mx-auto px-4 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-soft border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-widest">
            <ShieldCheck size={16} className="text-brand-primary" />
            <span>Clinical Grade Technologies Brought Home</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight">
            Our Portable <span className="text-brand-primary">Physiotherapy Equipment</span>
          </h2>

          <p className="text-text-secondary text-base sm:text-lg font-medium">
            No commute needed. We carry sanitised, clinical-grade rehabilitation modalities to conduct comprehensive sessions at your bedside.
          </p>
        </div>

        {/* Equipment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {equipments.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group rounded-3xl overflow-hidden bg-bg-surface border border-border-subtle hover:border-brand-primary hover:shadow-xl transition-all flex flex-col sm:flex-row h-full shadow-sm"
            >
              {/* Image Side */}
              <div className="w-full sm:w-2/5 relative aspect-square sm:aspect-auto min-h-[200px] bg-bg-secondary">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-bg-surface/95 border border-border-subtle text-[10px] font-black uppercase text-brand-primary shadow-xs">
                  {item.badge}
                </span>
              </div>

              {/* Details Side */}
              <div className="w-full sm:w-3/5 p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-soft border border-brand-primary/20 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-text-primary group-hover:text-brand-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-border-subtle flex items-center gap-1.5 text-xs text-brand-primary font-extrabold mt-4">
                  <span>● Hospital Grade Sanitized</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
