export default function Hero() {
  return (
    <section className="relative w-full h-[600px]">

      <img
        src="/clinic-main.png"
        className="absolute w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/50 flex flex-col justify-start items-center text-center text-white pt-24">

        <h1 className="text-5xl font-bold mb-4">
          KHO LIFE ACUPUNCTURE & PHYSIO CLINIC
        </h1>

        <p className="text-xl max-w-2xl">
          Holistic healing through Acupuncture, Physiotherapy and Nutrition
        </p>

      </div>

    </section>
  )
}