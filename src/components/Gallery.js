"use client"
import { useState } from "react"

export default function Gallery() {

  const images = [
    "/team1.jpeg",
    "/team2.png",
    "/service1.jpeg",
    "/service2.jpeg",
    "/team3.jpeg",
    "/team4.jpeg"
  ]

  const [selected, setSelected] = useState(null)

  return (
    <section id="gallery" className="py-16 bg-black">

      <h2 className="text-4xl text-white font-bold text-center mb-12">
        Clinic Gallery
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 px-6">

        {images.map((img, index) => (
          <div
            key={index}
            className="cursor-pointer overflow-hidden rounded-xl"
            onClick={() => setSelected(img)}
          >
            <img
              src={img}
              className="w-full h-80 object-cover rounded-xl hover:scale-105 transition duration-300"
            />
          </div>
        ))}

      </div>

      {selected && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <img
            src={selected}
            className="max-h-[90%] max-w-[90%] rounded-lg"
          />
        </div>
      )}

    </section>
  )
}