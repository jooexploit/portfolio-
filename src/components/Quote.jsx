import React from 'react';

const Quote = () => {
  return (
    <section className="py-32 px-8 bg-glow-radial">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-5xl md:text-7xl text-white font-light leading-snug mb-12 font-serif opacity-90" dir="rtl">
          وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ وَرَسُولُهُ وَالْمُؤْمِنُونَ
        </div>
        <div className="text-2xl text-primary font-headline tracking-[0.2em] uppercase mb-4 opacity-80">
          "And say: Work, for Allah will see your work, and His Messenger, and the believers."
        </div>
        <div className="text-outline-variant font-mono text-xs tracking-widest uppercase opacity-60">
          At-Tawbah 9:105
        </div>
      </div>
    </section>
  );
};

export default Quote;