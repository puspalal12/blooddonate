import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInfoCircle } from '@fortawesome/free-solid-svg-icons';

export default function AboutSection() {
  return (
    <section className="mb-12 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-bloodRed mb-6 flex items-center">
        <FontAwesomeIcon icon={faInfoCircle} className="mr-2" /> About Blood Donation
      </h2>
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-bloodRed mb-3">Why Donate Blood?</h3>
          <p className="text-gray-700 mb-4">
            Blood donation is a simple, safe way to help save lives. There's no substitute for human blood — it can't be manufactured. Every donation can help up to three people.
          </p>
          <p className="text-gray-700">
            Regular blood donation helps maintain healthy iron levels and reduces the risk of heart disease. It's also a way to get a free mini health checkup, as donors are screened for various health markers.
          </p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-bold text-bloodRed mb-3">Eligibility Requirements</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Be in good general health</li>
            <li>Be at least 17 years old (16 with parental consent in some areas)</li>
            <li>Weigh at least 110 pounds (50 kg)</li>
            <li>Not have donated blood in the last 8 weeks (56 days)</li>
            <li>Pass the physical and health history assessments</li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-bloodRed mb-3">The Donation Process</h3>
          <ol className="list-decimal pl-5 text-gray-700 space-y-2">
            <li>Registration and health history questionnaire</li>
            <li>Mini physical (temperature, blood pressure, pulse, and hemoglobin check)</li>
            <li>Donation (about 8-10 minutes for whole blood donation)</li>
            <li>Refreshments and rest (about 10-15 minutes)</li>
          </ol>
        </div>
      </div>
    </section>
  );
}