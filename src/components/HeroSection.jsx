import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHandHoldingHeart } from '@fortawesome/free-solid-svg-icons'

export default function HeroSection({ setActiveTab }) {
  return (
    <section className="bg-lightRed rounded-lg p-6 mb-8 text-center">
      <div className="max-w-2xl mx-auto">
        <FontAwesomeIcon icon={faHandHoldingHeart} className="text-bloodRed text-5xl mb-4" />
        <h2 className="text-3xl font-bold text-bloodRed mb-2">Save Lives, Donate Blood</h2>
        <p className="text-gray-700 mb-4">
          Every donation can save up to 3 lives. Join our community of heroes today.
        </p>
        <button
          onClick={() => setActiveTab('donate')}
          className="bg-bloodRed hover:bg-darkRed text-white font-bold py-2 px-6 rounded-lg"
        >
          Become a Donor
        </button>
      </div>
    </section>
  )
}