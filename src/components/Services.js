import {
  FaSpa,
  FaHeartbeat,
  FaLeaf,
  FaHandPaper,
  FaNotesMedical
} from "react-icons/fa"

export default function Services() {

return (

<section id="services" className="py-20 bg-white">

<h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
Our Treatments
</h2>

<div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 px-6">

{/* Acupuncture */}
<div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition text-center">
<FaSpa className="text-green-600 text-4xl mx-auto mb-4"/>
<h3 className="font-semibold text-lg text-gray-800">Acupuncture</h3>
<p className="mt-2 text-gray-600">
Traditional therapy using fine needles to restore body energy balance.
</p>
</div>

{/* Physiotherapy */}
<div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition text-center">
<FaHeartbeat className="text-green-600 text-4xl mx-auto mb-4"/>
<h3 className="font-semibold text-lg text-gray-800">Physiotherapy</h3>
<p className="mt-2 text-gray-600">
Improves mobility, reduces joint pain and supports injury recovery.
</p>
</div>

{/* Cupping Therapy */}
<div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition text-center">
<FaSpa className="text-green-600 text-4xl mx-auto mb-4"/>
<h3 className="font-semibold text-lg text-gray-800">Cupping Therapy</h3>
<p className="mt-2 text-gray-600">
Improves blood circulation and relieves muscle tension.
</p>
</div>

{/* Reflexology */}
<div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition text-center">
<FaLeaf className="text-green-600 text-4xl mx-auto mb-4"/>
<h3 className="font-semibold text-lg text-gray-800">Reflexology</h3>
<p className="mt-2 text-gray-600">
Pressure therapy applied to feet and hands to improve organ function.
</p>
</div>

{/* Acupressure */}
<div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition text-center">
<FaHandPaper className="text-green-600 text-4xl mx-auto mb-4"/>
<h3 className="font-semibold text-lg text-gray-800">Acupressure</h3>
<p className="mt-2 text-gray-600">
Finger pressure therapy that relieves pain and balances body energy.
</p>
</div>

{/* Sujok Therapy */}
<div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition text-center">
<FaNotesMedical className="text-green-600 text-4xl mx-auto mb-4"/>
<h3 className="font-semibold text-lg text-gray-800">Sujok Therapy</h3>
<p className="mt-2 text-gray-600">
Korean therapy stimulating points in hands and feet to activate healing.
</p>
</div>

{/* Magneto Therapy */}
<div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition text-center">
<FaHeartbeat className="text-green-600 text-4xl mx-auto mb-4"/>
<h3 className="font-semibold text-lg text-gray-800">Magneto Therapy</h3>
<p className="mt-2 text-gray-600">
Magnetic therapy improves circulation and relieves chronic pain.
</p>
</div>

{/* Diet Charts */}
<div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition text-center">
<FaLeaf className="text-green-600 text-4xl mx-auto mb-4"/>
<h3 className="font-semibold text-lg text-gray-800">Diet Charts</h3>
<p className="mt-2 text-gray-600">
Personalized diet plans for weight management and better health.
</p>
</div>

{/* Steam Bath */}
<div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition text-center">
<FaSpa className="text-green-600 text-4xl mx-auto mb-4"/>
<h3 className="font-semibold text-lg text-gray-800">Steam Bath</h3>
<p className="mt-2 text-gray-600">
Steam therapy helps detoxify the body, improve circulation and relax muscles.
</p>
</div>

</div>

</section>

)

}