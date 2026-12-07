import { motion } from 'framer-motion'
import { skills } from '../../data/skills'
import { useLanguage } from '../../i18n/LanguageContext'
import '../../stylesheets/subStyle/skillsMarquee.sass'

const CATEGORY_ORDER = ['frontend', 'backend', 'testing', 'monitoring', 'tools', 'design', 'ai']

function groupByCategory(t) {
  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    label: t(`skillCategories.${category}`),
    items: skills.filter((s) => s.category === category),
  })).filter((group) => group.items.length > 0)
  return groups
}

export default function SkillsMarquee() {
  const { t } = useLanguage()
  const groups = groupByCategory(t)

  return (
    <motion.div
      className="skills-marquee-group"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      {groups.map((group, i) => (
        <div className="skills-marquee" key={group.category}>
          <span className="skills-marquee__label">{group.label}</span>
          <div className="marquee-viewport">
            <div
              className={`marquee-track ${i % 2 === 1 ? 'marquee-track--reverse' : ''}`}
            >
              {[...group.items, ...group.items].map((skill, j) => (
                <span
                  className={`marquee-chip ${j >= group.items.length ? 'marquee-chip--dup' : ''}`}
                  key={`${skill.name}-${j}`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </motion.div>
  )
}
