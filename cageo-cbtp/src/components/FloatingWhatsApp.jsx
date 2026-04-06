import { FaWhatsapp } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { EXTERNAL_LINKS } from '../config/links'

function FloatingWhatsApp() {
  const { t } = useTranslation()

  return (
    <motion.a
      href={EXTERNAL_LINKS.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl"
      aria-label={t('contact.whatsapp_btn')}
      animate={{ scale: [1, 1.06, 1] }}
      transition={{ duration: 1.8, repeat: Infinity }}
    >
      <FaWhatsapp size={28} />
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded bg-dark px-3 py-2 text-xs text-white opacity-0 transition group-hover:opacity-100">
        {t('contact.whatsapp_btn')}
      </span>
    </motion.a>
  )
}

export default FloatingWhatsApp
