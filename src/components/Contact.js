export default function Contact() {

  const mapLink =
"https://www.google.com/maps/dir/?api=1&destination=No+7+Nagathamman+Street+AK+Nagar+Oragadam+Ambattur+Chennai+600053"
  return (
    <section id="contact" className="py-16 bg-white text-gray-800">

      <h2 className="text-4xl font-bold text-center mb-10">
        Contact Us
      </h2>

      <div className="max-w-4xl mx-auto text-center space-y-6">

        <p className="text-lg">
          📞 Phone: <span className="font-semibold">9884384212</span>
        </p>

        <p className="text-lg">
          📍 Address:
          <br />
          No:7, Nagathamman Street,
          AK Nagar, Oragadam,
          Ambattur, Chennai – 600053
        </p>

        <a
          href={mapLink}
          target="_blank"
          className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
        >
          Get Directions on Google Maps
        </a>

      </div>

    </section>
  )
}