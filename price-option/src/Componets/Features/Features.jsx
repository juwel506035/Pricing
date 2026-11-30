import PropTypes from 'prop-types'

function Features({ features }) {
  return (
    <ul className="mt-6 flex-1 space-y-3 text-sm text-white/80">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2">
          <span className="text-cyan-400" aria-hidden="true">
            ✓
          </span>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  )
}

Features.propTypes = {
  features: PropTypes.arrayOf(PropTypes.string).isRequired,
}

export default Features
