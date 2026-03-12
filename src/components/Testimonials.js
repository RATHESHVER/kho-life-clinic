"use client"

export default function Testimonials() {

const reviews = [

{
text: "One of the best treatments I have got for my mom. Severe leg pain that no other doctor could clear was relieved here. Madam was very humble and kind towards the patient. Now my mom is very happy with the treatment. One of the best places I recommend for people."
},

{
text: "Consulted for back pain and stiffness. Treated with a holistic approach and a very positive attitude. The treatment was beneficial and recovery was great."
},

{
text: "The atmosphere of the clinic and the conduct of the doctors were very supportive and welcoming. The treatment was very helpful."
},

{
text: "Personalised attention is given. Currently under the treatment and already feeling positive changes. Grateful. Thank you Mam."
},

{
text: "I absolutely loved my experience at KHO Life Clinic. They are very welcoming and knowledgeable. The acupuncture treatment was relaxing and I felt a noticeable difference immediately."
},

{
text: "I tried both therapy and acupuncture here and the experience was exceptional. The therapy sessions were effective and the acupuncture treatment provided remarkable relief."
}

]

return(

<section className="py-20 bg-gray-100">

<h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
Patient Reviews
</h2>

<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-6">

{reviews.map((review,index)=>(

<div key={index} className="bg-white p-8 rounded-xl shadow-lg">

<div className="text-yellow-400 text-lg mb-3">
★★★★★
</div>

<p className="text-gray-700 leading-relaxed">
{review.text}
</p>

<p className="mt-4 text-sm text-gray-500">
Google Review
</p>

</div>

))}

</div>

<div className="text-center mt-12">

<a
href="https://g.page/r/CfphSCjiv908EAE/review"
target="_blank"
className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition"
>

Write a Review on Google

</a>

</div>

</section>

)

}