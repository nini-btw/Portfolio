import StatCounter from './StatCounter'
import { aboutStats } from '../../data/aboutStats'
import { useProjects } from '../../hooks/useProjects'
import { useLanguage } from '../../i18n/LanguageContext'
import '../../stylesheets/subStyle/statsRow.sass'

export default function StatsRow() {
  const { projects, loading } = useProjects()
  const { t } = useLanguage()
  // Fall back to the static fallback-dataset count while loading (or if Sanity
  // isn't configured/errors) so the counter never flashes 0.
  const projectsShipped = !loading && projects.length > 0 ? projects.length : aboutStats.projectsShipped

  return (
    <div className="stats-row">
      <StatCounter value={projectsShipped} label={t('about.stats.projects')} />
      <StatCounter value={aboutStats.technologiesUsed} label={t('about.stats.technologies')} />
    </div>
  )
}
