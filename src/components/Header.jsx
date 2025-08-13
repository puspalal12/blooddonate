import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeartPulse } from '@fortawesome/free-solid-svg-icons'

export default function Header({ activeTab, setActiveTab }) {
  return (
    <header className="bg-bloodRed text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <FontAwesomeIcon icon={faHeartPulse} className="text-2xl" />
          <h1 className="text-2xl font-bold">BloodDonate</h1>
        </div>
        <nav className="hidden md:flex space-x-6">
          {['donate', 'request', 'centers', 'about'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 rounded-lg capitalize ${
                activeTab === tab ? 'bg-white text-bloodRed font-semibold' : 'hover:bg-darkRed'
              }`}
            >
              {tab === 'donate' ? 'Donate Blood' : 
               tab === 'request' ? 'Request Blood' : 
               tab === 'centers' ? 'Donation Centers' : 'About'}
            </button>
          ))}
        </nav>
        <button className="md:hidden text-2xl">☰</button>
      </div>
    </header>
  )
}