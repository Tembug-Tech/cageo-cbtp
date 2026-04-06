import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FaHardHat, FaWater } from 'react-icons/fa'

function ServiceCard({ title, desc, icon: Icon }) {
  return (
    <motion.article
      variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
      className="rounded-xl border-l-4 border-primary bg-white p-5 shadow transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(13,71,161,0.2)]"
    >
      <Icon className="mb-3 text-2xl text-primary" />
      <h3 className="mb-2 text-lg font-semibold text-dark">{title}</h3>
      <p className="text-sm text-dark">{desc}</p>
    </motion.article>
  )
}

function Services() {
  const { t } = useTranslation()

  useEffect(() => {
    document.title = 'Nos Services — CAGEO-CBTP Sarl'
  }, [])

  const geoServices = [
    ['services.item_1_title', 'services.item_1_desc'],
    ['services.item_2_title', 'services.item_2_desc'],
    ['services.item_3_title', 'services.item_3_desc'],
    ['services.item_4_title', 'services.item_4_desc'],
    ['services.item_5_title', 'services.item_5_desc'],
    ['services.item_6_title', 'services.item_6_desc'],
  ]

  const hydroServices = [
    ['services.item_7_title', 'services.item_7_desc'],
    ['services.item_8_title', 'services.item_8_desc'],
  ]

  return (
    <main>
      <section className="bg-primary px-4 py-20 text-center text-white">
        <h1 className="text-4xl font-bold">{t('services.title')}</h1>
        <p className="mt-3">{t('company.full_name_with_brand')}</p>
      </section>

      <section className="bg-white px-4 py-12">
        <p className="mx-auto max-w-4xl text-center text-lg text-dark">{t('services.intro')}</p>
      </section>

      <section className="bg-white px-4 pb-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 flex items-center gap-2 text-3xl font-bold text-primary">
            <FaHardHat /> {t('services.geo_category').toUpperCase()}
          </h2>
          <div className="mb-6 h-1 w-28 rounded-full bg-accent"></div>
          <motion.div
            className="grid gap-5 md:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.08 }}
          >
            {geoServices.map(([title, desc]) => (
              <ServiceCard key={title} title={t(title)} desc={t(desc)} icon={FaHardHat} />
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-light px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 flex items-center gap-2 text-3xl font-bold text-primary">
            <FaWater /> {t('services.hydro_category').toUpperCase()}
          </h2>
          <div className="mb-6 h-1 w-28 rounded-full bg-accent"></div>
          <motion.div
            className="grid gap-5 md:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.08 }}
          >
            {hydroServices.map(([title, desc]) => (
              <ServiceCard key={title} title={t(title)} desc={t(desc)} icon={FaWater} />
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Services
