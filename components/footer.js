import site from '../lib/site'

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
]

// BUILD_DATE is set in next.config.js when the site is built.
const Footer = () => {
  const [y, m, d] = (process.env.BUILD_DATE || '').split('-').map(Number)
  const when = y ? `${d} ${months[m - 1]} ${y}` : ''
  return (
    <footer className="site-footer">
      {site.name}
      {when && ` – Last updated ${when}`}
    </footer>
  )
}

export default Footer
