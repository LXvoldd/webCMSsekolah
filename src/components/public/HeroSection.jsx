import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ profile }) {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Animation
      const tl = gsap.timeline();
      
      tl.to([textRef1.current, textRef2.current], {
        y: 0,
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.2
      })
      .fromTo(btnRef.current, 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.8'
      );

      // Parallax Scroll Animation
      gsap.to(imageRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image with Parallax & Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div ref={imageRef} className="absolute inset-[-10%] w-[120%] h-[120%] scale-110">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" 
            alt="Campus" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent"></div>
        
        {/* Abstract blurred blobs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-orange/20 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-brand-yellow/10 rounded-full blur-[150px] mix-blend-screen"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 lg:px-12 mt-20 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          <div className="overflow-hidden mb-4">
            <h1 
              ref={textRef1} 
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-brand-light tracking-tight translate-y-[120%] text-reveal-clip"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
            >
              {profile?.name || 'SekolahKu'}
            </h1>
          </div>

          <div className="overflow-hidden mb-12">
            <p 
              ref={textRef2} 
              className="text-xl md:text-2xl text-brand-light/80 font-light translate-y-[120%] text-reveal-clip"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
            >
              {profile?.tagline || 'Shaping the future through excellence and innovation.'}
            </p>
          </div>

          <div ref={btnRef} className="flex flex-col sm:flex-row gap-4 opacity-0">
            <Link
              to="/ppdb-daftar"
              className="bg-brand-orange text-brand-light px-8 py-4 rounded-full font-semibold transition-transform duration-300 hover:scale-105"
            >
              Admission Open
            </Link>
            <Link
              to="/berita"
              className="glass-nav-dark text-brand-light border border-white/20 px-8 py-4 rounded-full font-semibold transition-transform duration-300 hover:scale-105 hover:bg-white/10"
            >
              Discover More
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}