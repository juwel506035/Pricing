import PropTypes from 'prop-types'
import Features from '../Features/Features.jsx'

const PriceOption = ({ options }) => {
  const { name, price, duration, features } = options

  return (
    <article className="flex h-full flex-col rounded-xl border border-white/20 bg-white/10 p-6 text-white shadow-lg">
      <h3 className="mb-3 text-xl font-bold">{name}</h3>
      <p className="flex items-baseline gap-2">
        <span className="text-3xl font-bold">{price}</span>
        <span className="text-base text-white/70">/ {duration}</span>
      </p>
      <Features features={features} />
      <button type="button" className="btn btn-primary mt-6 w-full">
        Buy Now
      </button>
    </article>
  )
}

PriceOption.propTypes = {
  options: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    duration: PropTypes.string.isRequired,
    features: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
}

export default PriceOption