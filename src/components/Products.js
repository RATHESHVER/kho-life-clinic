"use client"
import { useState } from "react"

export default function Products() {

  const products = [
    {
      img: "/product1.jpeg",
      name: "Organic Foods",
      desc: "Millet Flakes are available which are healthy for weight loss."
    },
    {
      img: "/product2.jpeg",
      name: "Millet Flakes",
      desc: "Various varieties of millet flakes are available."
    }
  ]

  const [selected, setSelected] = useState(null)

  return (
    <section id="products" className="py-16 bg-gray-100">

      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Our Products
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 px-6">

        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer"
            onClick={() => setSelected(product.img)}
          >

            <img
              src={product.img}
              className="w-full h-80 object-cover hover:scale-105 transition duration-300"
            />

            <div className="p-6 text-center">

              <h3 className="text-xl font-semibold text-gray-800">
                {product.name}
              </h3>

              <p className="text-gray-600 mt-2">
                {product.desc}
              </p>

            </div>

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