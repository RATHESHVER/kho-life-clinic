"use client"

import { useState, useEffect } from "react"

export default function Navbar(){

const [open,setOpen] = useState(false)
const [scrolled,setScrolled] = useState(false)
const [active,setActive] = useState("")

useEffect(()=>{

const handleScroll = () => {

if(window.scrollY > 50){
setScrolled(true)
}else{
setScrolled(false)
}

const sections = document.querySelectorAll("section")

sections.forEach((section)=>{

const top = window.scrollY
const offset = section.offsetTop - 100
const height = section.offsetHeight
const id = section.getAttribute("id")

if(top >= offset && top < offset + height){
setActive(id)
}

})

}

window.addEventListener("scroll",handleScroll)

return ()=> window.removeEventListener("scroll",handleScroll)

},[])

return(

<nav className={`fixed top-0 w-full z-50 transition-all ${
scrolled ? "bg-white shadow-md py-3" : "bg-white/90 backdrop-blur-md py-4"
}`}>

<div className="max-w-7xl mx-auto flex justify-between items-center px-6">

<h1 className="text-2xl font-bold text-green-700">
KHO LIFE CLINIC
</h1>

<div className="hidden md:flex items-center space-x-8 font-medium">

<a
href="#about"
className={`hover:text-green-600 ${active==="about" ? "text-green-600 font-semibold" : "text-gray-700"}`}
>
About
</a>

<a
href="#services"
className={`hover:text-green-600 ${active==="services" ? "text-green-600 font-semibold" : "text-gray-700"}`}
>
Services
</a>

<a
href="#updates"
className={`hover:text-green-600 ${active==="updates" ? "text-green-600 font-semibold" : "text-gray-700"}`}
>
Updates
</a>

<a
href="#products"
className={`hover:text-green-600 ${active==="products" ? "text-green-600 font-semibold" : "text-gray-700"}`}
>
Products
</a>

<a
href="#gallery"
className={`hover:text-green-600 ${active==="gallery" ? "text-green-600 font-semibold" : "text-gray-700"}`}
>
Gallery
</a>

<a
href="#contact"
className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
>
Contact
</a>

</div>

<button
className="md:hidden text-2xl"
onClick={()=>setOpen(!open)}
>
☰
</button>

</div>

{open && (

<div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">

<a href="#about" className="block">About</a>
<a href="#services" className="block">Services</a>
<a href="#updates" className="block">Updates</a>
<a href="#products" className="block">Products</a>
<a href="#gallery" className="block">Gallery</a>
<a href="#contact" className="block text-green-600 font-semibold">Contact</a>

</div>

)}

</nav>

)

}