import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useProjects } from '../hooks/useProjects'
import { useScrollPin } from '../hooks/useScrollPin'
import SectionHeader from './subComponents/SectionHeader'
import ProjectPanel, { ProjectPanelSkeleton } from './ProjectPanel'
import ProjectNavDots from './subComponents/ProjectNavDots'
import ProjectModal from './ProjectModal'
import ImageLightbox from './ImageLightbox'
import { useLanguage } from '../i18n/LanguageContext'
import '../stylesheets/projectShowcaseS.sass'

const SKELETON_COUNT = 3

export default function ProjectShowcase() {
  const { projects, loading, error } = useProjects()
  const { t } = useLanguage()
  const [selectedProject, setSelectedProject] = useState(null)
  const [lightbox, setLightbox] = useState(null) // { images, index, title } | null
  const wrapperRef = useRef(null)

  const openLightbox = (images, index, title) => {
    if (!images || images.length === 0) return
    setLightbox({ images, index, title })
  }

  const panelCount = loading ? SKELETON_COUNT : Math.max(projects.length, 1)
  const { activeIndex, scrollToIndex } = useScrollPin(wrapperRef, panelCount)

  return (
    <div
      className="project-pin-wrapper"
      ref={wrapperRef}
      style={{ height: `${panelCount * 100}vh` }}
    >
      <section id="project" className="project-section">
        <SectionHeader
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        {error && (
          <p className="project-showcase__error">
            {t('projects.error')}
          </p>
        )}

        <div className="project-track">
          {loading
            ? Array.from({ length: SKELETON_COUNT }).map((_, i) => <ProjectPanelSkeleton key={i} />)
            : projects.map((project, i) => (
                <ProjectPanel
                  key={project._id}
                  project={project}
                  index={i}
                  isActive={i === activeIndex}
                  onOpen={setSelectedProject}
                  onImageClick={(p) =>
                    openLightbox(
                      p.screenshots && p.screenshots.length > 0 ? p.screenshots : [p.thumbnail],
                      0,
                      p.title
                    )
                  }
                />
              ))}
        </div>

        {!loading && projects.length > 0 && (
          <ProjectNavDots
            count={projects.length}
            activeIndex={activeIndex}
            onSelect={scrollToIndex}
          />
        )}
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject._id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onImageClick={(index) =>
              openLightbox(selectedProject.screenshots, index, selectedProject.title)
            }
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightbox && (
          <ImageLightbox
            key="lightbox"
            images={lightbox.images}
            initialIndex={lightbox.index}
            title={lightbox.title}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
