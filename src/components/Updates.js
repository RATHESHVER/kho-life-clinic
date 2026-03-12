"use client"

import { useState } from "react"

export default function Updates(){

const [selectedImage,setSelectedImage] = useState(null)

return(

<section id="updates" className="py-20 bg-gray-100">

<h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
Clinic Updates
</h2>

<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6">

<div className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer">

<img
src="/steam-bath.jpeg"
className="w-full h-80 object-cover hover:scale-110 transition duration-500"
onClick={()=>setSelectedImage("/steam-bath.jpeg")}
/>

<div className="p-6">

<h3 className="text-xl font-semibold text-gray-800">
Introducing Steam Bath Therapy
</h3>

<p className="text-gray-600 mt-3">
We are happy to introduce Steam Bath therapy at KHO Life Clinic.
Steam therapy helps detoxify the body, improve circulation and
relax muscles. It is beneficial for stress relief and overall wellness.
</p>

</div>

</div>

</div>

{/* Fullscreen Image Viewer */}

{selectedImage && (

<div
className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
onClick={()=>setSelectedImage(null)}
>

<img
src={selectedImage}
className="max-h-[90%] max-w-[90%] rounded-lg"
/>

</div>

)}

</section>

)

}