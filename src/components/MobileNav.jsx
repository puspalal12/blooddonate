import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDroplet, faSearch, faHospital, faInfoCircle } from '@fortawesome/free-solid-svg-icons'

export default function MobileNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'donate', icon: faDroplet },
    { id: 'request', icon: faSearch },
    { id: 'centers', icon: faHospital },
    { id: 'about', icon: faInfoCircle }
  ]

  return (
    <div className="md:hidden bg-bloodRed text-white p-2">
      <div className="flex justify-around">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`p-2 rounded-lg ${activeTab === tab.id ? 'bg-white text-bloodRed' : ''}`}
          >
            <FontAwesomeIcon icon={tab.icon} />
          </button>
        ))}
      </div>
    </div>
  )
}