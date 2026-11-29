import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Award, HeartHandshake, Star } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { DEFAULT_STATS } from '../../services/siteDefaults';

interface CounterProps {
  value: number;
  suffix: string;
  duration?: number;
}

const CountUp: React.FC<CounterProps> = ({ value, suffix, duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 16);

    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  if (value === 4.9) {
    return <span ref={ref}>4.9{suffix}</span>;
  }

  return <span ref={ref}>{count}{suffix}</span>;
};

export const StatsSection: React.FC = () => {
  const { settings } = useSiteData();
  const statIcons = [
    <Users className="text-brand-primary" />,
    <HeartHandshake className="text-brand-primary" />,
    <Star className="text-[#F59E0B] fill-[#F59E0B]" />,
    <Award className="text-brand-primary" />,
  ];

  const sourceStats = settings.heroStats?.length ? settings.heroStats : DEFAULT_STATS;
  const stats = sourceStats.map((item, idx) => ({
    ...item,
    icon: statIcons[idx % statIcons.length],
  }));

  return (
    <section className="py-16 relative z-10 overflow-hidden bg-bg-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-3xl bg-bg-surface border border-border-subtle text-center hover:border-brand-primary hover:shadow-lg transition-all group shadow-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-soft border border-brand-primary/20 mx-auto flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-3xl sm:text-5xl font-black text-text-primary mb-1 group-hover:text-brand-primary transition-colors font-mono">
                <CountUp value={item.value} suffix={item.suffix} />
              </h3>
              <p className="text-sm font-bold text-text-primary">{item.label}</p>
              <p className="text-xs text-text-secondary mt-1 font-medium">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
