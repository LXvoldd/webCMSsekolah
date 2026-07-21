import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ContactForm from '../components/public/ContactForm';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';

export default function Kontak() {
  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-brand-orange/20 rounded-full blur-[100px] mix-blend-screen"></div>
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] mix-blend-screen"></div>
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-8">
            <MessageSquare size={28} className="text-brand-orange" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">Hubungi <span className="text-brand-orange">Kami</span></h1>
          <p className="text-lg md:text-xl font-light text-white/70 max-w-2xl mx-auto">
            Punya pertanyaan atau butuh informasi lebih lanjut? Tim kami siap membantu Anda.
          </p>
        </div>
      </div>

      <main className="flex-grow bg-brand-light relative z-20 rounded-t-[4rem] px-6 py-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
            
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-brand-orange text-sm font-bold tracking-widest uppercase mb-4">Let's Connect</h2>
                <h3 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight mb-6">Kami Siap Mendengar dari Anda.</h3>
                <p className="text-brand-dark/60 font-light text-lg leading-relaxed">
                  Silakan hubungi kami melalui form pesan di samping, atau melalui kontak informasi di bawah ini. Kami akan berusaha merespon secepat mungkin.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full bg-white border border-brand-dark/10 flex items-center justify-center shrink-0 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-white transition-all shadow-sm">
                    <MapPin size={24} className="text-brand-dark group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark text-lg mb-1">Alamat Lengkap</h4>
                    <p className="text-brand-dark/60 font-light leading-relaxed">
                      Jl. Pendidikan No. 123, Kel. Suka Maju<br />
                      Kecamatan Cerdas, Kota Ilmu<br />
                      Provinsi Pengetahuan, 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full bg-white border border-brand-dark/10 flex items-center justify-center shrink-0 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-white transition-all shadow-sm">
                    <Phone size={24} className="text-brand-dark group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark text-lg mb-1">Telepon & WhatsApp</h4>
                    <p className="text-brand-dark/60 font-light">
                      <a href="tel:+622112345678" className="hover:text-brand-orange transition-colors">+62 21 1234 5678</a> (Telp)<br />
                      <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors font-medium text-brand-green mt-1 inline-block">
                        +62 812-3456-7890 (WhatsApp)
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full bg-white border border-brand-dark/10 flex items-center justify-center shrink-0 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-white transition-all shadow-sm">
                    <Mail size={24} className="text-brand-dark group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark text-lg mb-1">Email</h4>
                    <p className="text-brand-dark/60 font-light">
                      <a href="mailto:info@sekolahku.sch.id" className="hover:text-brand-orange transition-colors">
                        info@sekolahku.sch.id
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-brand-dark/5">
              <h3 className="text-2xl font-bold text-brand-dark mb-8">Kirim Pesan</h3>
              <ContactForm />
            </div>

          </div>

          {/* Google Maps Embed */}
          <div className="rounded-[2rem] overflow-hidden shadow-sm border border-brand-dark/5 bg-white p-2">
            <div className="rounded-[1.5rem] overflow-hidden w-full h-[400px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126915.75019003714!2d106.74087118320492!3d-6.252981358327244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x100c5e82dd4b820!2sJakarta%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Lokasi Sekolah"
                className="filter grayscale-[0.2] contrast-[1.1]"
              ></iframe>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
