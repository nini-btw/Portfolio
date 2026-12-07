import { useState } from 'react'
import emailjs from 'emailjs-com'
import SectionHeader from './subComponents/SectionHeader'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import TwitterIcon from '@mui/icons-material/Twitter'
import FacebookIcon from '@mui/icons-material/Facebook'
import { SOCIAL_LINKS } from '../constants/social'
import { PRIMARY_COLOR, PRIMARY_HOVER } from '../constants/theme'
import { useLanguage } from '../i18n/LanguageContext'
import '../stylesheets/contactS.sass'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function Contact() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [sending, setSending] = useState(false)

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (error) setError('')
  }

  function validateForm() {
    const { name, email, subject, message } = formData
    if (!name || !email || !subject || !message) {
      setError(t('contact.errorRequired'))
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError(t('contact.errorEmail'))
      return false
    }
    return true
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validateForm()) return
    setSending(true)
    emailjs.send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
      .then(() => {
        setSuccess(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
        setSending(false)
      })
      .catch(() => {
        setError(t('contact.errorSend'))
        setSending(false)
      })
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <SectionHeader title={t('contact.title')} subtitle={t('contact.subtitle')} />
        <div className="contact-card">
          <div className="contact-info">
            <div>
              <h3 className="contact-info__heading">{t('contact.heading')}</h3>
              <p className="contact-info__lead">
                {t('contact.lead')}
              </p>
            </div>

            <div className="contact-info__list">
              <div className="contact-info__item">
                <span className="contact-info__icon">
                  <PhoneIcon sx={{ fontSize: 18 }} />
                </span>
                <div>
                  <span className="contact-info__label">{t('contact.phone')}</span>
                  <a className="contact-info__value" href="tel:+213540936851">+213 540 936 851</a>
                </div>
              </div>
              <div className="contact-info__item">
                <span className="contact-info__icon">
                  <EmailIcon sx={{ fontSize: 18 }} />
                </span>
                <div>
                  <span className="contact-info__label">{t('contact.email')}</span>
                  <span className="contact-info__value">denidenimohammed@gmail.com</span>
                </div>
              </div>
              <div className="contact-info__item">
                <span className="contact-info__icon">
                  <LocationOnIcon sx={{ fontSize: 18 }} />
                </span>
                <div>
                  <span className="contact-info__label">{t('contact.location')}</span>
                  <span className="contact-info__value">{t('contact.locationValue')}</span>
                </div>
              </div>
            </div>

            <div className="contact-info__socials">
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GitHubIcon sx={{ fontSize: 18 }} />
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedInIcon sx={{ fontSize: 18 }} />
              </a>
              <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noreferrer" aria-label="Twitter">
                <TwitterIcon sx={{ fontSize: 18 }} />
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                <FacebookIcon sx={{ fontSize: 18 }} />
              </a>
            </div>
          </div>

          <div className="contact-form-panel">
            {success ? (
              <div className="contact-success">
                <span className="contact-success__icon">✓</span>
                <h4>{t('contact.successTitle')}</h4>
                <p>{t('contact.successText')}</p>
                <button onClick={() => setSuccess(false)} className="contact-success__reset">
                  {t('contact.again')}
                </button>
              </div>
            ) : (
              <Box component="form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__row">
                  <TextField
                    label={t('contact.name')}
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    fullWidth
                    size="small"
                    required
                  />
                  <TextField
                    label={t('contact.email')}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    fullWidth
                    size="small"
                    required
                    type="email"
                  />
                </div>
                <TextField
                  label={t('contact.subject')}
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  fullWidth
                  size="small"
                  required
                  sx={{ mb: 2 }}
                />
                <TextField
                  label={t('contact.message')}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  fullWidth
                  multiline
                  rows={5}
                  required
                  sx={{ mb: 2 }}
                />
                {error && <p className="contact-form__error" role="alert">{error}</p>}
                <Button
                  type="submit"
                  variant="contained"
                  disabled={sending}
                  fullWidth
                  sx={{ py: 1.5, backgroundColor: PRIMARY_COLOR, '&:hover': { backgroundColor: PRIMARY_HOVER } }}
                >
                  {sending ? t('contact.sending') : t('contact.send')}
                </Button>
              </Box>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
