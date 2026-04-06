import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { projectPhotos } from '../assets/images/imageData.js'

function ProjectCard({ project }) {
  const { i18n } = useTranslation()
  const lang = i18n.language

  return (
    <div className="relative overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <span className="absolute right-3 top-3 z-10 rounded-full bg-accent px-3 py-1 text-xs font-bold text-dark">
        {project.category}
      </span>
      <div className="h-52 overflow-hidden">
        <img
          src={project.image}
          alt={lang === 'fr' ? project.fr : project.en}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="border-t-4 border-secondary p-4">
        <p className="font-['Poppins'] text-sm font-semibold text-dark">
          {lang === 'fr' ? project.fr : project.en}
        </p>
      </div>
    </div>
  )
}

function Projects() {
  const { t } = useTranslation()
  const [active, setActive] = useState('Tous')

  useEffect(() => {
    document.title = 'Nos Projets — CAGEO-CBTP Sarl'
  }, [])

  const filters = useMemo(
    () => [
      { key: 'Tous', label: t('projects.filter_all') },
      { key: 'Routier', label: t('projects.filter_road') },
      { key: 'Fondations', label: t('projects.filter_found') },
      { key: 'Géophysique', label: t('projects.filter_geo') },
      { key: 'Hydrogéologie', label: t('projects.filter_hydro') },
    ],
    [t],
  )

  const visibleProjects =
    active === 'Tous' ? projectPhotos : projectPhotos.filter((project) => project.category === active)

  return (
    <main>
      <section className="bg-primary px-4 py-20 text-center text-white">
        <h1 className="text-4xl font-bold">{t('projects.title')}</h1>
        <p className="mt-3">{t('company.full_name_with_brand')}</p>
      </section>

      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActive(filter.key)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active === filter.key
                    ? 'bg-accent text-dark'
                    : 'border border-primary bg-white text-primary hover:bg-light'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <motion.div
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                className="overflow-hidden rounded-xl"
              >
                <ProjectCard project={project} />
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Projects
