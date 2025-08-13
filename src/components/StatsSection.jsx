export default function StatsSection() {
  return (
    <section className="bg-bloodRed text-white rounded-lg p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Blood Donation Facts</h2>
      <div className="grid md:grid-cols-3 gap-6 text-center">
        <div>
          <div className="text-4xl font-bold mb-2">1</div>
          <p>donation can save up to 3 lives</p>
        </div>
        <div>
          <div className="text-4xl font-bold mb-2">38%</div>
          <p>of the population is eligible to donate, but less than 10% do</p>
        </div>
        <div>
          <div className="text-4xl font-bold mb-2">48h</div>
          <p>is how often someone needs blood in our country</p>
        </div>
      </div>
    </section>
  );
}