import PropTypes from 'prop-types'
import { useLanguage } from '../../i18n/LanguageContext'

export default function ProjectNavDots({ count, activeIndex, onSelect }) {
  const { t } = useLanguage()
  return (
    <div className="project-nav-dots" aria-label={t('projects.navLabel')}>
      <span className="project-nav-dots__counter">
        {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
      </span>
      <div className="project-nav-dots__list">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            className={`project-nav-dots__dot ${i === activeIndex ? 'is-active' : ''}`}
            aria-label={t('projects.goTo', { n: i + 1 })}
            aria-current={i === activeIndex}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>
    </div>
  )
}

ProjectNavDots.propTypes = {
  count: PropTypes.number.isRequired,
  activeIndex: PropTypes.number.isRequired,
  onSelect: PropTypes.func.isRequired,
}
