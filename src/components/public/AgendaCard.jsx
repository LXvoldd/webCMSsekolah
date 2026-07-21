import { Calendar, MapPin, Clock } from 'lucide-react';

export default function AgendaCard({ agenda, isPast = false }) {
  const eventDate = new Date(agenda.event_date);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
  
  const day = eventDate.getDate();
  const month = months[eventDate.getMonth()];
  const year = eventDate.getFullYear();
  
  // Format waktu HH:MM
  const time = eventDate.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`group bg-white rounded-3xl border border-brand-dark/5 p-6 flex flex-col md:flex-row gap-6 transition-all duration-300 ${isPast ? 'opacity-80' : 'hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1'}`}>
      
      {/* Date Badge - Fixed Width */}
      <div className={`shrink-0 w-24 h-24 rounded-2xl flex flex-col items-center justify-center border ${isPast ? 'bg-brand-light border-brand-dark/10' : 'bg-brand-dark text-white border-brand-dark'} transition-colors`}>
        <span className={`text-sm font-bold uppercase tracking-wider ${isPast ? 'text-brand-dark/50' : 'text-brand-orange'}`}>{month}</span>
        <span className={`text-3xl font-bold leading-none my-1 ${isPast ? 'text-brand-dark/40' : 'text-white'}`}>{day}</span>
        <span className={`text-xs font-semibold ${isPast ? 'text-brand-dark/40' : 'text-white/60'}`}>{year}</span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center">
        <h3 className={`text-xl md:text-2xl font-bold mb-3 line-clamp-2 leading-tight ${isPast ? 'text-brand-dark/60' : 'text-brand-dark group-hover:text-brand-orange'} transition-colors`}>
          {agenda.title}
        </h3>
        
        {agenda.description && (
          <p className="text-brand-dark/60 font-light text-sm line-clamp-2 mb-4">
            {agenda.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium uppercase tracking-wider text-brand-dark/50">
          <div className="flex items-center gap-1.5">
            <Clock size={14} className={isPast ? '' : 'text-brand-orange'} />
            <span>{time} WIB</span>
          </div>
          
          {agenda.location && (
            <div className="flex items-center gap-1.5">
              <MapPin size={14} className={isPast ? '' : 'text-brand-orange'} />
              <span className="line-clamp-1">{agenda.location}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
