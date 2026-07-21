import Image from "next/image";

export default function Contact() {
  return (
    <div className="flex flex-col w-full bg-[#fafafa]">
      
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-5xl">
          
          <div className="bg-white shadow-xl shadow-neutral-200/50 flex flex-col md:flex-row overflow-hidden">
            
            {/* Image Side */}
            <div className="w-full md:w-1/2 relative min-h-100">
              <Image 
                src="https://images.unsplash.com/photo-1596455607563-ad6193f76b17?q=80&w=1000&auto=format&fit=crop" 
                alt="Bridal Appointment"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-neutral-900/20"></div>
              <div className="absolute bottom-10 left-10 text-white right-10">
                <h3 className="font-serif text-3xl mb-2">Your Dream Dress Awaits</h3>
                <p className="text-sm text-white/80 leading-relaxed">Book a personalized 90-minute appointment with our expert stylists.</p>
              </div>
            </div>

            {/* Form Side */}
            <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
              <h1 className="font-serif text-3xl text-neutral-900 mb-2">Book an Appointment</h1>
              <p className="text-sm text-neutral-500 mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>
              
              <form className="flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs tracking-widest text-neutral-600 uppercase">First Name</label>
                    <input type="text" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs tracking-widest text-neutral-600 uppercase">Last Name</label>
                    <input type="text" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent transition-colors" />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest text-neutral-600 uppercase">Email</label>
                  <input type="email" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent transition-colors" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest text-neutral-600 uppercase">Phone</label>
                  <input type="tel" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent transition-colors" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest text-neutral-600 uppercase">Preferred Location</label>
                  <select className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent text-neutral-700 transition-colors appearance-none rounded-none">
                    <option>New York Flagship</option>
                    <option>Paris Atelier</option>
                    <option>London Showroom</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest text-neutral-600 uppercase">Wedding Date</label>
                  <input type="date" className="border-b border-neutral-300 py-2 focus:outline-none focus:border-neutral-900 bg-transparent text-neutral-700 transition-colors" />
                </div>

                <button type="button" className="mt-6 bg-neutral-900 text-white py-4 text-xs tracking-widest uppercase hover:bg-neutral-800 transition-colors shadow-lg hover:shadow-xl">
                  Request Appointment
                </button>
              </form>
            </div>
            
          </div>
          
        </div>
      </section>
      
    </div>
  );
}
