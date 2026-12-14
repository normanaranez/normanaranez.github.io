import { FiCoffee, FiGithub, FiLinkedin, FiMail, FiPackage } from 'react-icons/fi'

const icons = { github: FiGithub, npm: FiPackage, linkedin: FiLinkedin, coffee: FiCoffee, mail: FiMail }

export function SocialIcon({ name, size = 18 }) {
  const Icon = icons[name] ?? FiMail
  return <Icon aria-hidden size={size} />
}
