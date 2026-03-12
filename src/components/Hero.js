export default function Hero() {

  return (

<section className="relative h-[750px]">

<img
src="/clinic-main.png"
className="absolute w-full h-full object-cover"
/>

<div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-white px-6">

<h1 className="text-5xl md:text-6xl font-bold max-w-4xl">
KHO LIFE ACUPUNCTURE & PHYSIO CLINIC
</h1>

<p className="text-xl mt-6 max-w-2xl">
Natural healing through acupuncture, physiotherapy and nutrition.
</p>

<a
href="https://wa.me/919884384212"
className="mt-8 bg-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-green-700"
>
Book Appointment
</a>

</div>

</section>

  )
}