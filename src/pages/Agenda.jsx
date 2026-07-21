import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import AgendaCard from '../components/public/AgendaCard';
import { getUpcomingAgendas, getPastAgendas } from '../services/agendaService';
import { CalendarDays, Loader2 } from 'lucide-react';

export default function Agenda() {
  const [upcomingAgendas, setUpcomingAgendas] = useState([]);
  const [pastAgendas, setPastAgendas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAgendas();
  }, []);

  async function loadAgendas() {
    try {
      const [upcoming, past] = await Promise.all([
        getUpcomingAgendas(),
        getPastAgendas()
      ]);
      setUpcomingAgendas(upcoming);
      setPastAgendas(past);
    } catch (error) {
      console.error('Error loading agendas:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-orange/20 rounded-full blur-[100px] mix-blend-screen"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-yellow/10 rounded-full blur-[120px] mix-blend-screen"></div>
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-8">
            <CalendarDays size={28} className="text-brand-orange" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">Agenda <span className="text-brand-orange">Kegiatan</span></h1>
          <p className="text-lg md:text-xl font-light text-white/70 max-w-2xl mx-auto">
            Jadwal kegiatan akademik, ekstrakurikuler, dan event penting lainnya di lingkungan sekolah.
          </p>
        </div>
      </div>

      <main className="flex-grow bg-brand-light relative z-20 rounded-t-[4rem] px-6 py-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto max-w-4xl">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 size={40} className="animate-spin text-brand-orange mb-4" />
            </div>
          ) : (
            <div className="space-y-16">
              {/* Upcoming Agendas */}
              <section>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-brand-dark/10 pb-4">
                  <div>
                    <h2 className="text-brand-orange text-sm font-bold tracking-widest uppercase mb-2">Akan Datang</h2>
                    <h3 className="text-3xl font-bold text-brand-dark tracking-tight">Agenda Mendatang</h3>
                  </div>
                  <span className="bg-brand-dark text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mt-4 md:mt-0 self-start">
                    {upcomingAgendas.length} Kegiatan
                  </span>
                </div>
                
                {upcomingAgendas.length > 0 ? (
                  <div className="space-y-6">
                    {upcomingAgendas.map((agenda) => (
                      <AgendaCard key={agenda.id} agenda={agenda} isPast={false} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-[2rem] border border-brand-dark/5 p-12 text-center shadow-sm">
                    <CalendarDays size={32} className="mx-auto text-brand-dark/20 mb-4" />
                    <p className="text-brand-dark/50 font-light text-lg">Belum ada agenda mendatang saat ini.</p>
                  </div>
                )}
              </section>

              {/* Past Agendas */}
              <section>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-brand-dark/10 pb-4">
                  <div>
                    <h2 className="text-brand-dark/40 text-sm font-bold tracking-widest uppercase mb-2">Telah Berlalu</h2>
                    <h3 className="text-3xl font-bold text-brand-dark/60 tracking-tight">Agenda Selesai</h3>
                  </div>
                  <span className="bg-brand-dark/10 text-brand-dark/60 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mt-4 md:mt-0 self-start">
                    {pastAgendas.length} Kegiatan
                  </span>
                </div>
                
                {pastAgendas.length > 0 ? (
                  <div className="space-y-6 opacity-70 hover:opacity-100 transition-opacity">
                    {pastAgendas.map((agenda) => (
                      <AgendaCard key={agenda.id} agenda={agenda} isPast={true} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-brand-dark/40 font-light text-lg">Belum ada catatan agenda yang selesai.</p>
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
