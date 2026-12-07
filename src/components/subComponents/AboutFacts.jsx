import { motion } from 'framer-motion'
import WorkOutlineIcon from '@mui/icons-material/WorkOutline'
import SchoolIcon from '@mui/icons-material/School'
import { useLanguage } from '../../i18n/LanguageContext'
import '../../stylesheets/subStyle/aboutFacts.sass'

export default function AboutFacts() {
  const { t } = useLanguage()
  const FACTS = [
    { key: 'role', icon: WorkOutlineIcon, label: t('about.facts.roleLabel'), values: [t('about.facts.roleValue')] },
    {
      key: 'education',
      icon: SchoolIcon,
      label: t('about.facts.educationLabel'),
      values: [t('about.facts.educationValue'), t('about.facts.bachelorValue')],
    },
  ]

  return (
    <motion.div
      className="about-facts"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
    >
      {FACTS.map(({ key, icon: Icon, label, values }) => (
        <div className="about-facts__item" key={key}>
          <span className="about-facts__icon">
            <Icon sx={{ fontSize: 18 }} />
          </span>
          <div>
            <span className="about-facts__label">{label}</span>
            {values.map((value) => (
              <span className="about-facts__value" key={value}>{value}</span>
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  )
}
