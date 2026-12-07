import { useState, useEffect, useMemo } from 'react'
import { fallbackProjects } from '../data/fallbackProjects'
import { useLanguage } from '../i18n/LanguageContext'

// Text fields that have a French twin (`<field>_fr`) in the Sanity schema.
// English stays the canonical field; French falls back to it when empty.
const TRANSLATED_FIELDS = ['shortDescription', 'problem', 'outcome', 'myRole', 'duration']

function localize(project, lang) {
  if (lang !== 'fr') return project
  const localized = { ...project }
  for (const field of TRANSLATED_FIELDS) {
    const fr = project[`${field}_fr`]
    if (fr) localized[field] = fr
  }
  return localized
}

// Same descending-order rule as the live GROQ query, applied here too so
// the offline/fallback path (used when Sanity isn't configured or the
// fetch fails) stays consistent regardless of how fallbackProjects.js
// happens to be ordered.
const sortedFallbackProjects = [...fallbackProjects].sort((a, b) => b.order - a.order)

const PROJECT_ID = import.meta.env.VITE_SANITY_PROJECT_ID

// Descending by "order": the highest number displays first. This means a
// newly added project just needs an order value higher than the current
// max to automatically become the first one shown — no renumbering of
// existing projects required.
const QUERY = `*[_type == "project"] | order(order desc) {
  _id,
  title,
  slug,
  category,
  shortDescription,
  problem,
  myRole,
  duration,
  outcome,
  shortDescription_fr,
  problem_fr,
  myRole_fr,
  duration_fr,
  outcome_fr,
  techStack,
  liveUrl,
  githubUrl,
  featured,
  order,
  "screenshots": screenshots[].asset->url,
  "thumbnail": screenshots[0].asset->url
}`

export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { lang } = useLanguage()

  useEffect(() => {
    if (!PROJECT_ID) {
      setProjects(sortedFallbackProjects)
      setLoading(false)
      return
    }

    import('../lib/sanityClient').then(({ client }) => {
      client
        .fetch(QUERY)
        .then((data) => {
          setProjects(data.length ? data : sortedFallbackProjects)
          setLoading(false)
        })
        .catch((err) => {
          setError(err)
          setProjects(sortedFallbackProjects)
          setLoading(false)
        })
    })
  }, [])

  // Fetched once; switching language only re-derives the text client-side.
  const localizedProjects = useMemo(() => projects.map((p) => localize(p, lang)), [projects, lang])

  return { projects: localizedProjects, loading, error }
}
