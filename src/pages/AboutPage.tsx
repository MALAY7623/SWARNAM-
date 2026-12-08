import { ArrowRight, Calendar, ShieldCheck } from 'lucide-react';
import { SVARNAM_ASSETS } from '../data/assets';
import { SVARNAM_ASSURANCES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';

export function AboutPage() {
  const { navigate, openAppointmentModal } = useStore();

  return (
    <div className="bg-white">
      {/* 1. DARK GREEN EDITORIAL HERO */}
      <section className="bg-heritage-green text-warm-ivory">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 px-4 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-5 order-2 lg:order-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-antique-gold font-semibold">
              About The House of Svarnam
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[60px] leading-[1.08] text-warm-ivory">
              Jewellery That Holds a Story.
            </h1>
            <p className="text-sm sm:text-base text-warm-ivory/80 leading-relaxed max-w-xl">
              Founded on three generations of Indian goldsmithing integrity, Svarnam unites temple
              and royal court craft with uncompromising BIS hallmark verification and calm,
              contemporary design.
            </p>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-[560px] order-1 lg:order-2 overflow-hidden bg-heritage-green-deep">
            <LuxuryImage
              src={SVARNAM_ASSETS.about.hero}
              alt="Svarnam editorial campaign portrait"
              className="w-full h-full object-cover"
              eager
              darkBackdrop
            />
          </div>
        </div>
      </section>

      {/* 2. INTRODUCING SVARNAM */}
      <section className="bg-warm-ivory border-b border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Introducing Svarnam
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] text-heritage-green leading-[1.1]">
              The Art of Being Timeless.
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              We believe fine Indian jewellery should never feel hurried or transactional. Every
              creation begins as a hand-drawn architectural study in our atelier, balancing generous
              22KT gold presence with comfortable weight distribution that invites heirloom pieces to
              be worn, not locked away.
            </p>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Whether you are commissioning a bridal Rajwada Haar for your daughter’s pheras or
              choosing an architectural emerald-cut solitaire to mark a personal milestone, every
              gram and every carat is documented with absolute clarity.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
            <div className="sm:col-span-7 aspect-[4/5] bg-warm-ivory-deep border border-champagne overflow-hidden">
              <LuxuryImage
                src={SVARNAM_ASSETS.about.atelier}
                alt="Svarnam polki and gold creations in sunlit atelier"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-5 aspect-[3/4] bg-warm-ivory-deep border border-champagne overflow-hidden">
              <LuxuryImage
                src={SVARNAM_ASSETS.about.solitaireDetail}
                alt="Contemporary diamond solitaire detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR PHILOSOPHY (01, 02, 03) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
            Our Guiding Pillars
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] text-heritage-green">
            Our Philosophy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              title: 'Heritage',
              img: SVARNAM_ASSETS.about.philosophyHeritage,
              body: 'Rooted in centuries-old South Indian temple nakshi, Jaipuri kundan jadau, and Zaveri Bazaar filigree traditions kept alive by master family karigars.',
            },
            {
              num: '02',
              title: 'Craftsmanship',
              img: SVARNAM_ASSETS.about.philosophyCraft,
              body: 'Every concealed hinge, reverse meenakari petal, and silk dori tassel receives the same disciplined finish as the front-facing focal stone.',
            },
            {
              num: '03',
              title: 'Individuality',
              img: SVARNAM_ASSETS.about.philosophyIndividuality,
              body: 'Proportioned for modern wardrobes—heirlooms that sit gracefully over both Kanjeevaram bridal weaves and minimalist tailored silhouettes.',
            },
          ].map((item) => (
            <article
              key={item.num}
              className="bg-white border border-champagne/75 rounded-[2px] overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-warm-ivory overflow-hidden">
                <LuxuryImage
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2.5 flex-1">
                <span className="font-serif text-2xl text-antique-gold tabular-nums">
                  {item.num}
                </span>
                <h3 className="font-serif text-2xl text-heritage-green">{item.title}</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. THE SVARNAM EXPERIENCE (5 OCCASIONS) */}
      <section className="bg-warm-ivory/60 border-y border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Across Life’s Chapters
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] text-heritage-green">
              The Svarnam Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                title: 'Weddings & Celebrations',
                caption: 'Bridal suites and ceremonial haars',
                img: SVARNAM_ASSETS.about.expWeddings,
              },
              {
                title: 'Family Traditions',
                caption: 'Generational kadas and temple gold',
                img: SVARNAM_ASSETS.about.expFamily,
              },
              {
                title: 'Personal Milestones',
                caption: 'GIA solitaires and step-cut diamonds',
                img: SVARNAM_ASSETS.about.expMilestones,
              },
              {
                title: 'Festive Occasions',
                caption: 'Emerald jhumkas and sculpted bangles',
                img: SVARNAM_ASSETS.about.expFestive,
              },
              {
                title: 'Everyday Elegance',
                caption: 'Featherlight mangalsutras and tennis lines',
                img: SVARNAM_ASSETS.about.expEveryday,
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white border border-champagne/75 rounded-[2px] overflow-hidden"
              >
                <div className="aspect-[3/4] bg-warm-ivory overflow-hidden">
                  <LuxuryImage
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-lg text-heritage-green leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs text-warm-grey">{card.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. THE SVARNAM WOMAN (DEEP HERITAGE GREEN FEATURE) */}
      <section className="bg-heritage-green text-warm-ivory">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] bg-heritage-green-deep border border-antique-gold/30 overflow-hidden">
              <LuxuryImage
                src={SVARNAM_ASSETS.about.svarnamWoman}
                alt="The Svarnam Woman editorial portrait"
                className="w-full h-full object-cover"
                darkBackdrop
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold font-semibold">
              Our Muse
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] text-warm-ivory leading-[1.1]">
              The Svarnam Woman
            </h2>
            <p className="text-base sm:text-lg font-serif italic text-champagne leading-relaxed">
              “She honours where she comes from, yet defines luxury entirely on her own terms.”
            </p>
            <p className="text-sm sm:text-base text-warm-ivory/80 leading-relaxed max-w-2xl">
              She recognises the difference between noise and quiet permanence. She layers her
              grandmother’s 22KT gold bangles beside an architectural diamond line bracelet, values
              provenance and purity certificates as deeply as aesthetics, and chooses creations meant
              to outlive trends.
            </p>
          </div>
        </div>
      </section>

      {/* 6. THE SVARNAM PROMISES */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
            Six Pillars of Trust
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] text-heritage-green">
            The Svarnam Promises
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SVARNAM_ASSURANCES.map((p) => (
            <div
              key={p.number}
              className="p-6 bg-warm-ivory/50 border border-champagne/80 rounded-[2px] space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl text-antique-gold tabular-nums">
                  {p.number}
                </span>
                <ShieldCheck className="w-4 h-4 text-heritage-green/70" />
              </div>
              <h3 className="font-serif text-xl text-heritage-green">{p.title}</h3>
              <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. OUR CRAFTSMANSHIP (4 MACRO SQUARE STUDIES) */}
      <section className="bg-warm-ivory border-y border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Macro Atelier Archive
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] text-heritage-green">
              Our Craftsmanship Up Close
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Intricate Gold Filigree Relief',
                detail: 'Deep hand-chased nakshi and rava granulation on 22KT gold sheet.',
                img: SVARNAM_ASSETS.about.macroFiligree,
              },
              {
                title: 'Polki Kundan Foil Setting',
                detail: '24KT pure gold foil hand-burnished around syndicate uncut diamonds.',
                img: SVARNAM_ASSETS.about.macroPolki,
              },
              {
                title: 'Emerald-Cut Claw Gallery',
                detail: 'Precision open-cathedral 18KT prongs engineered for maximum light return.',
                img: SVARNAM_ASSETS.about.macroDiamond,
              },
              {
                title: 'Reverse Meenakari Finishing',
                detail: 'Miniature kiln-fired floral enamel concealing the reverse of bridal jadau.',
                img: SVARNAM_ASSETS.about.macroMeenakari,
              },
            ].map((study) => (
              <div
                key={study.title}
                className="bg-white border border-champagne/80 rounded-[2px] overflow-hidden"
              >
                <div className="aspect-square bg-warm-ivory-deep overflow-hidden">
                  <LuxuryImage
                    src={study.img}
                    alt={study.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl text-heritage-green">{study.title}</h3>
                  <p className="mt-1.5 text-xs text-charcoal-muted leading-relaxed">
                    {study.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL BRAND CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
          Begin Your Heirloom Journey
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl text-heritage-green">
          Experience Svarnam in Person or Online
        </h2>
        <p className="mt-3 text-sm sm:text-base text-charcoal-muted max-w-xl mx-auto leading-relaxed">
          Browse our studio-photographed archive or reserve a private consultation at our Mumbai,
          Ahmedabad, New Delhi, or Bengaluru salons.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/all-jewellery', {})}
            className="w-full sm:w-auto px-8 py-4 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center justify-center gap-2 transition-colors rounded-[2px] cursor-pointer"
          >
            <span>Explore Fine Jewellery</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => openAppointmentModal('salon')}
            className="w-full sm:w-auto px-8 py-4 border border-heritage-green text-heritage-green hover:bg-warm-ivory text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center justify-center gap-2 transition-colors rounded-[2px] cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-antique-gold" />
            <span>Book Private Salon Viewing</span>
          </button>
        </div>
      </section>
    </div>
  );
}
