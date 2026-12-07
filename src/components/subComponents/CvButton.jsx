import { motion } from 'framer-motion'
import FileDownloadIcon from '@mui/icons-material/FileDownload'
import { useLanguage } from '../../i18n/LanguageContext'
import '../../stylesheets/subStyle/cvButton.sass'

export default function CvButton() {
  const { lang, t } = useLanguage()
  return (
    <motion.a
      href={`/cv/cv-${lang}.pdf`}
      download={`Denideni_Mohammed_CV_${lang.toUpperCase()}.pdf`}
      className="cv-button"
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <span className="cv-button__shine" aria-hidden="true" />
      <FileDownloadIcon className="cv-button__icon" fontSize="small" />
      <span>{t('hero.cv')}</span>
    </motion.a>
  )
}
