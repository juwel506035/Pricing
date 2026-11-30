import PropTypes from 'prop-types'

const Link = ({ route }) => {
  return (
    <li className="flex items-center justify-center">
      <a
        href={route.path}
        className="font-medium text-white transition-colors hover:text-cyan-400"
      >
        {route.name}
      </a>
    </li>
  )
}

Link.propTypes = {
  route: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    path: PropTypes.string.isRequired,
  }).isRequired,
}

export default Link