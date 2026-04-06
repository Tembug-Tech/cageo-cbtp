import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FaCheckCircle, FaBuilding, FaHardHat, FaRoad, FaWater, FaTools, FaUsers, FaAward } from 'react-icons/fa'
import { companyBanner, fieldwork1 } from '../assets/images/imageData.js'

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

function MotionSection({ children, className = '' }) {
  return (
    <motion.section
      className={className}
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.section>
  )
}

function Home() {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    document.title = 'CAGEO-CBTP Sarl — Laboratoire Géotechnique, Yaoundé'
  }, [])

  const services = [
    { icon: FaRoad, color: 'text-primary', title: t('services.item_1_title'), desc: t('services.item_1_desc') },
    { icon: FaBuilding, color: 'text-primary', title: t('services.item_2_title'), desc: t('services.item_2_desc') },
    { icon: FaWater, color: 'text-primary', title: t('services.item_7_title'), desc: t('services.item_7_desc') },
    { icon: FaHardHat, color: 'text-primary', title: t('services.item_3_title'), desc: t('services.item_3_desc') },
  ]

  const reasons = [
    { icon: FaTools, text: t('home.why_1') },
    { icon: FaUsers, text: t('home.why_2') },
    { icon: FaAward, text: t('home.why_3') },
  ]

  return (
    <main>
      <MotionSection
        className="relative flex min-h-screen items-center px-4 py-16 text-white"
        style={{
          backgroundImage: `url(${companyBanner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-primary opacity-80" />
        <div className="relative z-10 mx-auto w-full max-w-7xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-slate-100">{t('company.full_name')}</p>
          <h1 className="mb-4 text-4xl font-extrabold md:text-6xl">{t('hero.brand')}</h1>
          <p className="mx-auto mb-10 max-w-3xl text-base md:text-xl">{t('hero.subtitle')}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/services" className="rounded-xl bg-accent px-6 py-3 font-semibold text-dark transition hover:opacity-90">
              {t('hero.cta_services')}
            </Link>
            <Link to="/contact" className="rounded-xl border-2 border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-primary">
              {t('hero.cta_contact')}
            </Link>
          </div>
        </div>
        <motion.div
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-sm"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {t('home.scroll')} ↓
        </motion.div>
      </MotionSection>

      <MotionSection className="bg-primary px-4 py-16">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[t('home.stats_1'), t('home.stats_2'), t('home.stats_3')].map((stat) => (
            <div key={stat} className="rounded-xl bg-white/10 p-6 text-center text-white">
              <p className="text-2xl font-bold text-accent">{stat.split(' ')[0]}</p>
              <p className="mt-1 text-sm md:text-base">{stat.replace(`${stat.split(' ')[0]} `, '')}</p>
            </div>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="bg-white px-4 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-primary">{t('about.title')}</h2>
            <p className="leading-relaxed text-dark">{t('home.about_preview')}</p>
          </div>
          <div className="space-y-3">
            <div className="overflow-hidden rounded-xl bg-white shadow">
              <div className="h-56 overflow-hidden">
                <img
                  src={fieldwork1}
                  alt={
                    i18n.language === 'fr'
                      ? 'Travaux géotechniques routiers — Yaoundé'
                      : 'Road geotechnical works — Yaounde'
                  }
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="border-t-4 border-secondary p-4">
                <p className="font-['Poppins'] text-sm font-semibold text-dark">
                  {i18n.language === 'fr'
                    ? 'Travaux géotechniques routiers — Yaoundé'
                    : 'Road geotechnical works — Yaounde'}
                </p>
              </div>
            </div>
            {[t('home.feature_1'), t('home.feature_2'), t('home.feature_3'), t('home.feature_4')].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow">
                <FaCheckCircle className="mt-1 text-primary" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-3xl font-bold text-primary">{t('services.title')}</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <article
                  key={service.title}
                  className="rounded-xl border-t-4 border-primary bg-white p-6 shadow transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(13,71,161,0.22)]"
                >
                  <Icon className={`mb-3 text-2xl ${service.color}`} />
                  <h3 className="mb-2 text-lg font-semibold text-dark">{service.title}</h3>
                  <p className="mb-4 text-sm text-slate-600">{service.desc}</p>
                  <Link to="/services" className="text-sm font-semibold text-primary hover:text-accent">
                    {t('services.learn_more')} →
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-light px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-3xl font-bold text-dark">{t('about.why_us')}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {reasons.map((reason) => {
              const Icon = reason.icon
              return (
                <article key={reason.text} className="rounded-xl bg-white p-6 text-center shadow">
                  <Icon className="mx-auto mb-4 text-3xl text-primary" />
                  <p>{reason.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-accent px-4 py-16">
        <div className="mx-auto max-w-5xl text-center text-dark">
          <h2 className="mb-3 text-3xl font-bold">{t('hero.project_title')}</h2>
          <p className="mb-6">{t('hero.project_subtitle')}</p>
          <Link to="/contact" className="rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-secondary">
            {t('hero.cta_contact')}
          </Link>
        </div>
      </MotionSection>
    </main>
  )
}

export default Home
