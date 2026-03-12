"use client"

import CountUp from "react-countup"

export default function Stats() {

return (

<section className="bg-green-700 text-white py-16">

<div className="max-w-6xl mx-auto grid md:grid-cols-3 text-center gap-10">

<div>
<h3 className="text-4xl font-bold">
<CountUp end={500} duration={3}/>+
</h3>
<p>Patients Treated</p>
</div>

<div>
<h3 className="text-4xl font-bold">
<CountUp end={3} duration={3}/>+
</h3>
<p>Years Experience</p>
</div>

<div>
<h3 className="text-4xl font-bold">
<CountUp end={10} duration={3}/>+
</h3>
<p>Treatments</p>
</div>

</div>

</section>

)

}