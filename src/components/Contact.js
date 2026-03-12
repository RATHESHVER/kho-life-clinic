export default function Contact() {

const mapLink =
"https://www.google.com/maps/dir/?api=1&destination=No+7+Nagathamman+Street+AK+Nagar+Oragadam+Ambattur+Chennai+600053"

return(

<section id="contact" className="py-20 bg-gray-100 text-center">

<h2 className="text-4xl font-bold mb-10 text-gray-800">
Contact Us
</h2>

<div className="space-y-6">

<p className="text-lg text-gray-700">
📞 Phone: <span className="font-semibold">9884384212</span>
</p>

<p className="text-gray-700 text-lg">
📍 No:7, Nagathamman Street, AK Nagar,
Oragadam, Ambattur, Chennai – 600053
</p>

<a
href={mapLink}
target="_blank"
className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
>

Get Directions on Google Maps

</a>

</div>

</section>

)

}