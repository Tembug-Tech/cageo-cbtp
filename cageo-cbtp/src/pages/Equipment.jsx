import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  soilReconEquipment,
  labEquipment,
  siteControlEquipment,
  officeEquipment,
} from '../assets/images/imageData.js'

function EquipmentCard({ item }) {
  const { i18n } = useTranslation()
  const lang = i18n.language

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="h-52 overflow-hidden">
        <img
          src={item.image}
          alt={lang === 'fr' ? item.fr : item.en}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="border-t-4 border-primary p-4">
        <p className="text-center font-['Poppins'] text-sm font-semibold text-dark">
          {lang === 'fr' ? item.fr : item.en}
        </p>
      </div>
    </div>
  )
}

function Equipment() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('tab1')

  useEffect(() => {
    document.title = 'Nos Équipements — CAGEO-CBTP Sarl'
  }, [])

  const tabs = useMemo(
    () => [
      { key: 'tab1', label: t('equipment.tab1'), items: soilReconEquipment },
      { key: 'tab2', label: t('equipment.tab2'), items: labEquipment },
      { key: 'tab3', label: t('equipment.tab3'), items: siteControlEquipment },
      { key: 'tab4', label: t('equipment.tab4'), items: officeEquipment },
    ],
    [t],
  )

  const currentTab = tabs.find((tab) => tab.key === activeTab)

  return (
    <main>
      <section className="bg-primary px-4 py-20 text-center text-white">
        <h1 className="text-4xl font-bold">{t('equipment.title')}</h1>
        <p className="mt-3">{t('company.full_name_with_brand')}</p>
      </section>

      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold md:text-base ${
                  activeTab === tab.key
                    ? 'border-b-2 border-accent bg-white text-accent shadow'
                    : 'bg-white text-dark shadow-sm hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'tab1' && (
            <motion.div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3"
              key={activeTab}
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            >
              {soilReconEquipment.map((item) => (
                <motion.div key={item.id} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                  <EquipmentCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'tab2' && (
            <motion.div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3"
              key={activeTab}
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            >
              {labEquipment.map((item) => (
                <motion.div key={item.id} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                  <EquipmentCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'tab3' && (
            <motion.div
              className="mx-auto grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2"
              key={activeTab}
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            >
              {siteControlEquipment.map((item) => (
                <motion.div key={item.id} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                  <EquipmentCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'tab4' && (
            <motion.div
              className="mx-auto grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2"
              key={activeTab}
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            >
              {officeEquipment.map((item) => (
                <motion.div key={item.id} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                  <EquipmentCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </main>
  )
}

export default Equipment
