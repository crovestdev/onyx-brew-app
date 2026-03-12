import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShoppingCart, MapPin } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col"
    >
      {/* Hero Section */}
      <section className="relative flex h-[90vh] w-full flex-col items-center justify-center overflow-hidden bg-bg-dark">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/40 via-bg-dark/20 to-bg-dark/90"></div>
          <img
            alt="Espresso Pour"
            className="h-full w-full object-cover opacity-60"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD48b1lU25WcvgJcfgVNVR4qDpj61tJnwiBeihgipblI92dfHzQojaDiXO8vQn1BIiwS_9A7tea7uBiX-HMMnhINbFni_stea8TwYE0Ml0c9nGc3I_IkIQYxFAU8mCLQdvoeCyK6cNfl_qjcq7bUZmwR_KoGeJKEf5A3tbc-dD1B4BqxBJnJ1kji-u7kv8h7DvA38wiG9gLZe2CQempVo0mwCTMeXvRIWkr0HFmOg8ahY63oQuBDWrNciVEsGZekG-a3fo5cNA4wcY"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-primary">Parisian Excellence</span>
            <h1 className="font-serif text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
              The Art of the Roast
            </h1>
            <p className="mx-auto max-w-2xl text-lg font-light leading-relaxed text-slate-300 md:text-xl">
              Premium Paris coffee crafted for the discerning palate. Discover deep, complex flavors born from generations of artisanal mastery.
            </p>
          </motion.div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Link
              to="/coffee"
              className="group relative flex min-w-[180px] items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary px-8 py-4 font-bold uppercase tracking-widest text-bg-dark transition-all hover:pr-10"
            >
              <span>Explore Blends</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/roastery"
              className="flex min-w-[180px] items-center justify-center rounded-lg border border-primary/30 px-8 py-4 font-bold uppercase tracking-widest text-primary backdrop-blur-sm transition-all hover:bg-primary/10"
            >
              The Roastery
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Our Essence */}
      <section className="bg-bg-light py-24 dark:bg-bg-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] overflow-hidden rounded-xl bg-bg-dark shadow-2xl"
            >
              <img
                alt="Brewing Method"
                className="h-full w-full object-cover opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC15_Lb6Qva8B4IdAhMBzq7YADBZIpPebPeX984aLoe1mdq_P0HIwIy74a8rPYFkAwMczc_cz68CRzC8TvJzODIpnk3TA7C-e7ail7_U16yFdwMesUsz7wKhYvNFbv3S6fHxoWxmP767wGjqYr4RTQcJ49F_8CiYbv0TGjE2_YaWXtqNIGj2m5pUqJMA23dmFUpK0iVW1vi9slW727mt4eKZljvmuqP0Kwrw8M48SG4X5FsCPSBLraJqOqPhOwPIfS5UkXUagNXGy8"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 border-l-2 border-primary pl-6">
                <span className="font-serif text-4xl italic text-white">Epuisette Tradition</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Our Essence</h2>
                <h3 className="font-serif text-4xl font-bold leading-tight dark:text-slate-100 md:text-5xl">A Legacy Grounded in Paris</h3>
              </div>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                Founded in the heart of Paris, Onyx Brew represents the pinnacle of roasting philosophy. We treat every bean as a canvas, extracting deep, complex flavors through time-honored techniques and modern precision.
              </p>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                Our process begins with sustainable sourcing from micro-lots across the equatorial belt, ending with a small-batch roast in our signature cast-iron Giesen roasters.
              </p>
              <div className="pt-4">
                <Link to="/heritage" className="inline-flex items-center gap-2 font-bold uppercase tracking-widest text-primary hover:gap-4 transition-all">
                  <span>Read Our Story</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Blends */}
      <section className="bg-slate-100 py-24 dark:bg-[#15120d]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 flex flex-col items-end justify-between gap-6 border-b border-primary/20 pb-8 md:flex-row">
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-primary">The Collection</h2>
              <h3 className="font-serif text-4xl font-bold dark:text-slate-100">Signature Blends</h3>
            </div>
            <Link to="/coffee" className="text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-primary dark:text-slate-400 transition-colors flex items-center gap-2">
              View All Collections (12)
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.slice(0, 3).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col bg-bg-light dark:bg-bg-dark rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary/20"
              >
                <div className="relative aspect-square overflow-hidden bg-[#2a261f]">
                  <img
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={product.image}
                    referrerPolicy="no-referrer"
                  />
                  {product.isLimited && (
                    <div className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-tighter text-bg-dark">Limited Batch</div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h4 className="font-serif text-2xl font-bold dark:text-slate-100">{product.name}</h4>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{product.notes}</p>
                  <div className="mt-auto pt-6 flex items-center justify-between border-t border-slate-200 dark:border-slate-800">
                    <span className="text-xl font-bold text-primary">€{product.price.toFixed(2)}</span>
                    <button className="rounded-lg bg-primary/10 p-2 text-primary hover:bg-primary hover:text-bg-dark transition-all">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Paris Roastery */}
      <section className="bg-bg-dark py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Sanctuary of Flavor</h2>
            <h3 className="font-serif text-4xl font-bold md:text-5xl">The Paris Roastery</h3>
            <p className="max-w-xl text-slate-400">A cathedral to the coffee bean. Experience the alchemy of roasting in our flagship boutique located in the 3rd Arrondissement.</p>
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[600px] md:grid-cols-4">
            <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-xl">
              <img
                alt="Roastery Main"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAGkEIc4kWAIPQZeCCWauzzfaq6zMYJAEMcpr7NYdo_tgsn92gCFI4XgrySLAkFiycA3SB9J8MZj-o7AiWmNcdbYCFlsdL_OgJ5eTgouk_12zxs95XNh-fi22u_xViuYT2JESodhf6iGCYUAtka-k0VSKF-HPSmoHNEfKF_2QsD2c-5LLVDl2q0IpYzNKBhdcc6ZXGwRtO1eUv92gU9tAkzdB_MPaINxZdie4JXByvhYZ_B6EgSP2GHqJovgbUv0g8oS0f6YtOZyg"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="font-serif text-2xl italic">The Main Hall</p>
              </div>
            </div>
            <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-xl">
              <img
                alt="Cupping Lab"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsVoI_giDYYmNUsFbV__RCCVYwliN7ee6tvPB0Dd17cePwsNbj5KDeCgz8p8y7V3NxT6vDFs9ghZ1KI_yxGgSkfyeHNe7an11ddhjFnMLnbLNlrUYEYiIqbZ1X_BRrVyCV-ZHBCV5IDjM9ICW2swMj5khLbWhOa9EdcSx6fcqIa190f86XC06QJ9jkjmXQo5X77vSVQ4ZjEfy9_CYwvL7LZSoFWx_ts0Pi-9Wjk3p6ftJ-cC0NpoRTVeXlwKZpCrJOC33KjaRIfhM"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-xl">
              <img
                alt="Espresso Bar"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHjypKorJxZ11C3VZxkwWL3bV_3N2ugfKfky39Nyr88TgJgWDZPdbxDznY6-_JxzLQ3lYIZa21KTVASsaNYHBm8ZHfjWWwyoqvqMKnw2kDp7bgiv3LPfRhVqs8EQ87KPphFL_uwqXXxU7D9F9DP2p-QgWqFW7OUy7lyexWdfpL89_aFeaEqFaxqj8UkyX6Ca8lSZemwnNEM6riwlh-CDMBaGxA8M-u1Fo-iKV6TeSJaqzfMZiV2_VrUTTOkZpiMuqH0hIYpUTTHQg"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-2 row-span-1 relative group overflow-hidden rounded-xl">
              <img
                alt="Tasting Room"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-T_ug2oJe7KxSSQ3yQKgfW9YYThHw7Z3kmnR5DrgVcMzoNWZTKy43M42XzSOR9KDehhY5EYlSWLJVjss5bz9Gp9KNXrsd0YK4DWOcDRF1EIhMLM43UETSPVPjkCusuTRsVFPzF9aEsH7Yn8Iz7p04AvbQ5vZpeDo9CRmJjtfhA9S-2P6PXuUNwoD8T_dRS7ajTWTPJHAj4CUF0R3f5HUei2oM1zIYA_IDicQ6156H9hQcTPKoRrDKEChF-q2MUKpPeMXPqHg5Q8E"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="mt-16 flex justify-center">
            <button className="flex items-center gap-3 border border-primary px-10 py-4 font-bold uppercase tracking-widest text-primary transition-all hover:bg-primary hover:text-bg-dark">
              <MapPin className="w-5 h-5" />
              <span>Visit Our Boutique</span>
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
