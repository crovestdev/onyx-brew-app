import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Quote } from 'lucide-react';

export const Heritage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col"
    >
      <section className="px-6 md:px-20 py-12 md:py-24">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Est. 2012</span>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-normal leading-[1.1] mb-8">
                The Story <br /><span className="italic text-primary">of Onyx</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-light max-w-xl">
                Our journey began in a small corner of Paris, where the aroma of freshly roasted beans first captured our imagination and defined our pursuit of excellence.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-primary/5">
                <div 
                  className="absolute inset-0 bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBspjfjyndBWJSP03-4ME8711CfqBQlGtHh5KzvdC8sGduUsg7ljhOdg9HYQcc0Es5aanP8NAWS9L6hKZMMRqUSWQxrkyKTbitUaUDopoe6HDTOwaE2WTfrozJ_lbu4SidLAoVhcR2YYvaFno5uBikwQdCvsZCABIIdtlo0oRVdBTOk7cpCft-XSAv6UdVSLZdD90cneN2pS4OV-zD1LVonzHMnndDVCUKsDG7xc_wFsLJ7424OYakgfYvJNIbp_U8UH4qd1LZJLS4')" }}
                >
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/60 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary/5 py-24 px-6 md:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-5xl mb-12">The Parisian Origin</h2>
          <div className="grid md:grid-cols-2 gap-12 text-left">
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              In the heart of the 3rd arrondissement, tucked away from the bustling tourist trails, Onyx was born. What started as a modest atelier dedicated to finding the perfect roast profile for high-altitude Arabica quickly became a sanctuary for those who view coffee not just as a beverage, but as an art form.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              We spent years collaborating with local artisans and scientists to refine our methods. Paris taught us that time is the most important ingredient—time for the beans to mature, time for the roast to develop, and time for the drinker to savor the complexity of each cup.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-lg overflow-hidden bg-primary/10">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGUjlJlcz-Iga3RtYW_Geag5bqGnYv73W5h3ADaSQjh_nMgy5iDSbmw376i6_COO4JTnlzy_72HYZZCTKahERDYwGOSDUefvd1vNHjwuE920Fu2l-sD8KASg4s-c7-76133nHiQerYEBGA5oaKTD5YEaDHMK4eVal5R7Mc74VpaTO5n9HiSMT6hpYXaqVPUsTja2koqALdP72TQtdxLgt84ywCWP7eej1LSGoGEyJRF4jTFEOth5f_UwbOL8eCC5hfRB-IsvYrQfA" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden bg-primary/10 mt-8">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCABMFi9-K7Pq6CWSXY6Rc1reNjkuXe5Tgrz0hz8K2fjh4GpHBulhV0TTzI3mgkqW_cafF10erPEC7xF2qJq9XaivZKhbNJR7Bi82IpaiXkbq6FIR6Q93rPGSlX9LrpxzZkJnGEBQFrqMSKH7-EDAsNErjtMhgv9tTLPz-SrzuGTR5GPtv3Tjo_BVUlPYRYv9j4b3lBWCwbsvmSshpj0uW88XS9dwA_rx4_uUMPJh4jICpl0A4Vx-E56VpCQQX11Qdhly6ATOX9p_g" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="font-serif text-4xl mb-6">The Craft of Roasting</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Our roasting philosophy is simple: intervene only as much as necessary to reveal the bean's inherent character. We use small-batch Loring roasters to ensure precision and sustainability, allowing us to highlight the delicate floral notes and rich chocolate undertones of our seasonal selections.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <span className="font-bold block">Ethical Sourcing</span>
                    <span className="text-sm text-slate-500">Direct relationships with farmers across Ethiopia, Colombia, and Vietnam.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <span className="font-bold block">Small Batch Precision</span>
                    <span className="text-sm text-slate-500">Each roast is monitored in real-time for chemical perfection.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-20 bg-bg-light dark:bg-slate-900/50">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-12">
            <Quote className="w-16 h-16 text-primary mx-auto" />
          </div>
          <blockquote className="font-serif text-3xl md:text-4xl italic leading-snug text-slate-900 dark:text-slate-100 mb-8">
            "Coffee is a bridge between nature and culture. Our role is simply to ensure that bridge is as beautiful as possible."
          </blockquote>
          <cite className="not-italic font-bold tracking-widest uppercase text-primary text-sm">— Marcelle Dubois, Founder</cite>
        </div>
      </section>
    </motion.div>
  );
};
