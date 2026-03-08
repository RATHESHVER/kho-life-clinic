export default function Appointment() {

  const whatsappLink =
    "https://wa.me/919884384212?text=Hello%20I%20would%20like%20to%20book%20an%20appointment%20at%20KHO%20LIFE%20Clinic"

  return (
    <section id="appointment" className="py-16 bg-green-700 text-center text-white">

      <h2 className="text-4xl font-bold mb-6">
        Book Appointment
      </h2>

      <a
        href={whatsappLink}
        target="_blank"
        className="bg-white text-green-700 px-8 py-4 rounded-lg font-semibold"
      >
        Book on WhatsApp
      </a>

    </section>
  )
}