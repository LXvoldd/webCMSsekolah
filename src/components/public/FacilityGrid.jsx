import { useState } from 'react';
import { CheckCircle, Wrench, Building2, X } from 'lucide-react';

export default function FacilityGrid({ facilities }) {
  const [selectedFacility, setSelectedFacility] = useState(null);

  if (!facilities || facilities.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-xl shadow">
        <p className="text-gray-500">Belum ada data fasilitas.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {facilities.map((facility) => (
          <div 
            key={facility.id} 
            className="group bg-white rounded-3xl border border-brand-dark/5 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] overflow-hidden transition-all duration-500 hover:-translate-y-2 cursor-pointer"
            onClick={() => setSelectedFacility(facility)}
          >
            <div className="h-64 relative overflow-hidden bg-brand-light/50">
              {facility.image_url ? (
                <img 
                  src={facility.image_url} 
                  alt={facility.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-brand-dark/20 bg-brand-light">
                  <Building2 size={64} />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Condition Badge */}
              <div className="absolute top-4 right-4">
                <span className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full backdrop-blur-md ${
                  facility.condition === 'BAIK' 
                    ? 'bg-brand-green/90 text-white' 
                    : 'bg-brand-yellow/90 text-brand-dark'
                }`}>
                  {facility.condition === 'BAIK' ? <CheckCircle size={14} /> : <Wrench size={14} />}
                  {facility.condition === 'BAIK' ? 'Kondisi Baik' : 'Dalam Perbaikan'}
                </span>
              </div>
            </div>
            
            <div className="p-8">
              <h3 className="font-bold text-2xl text-brand-dark mb-3 group-hover:text-brand-green transition-colors">{facility.name}</h3>
              <p className="text-brand-dark/60 font-light line-clamp-2 leading-relaxed">
                {facility.description || 'Tidak ada deskripsi.'}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Facility Detail Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm" onClick={() => setSelectedFacility(null)}></div>
          <div className="bg-white rounded-[2rem] w-full max-w-3xl overflow-hidden relative z-10 shadow-2xl flex flex-col md:flex-row">
            <button 
              onClick={() => setSelectedFacility(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/10 hover:bg-brand-orange hover:text-white rounded-full flex items-center justify-center transition-colors text-white"
            >
              <X size={20} />
            </button>
            
            <div className="md:w-1/2 h-64 md:h-auto relative bg-brand-light">
              {selectedFacility.image_url ? (
                <img 
                  src={selectedFacility.image_url} 
                  alt={selectedFacility.name} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-brand-dark/20">
                  <Building2 size={64} />
                </div>
              )}
            </div>
            
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full w-fit mb-4 ${
                selectedFacility.condition === 'BAIK' 
                  ? 'bg-brand-green/10 text-brand-green' 
                  : 'bg-brand-yellow/10 text-brand-yellow'
              }`}>
                {selectedFacility.condition === 'BAIK' ? <CheckCircle size={14} /> : <Wrench size={14} />}
                {selectedFacility.condition === 'BAIK' ? 'Kondisi Baik' : 'Dalam Perbaikan'}
              </span>
              
              <h2 className="text-3xl font-bold text-brand-dark mb-6">{selectedFacility.name}</h2>
              <p className="text-brand-dark/60 font-light leading-relaxed">
                {selectedFacility.description || 'Tidak ada deskripsi.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
