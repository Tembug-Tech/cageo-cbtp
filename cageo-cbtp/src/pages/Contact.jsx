import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FaEnvelope, FaFacebook, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTiktok, FaWhatsapp } from 'react-icons/fa'
import { EXTERNAL_LINKS } from '../config/links'

function Contact() {
  const { t } = useTranslation()

  useEffect(() => {
    document.title = 'Contact — CAGEO-CBTP Sarl'
  }, [])

  return (
    <main>
      <section className="bg-primary px-4 py-20 text-center text-white">
        <h1 className="text-4xl font-bold">{t('contact.title')}</h1>
        <p className="mt-3">{t('company.full_name_with_brand')}</p>
      </section>

      <section className="bg-white px-4 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="rounded-xl bg-white p-6 shadow">
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-primary">
                <FaPhone /> {t('contact.call_us')}
              </h2>
              <div className="space-y-3">
                <a href="tel:+237242716706" className="flex items-center justify-between rounded-lg bg-light px-4 py-3">
                  <span className="font-semibold">+237 242-71-67-306</span>
                  <span className="text-sm font-semibold text-accent">{t('contact.call_label')} →</span>
                </a>
                <a href="tel:+237675393408" className="flex items-center justify-between rounded-lg bg-light px-4 py-3">
                  <span className="font-semibold">+237 675-39-34-08</span>
                  <span className="text-sm font-semibold text-accent">{t('contact.call_label')} →</span>
                </a>
                <a href="tel:+237696435367" className="flex items-center justify-between rounded-lg bg-light px-4 py-3">
                  <span className="font-semibold">+237 696-43-53-67</span>
                  <span className="text-sm font-semibold text-accent">{t('contact.call_label')} →</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-primary">
                <FaWhatsapp /> {t('contact.whatsapp')}
              </h2>
              <a
                href={EXTERNAL_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl bg-green-500 px-5 py-4 text-center font-semibold text-white transition hover:bg-green-600"
              >
                {t('contact.whatsapp_btn')}
              </a>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-primary">
                <FaEnvelope /> {t('contact.email_us')}
              </h2>
              <a href="mailto:cageocbtp@yahoo.com" className="flex items-center gap-2 text-primary hover:text-accent">
                <FaEnvelope /> cageocbtp@yahoo.com
              </a>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <h2 className="mb-3 flex items-center gap-2 text-2xl font-bold text-primary">
                <FaMapMarkerAlt /> {t('contact.find_us')}
              </h2>
              <p>{t('contact.address')}</p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <h2 className="mb-4 text-2xl font-bold text-primary">{t('contact.socials')}</h2>
              <div className="flex flex-wrap gap-4">
                <a href={EXTERNAL_LINKS.facebook} className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-2xl text-white" aria-label="Facebook">
                  <FaFacebook />
                </a>
                <a href={EXTERNAL_LINKS.linkedin} className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-800 text-2xl text-white" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
                <a href={EXTERNAL_LINKS.tiktok} className="flex h-14 w-14 items-center justify-center rounded-full bg-dark text-2xl text-white" aria-label="TikTok">
                  <FaTiktok />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="overflow-hidden rounded-xl border-4 border-primary bg-white shadow"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <iframe
              title={t('contact.map_title')}
              src="https://maps.google.com/maps?q=Yaound%C3%A9,+Cameroon&output=embed"
              className="h-full min-h-[520px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Contact
