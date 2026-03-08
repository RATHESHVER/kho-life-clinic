export default function Services() {
  const services = [
    {
      title: "Acupuncture",
      desc: "Traditional therapy using fine needles to stimulate specific points in the body to relieve pain, improve blood circulation and restore natural energy balance."
    },
    {
      title: "Physiotherapy",
      desc: "Scientific physical treatments that help in recovery from injuries, joint pain, muscle stiffness and improve body mobility."
    },
    {
      title: "Reflexology",
      desc: "Pressure therapy applied to specific points in the feet and hands that correspond to organs of the body to improve overall health."
    },
    {
      title: "Cupping Therapy",
      desc: "A traditional therapy using suction cups to improve blood flow, reduce muscle tension and promote healing."
    },
    {
      title: "Magneto Therapy",
      desc: "Treatment using magnetic fields to improve blood circulation, reduce inflammation and relieve chronic pain."
    },
    {
      title: "Sujok Therapy",
      desc: "A Korean therapy that stimulates points in the hands and feet to activate the body's natural healing system."
    },
    {
      title: "Moxa Therapy",
      desc: "Heat therapy using herbal moxa sticks to stimulate acupuncture points and improve energy flow."
    },
    {
      title: "Diet Charts",
      desc: "Personalized diet and nutrition plans designed to improve immunity, energy levels and long-term health."
    }
  ]

  return (
    <section id="services" className="py-16 bg-gray-100">

      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Our Services
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        {services.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">

            <h3 className="text-xl font-semibold mb-3 text-green-700">
              {service.title}
            </h3>

            <p className="text-gray-600">
              {service.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}