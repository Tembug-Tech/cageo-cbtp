import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  FaEnvelope,
  FaFacebook,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaTiktok,
  FaWhatsapp,
} from 'react-icons/fa'
import { companyLogo } from '../assets/images/imageData.js'
import { EXTERNAL_LINKS } from '../config/links'

function Footer() {
  const { t } = useTranslation()

  const quickLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/services', label: t('nav.services') },
    { to: '/equipment', label: t('nav.equipment') },
    { to: '/projects', label: t('nav.projects') },
    { to: '/contact', label: t('nav.contact') },
  ]

  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-3">
        <div>
          <img
            src={companyLogo}
            alt="CAGEO-CBTP Sarl"
            className="mb-3 h-16 w-16 rounded-full border-2 border-white/80 object-cover"
          />
          <h3 className="mb-3 text-xl font-bold">CAGEO-CBTP Sarl</h3>
          <p className="mb-3 text-sm font-['Poppins'] font-semibold text-white">{t('company.full_name')}</p>
          <p className="text-sm leading-relaxed text-slate-100">{t('footer.description')}</p>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold">{t('footer.quick_links')}</h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold">{t('footer.contact_info')}</h4>
          <div className="space-y-3 text-sm">
            <a href="tel:+237242716706" className="flex items-center gap-2 hover:text-accent">
              <FaPhone /> +237 242-71-67-306
            </a>
            <a href="tel:+237675393408" className="flex items-center gap-2 hover:text-accent">
              <FaPhone /> +237 675-39-34-08
            </a>
            <a href="tel:+237696435367" className="flex items-center gap-2 hover:text-accent">
              <FaPhone /> +237 696-43-53-67
            </a>
            <a href="mailto:cageocbtp@yahoo.com" className="flex items-center gap-2 hover:text-accent">
              <FaEnvelope /> cageocbtp@yahoo.com
            </a>
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt /> {t('contact.address')}
            </p>
          </div>

          <div className="mt-5 flex gap-3 text-xl">
            <a href={EXTERNAL_LINKS.facebook} className="transition hover:text-accent" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href={EXTERNAL_LINKS.linkedin} className="transition hover:text-accent" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href={EXTERNAL_LINKS.tiktok} className="transition hover:text-accent" aria-label="TikTok">
              <FaTiktok />
            </a>
            <a href={EXTERNAL_LINKS.whatsapp} target="_blank" rel="noreferrer" className="transition hover:text-accent" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>
      <div className="bg-secondary px-4 py-4 text-center text-sm text-white">{t('footer.rights')}</div>
    </footer>
  )
}

export default Footer
