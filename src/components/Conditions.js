export default function Conditions(){

const conditions = [
"Back Pain",
"Neck Pain",
"Sciatica",
"Migraine",
"Joint Pain",
"Arthritis",
"Frozen Shoulder",
"Muscle Stiffness",
"Stress & Anxiety",
"Sleep Disorders",
"Weight Management",
"Digestive Issues",
"Women’s Health",
"Chronic Fatigue"
]

return(

<section id="conditions" className="py-20 bg-white">

<h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
Conditions We Treat
</h2>

<div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 px-6">

{conditions.map((condition,index)=>(

<div
key={index}
className="bg-gray-100 text-center p-6 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition"
>

<p className="text-gray-700 font-medium">
{condition}
</p>

</div>

))}

</div>

<p className="text-center mt-10 text-gray-600">
We treat many other health conditions using holistic healing approaches.
</p>

</section>

)

}