import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FaAward, FaLaptop, FaTools, FaUsers } from 'react-icons/fa'
import { companyLogo, fieldwork7 } from '../assets/images/imageData.js'

const cardAnim = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

function About() {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    document.title = 'À Propos — CAGEO-CBTP Sarl'
  }, [])

  const reasons = [
    { icon: FaTools, title: t('about.reason1_title'), desc: t('about.reason1_desc') },
    { icon: FaUsers, title: t('about.reason2_title'), desc: t('about.reason2_desc') },
    { icon: FaAward, title: t('about.reason3_title'), desc: t('about.reason3_desc') },
    { icon: FaLaptop, title: t('about.reason4_title'), desc: t('about.reason4_desc') },
  ]

  const team = [
    { initials: 'IG', role: t('about.team_1_role'), desc: t('about.team_1_desc') },
    { initials: 'LB', role: t('about.team_2_role'), desc: t('about.team_2_desc') },
    { initials: 'SD', role: t('about.team_3_role'), desc: t('about.team_3_desc') },
    { initials: 'CH', role: t('about.team_4_role'), desc: t('about.team_4_desc') },
  ]

  return (
    <main>
      <section className="bg-gradient-to-r from-primary to-secondary px-4 py-20 text-center text-white">
        <img
          src={companyLogo}
          alt="CAGEO-CBTP Sarl"
          className="mx-auto mb-4 h-20 w-20 rounded-full border-2 border-white/70 object-cover"
        />
        <h1 className="mb-3 text-4xl font-bold">{t('about.banner')}</h1>
        <p>{t('company.full_name_with_brand')}</p>
      </section>

      <motion.section
        className="bg-white px-4 py-16"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        variants={cardAnim}
      >
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-primary">{t('about.story_title')}</h2>
            <p className="leading-relaxed text-dark">{t('about.story_text')}</p>
          </div>
          <div className="overflow-hidden rounded-xl bg-white shadow-lg">
            <img
              src={fieldwork7}
              alt={i18n.language === 'fr' ? 'CAGEO-CBTP Sarl — Travaux de terrain' : 'CAGEO-CBTP Sarl — Field works'}
              className="h-80 w-full object-cover"
            />
            <div className="border-t-4 border-secondary p-4">
              <p className="font-['Poppins'] text-sm font-semibold text-dark">
                {i18n.language === 'fr'
                  ? 'Essais de compactage et contrôle de chantier'
                  : 'Compaction tests and site control'}
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="bg-white px-4 py-16"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        variants={cardAnim}
      >
        <div className="mx-auto max-w-5xl border-l-4 border-accent bg-light p-6">
          <h2 className="mb-2 text-2xl font-bold text-primary">{t('about.mission_title')}</h2>
          <p>{t('about.mission_text')}</p>
        </div>
      </motion.section>

      <section className="bg-light px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-3xl font-bold text-dark">{t('about.why_us')}</h2>
          <motion.div
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {reasons.map((reason) => {
              const Icon = reason.icon
              return (
                <motion.article key={reason.title} className="rounded-xl border-t-4 border-primary bg-white p-6 shadow" variants={cardAnim}>
                  <Icon className="mb-3 text-2xl text-primary" />
                  <h3 className="mb-2 text-lg font-semibold">{reason.title}</h3>
                  <p className="text-sm text-slate-600">{reason.desc}</p>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="bg-light px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-3xl font-bold text-primary">{t('about.team_title')}</h2>
          <motion.div
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {team.map((member) => (
              <motion.article key={member.role} className="rounded-xl bg-white p-6 text-center shadow" variants={cardAnim}>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {member.initials}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-primary">{member.role}</h3>
                <p className="text-sm text-dark">{member.desc}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default About
