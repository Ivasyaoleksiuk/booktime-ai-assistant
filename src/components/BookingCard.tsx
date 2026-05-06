import { Service } from "../types";
import { Star, MapPin, ExternalLink, Calendar } from "lucide-react";
import { motion } from "motion/react";

interface BookingCardProps {
  key?: string | number;
  service: Service;
  onBook: (service: Service) => void;
}

export function BookingCard({ service, onBook }: BookingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white p-6 rounded-[32px] border border-natural-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-natural-text group-hover:text-natural-earth transition-colors">
            {service.name}
          </h3>
          <div className="flex items-center gap-1 text-[10px] text-natural-earth font-bold uppercase tracking-widest">
            <MapPin size={10} />
            {service.address}
          </div>
        </div>
        <div className="bg-natural-bg px-2 py-1 rounded-lg text-natural-olive font-bold text-xs border border-natural-border shadow-sm flex items-center gap-1">
          <Star size={12} className="fill-natural-olive" />
          {service.rating || 'New'}
        </div>
      </div>

      <p className="text-natural-muted text-sm line-clamp-2 mb-6 leading-relaxed">
        {service.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {service.category && (
          <span className="px-2.5 py-1 bg-natural-sidebar text-[9px] font-bold uppercase tracking-widest text-natural-muted rounded-md border border-natural-border">
            {service.category}
          </span>
        )}
        <span className="px-2.5 py-1 bg-natural-sidebar text-[9px] font-bold uppercase tracking-widest text-natural-muted rounded-md border border-natural-border">
          {service.priceRange || '$$'}
        </span>
      </div>

      <div className="mt-auto pt-6 border-t border-natural-border/50 flex gap-3">
        <button
          onClick={() => onBook(service)}
          className="flex-grow py-3.5 bg-natural-olive text-white rounded-2xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-natural-olive/10 hover:bg-natural-text hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <Calendar size={14} />
          Записатися
        </button>
        <button className="p-3.5 border border-natural-border rounded-2xl text-natural-muted hover:text-natural-olive hover:bg-natural-sidebar transition-all">
          <ExternalLink size={16} />
        </button>
      </div>
    </motion.div>
  );
}
