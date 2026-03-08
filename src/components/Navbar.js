export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white px-10 py-4 flex justify-between items-center sticky top-0 z-50">

      <h1 className="font-bold text-lg">
        KHO LIFE CLINIC
      </h1>

      <div className="space-x-6 font-medium">
        <a href="#services" className="hover:text-green-200">Services</a>
        <a href="#nutrition" className="hover:text-green-200">Nutrition</a>
        <a href="#products" className="hover:text-green-200">Products</a>
        <a href="#gallery" className="hover:text-green-200">Gallery</a>
        <a href="#appointment" className="hover:text-green-200">Book</a>
        <a href="#contact">Contact</a>
      </div>

    </nav>
  )
}