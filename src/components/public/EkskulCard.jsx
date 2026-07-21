import { Trophy, User, Calendar, Phone, Mail, MapPin, Users } from 'lucide-react';

export default function EkskulCard({ ekskul }) {
  return (
    <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
      {/* Header Image */}
      <div className="h-32 bg-gradient-to-br from-brand-orange/10 to-brand-yellow/10 flex items-center justify-center relative overflow-hidden">
        {ekskul.image_url ? (
          <img src={ekskul.image_url} alt={ekskul.name} className="w-full h-full object-cover" />
        ) : (
          <Trophy size={48} className="text-brand-orange/30" />
        )}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-brand-orange">
          {ekskul.schedule_day}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <h3 className="font-heading text-lg font-semibold text-brand-dark">{ekskul.name}</h3>
        
        {ekskul.description && (
          <p className="text-sm text-brand-dark/50 line-clamp-2">{ekskul.description}</p>
        )}

        {/* Info Grid */}
        <div className="space-y-2 pt-2 border-t border-brand-dark/5">
          <div className="flex items-center gap-2 text-sm text-brand-dark/60">
            <User size={14} className="text-brand-dark/30 shrink-0" />
            <span>{ekskul.instructor || 'Pembina tidak tersedia'}</span>
          </div>

          {ekskul.instructor_phone && (
            <a href={`tel:${ekskul.instructor_phone}`} 
              className="flex items-center gap-2 text-sm text-brand-dark/60 hover:text-brand-orange transition-colors">
              <Phone size={14} className="text-brand-dark/30 shrink-0" />
              <span>{ekskul.instructor_phone}</span>
            </a>
          )}

          {ekskul.instructor_email && (
            <a href={`mailto:${ekskul.instructor_email}`}
              className="flex items-center gap-2 text-sm text-brand-dark/60 hover:text-brand-orange transition-colors">
              <Mail size={14} className="text-brand-dark/30 shrink-0" />
              <span className="truncate">{ekskul.instructor_email}</span>
            </a>
          )}

          {ekskul.location && (
            <div className="flex items-center gap-2 text-sm text-brand-dark/60">
              <MapPin size={14} className="text-brand-dark/30 shrink-0" />
              <span>{ekskul.location}</span>
            </div>
          )}

          {ekskul.max_participants && (
            <div className="flex items-center gap-2 text-sm text-brand-dark/60">
              <Users size={14} className="text-brand-dark/30 shrink-0" />
              <span>Maks {ekskul.max_participants} peserta</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-brand-dark/60">
            <Calendar size={14} className="text-brand-dark/30 shrink-0" />
            <span>Setiap hari {ekskul.schedule_day}</span>
          </div>
        </div>

        {/* Contact Button */}
        {ekskul.instructor_phone && (
          <a
            href={`https://wa.me/${ekskul.instructor_phone.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-brand-green text-white py-2.5 rounded-full text-sm font-semibold hover:bg-brand-green/90 transition-colors mt-3"
          >
            Hubungi Pembina
          </a>
        )}
      </div>
    </div>
  );
}