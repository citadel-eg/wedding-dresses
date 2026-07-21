import Link from "next/link";
import Image from "next/image";

export default function StorePlacement() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Header */}
      <section className="py-24 bg-neutral-50 text-center px-4">
        <h1 className="font-serif text-4xl md:text-5xl text-neutral-900 mb-4">Our Boutiques</h1>
        <div className="w-16 h-px bg-neutral-300 mx-auto mb-6"></div>
        <p className="text-neutral-500 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          Experience the magic of Aura Bridal in person. Find a boutique near you to try on our exclusive collections.
        </p>
      </section>

      {/* Stores Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Store 1 */}
            <div className="flex flex-col group">
              <div className="relative w-full aspect-video mb-8 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1565225134768-45e0544f8fbe?q=80&w=1000&auto=format&fit=crop" 
                  alt="New York Boutique"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-serif text-2xl text-neutral-900 mb-2">New York Flagship</h2>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                    123 5th Avenue, Suite 400<br />
                    New York, NY 10003
                  </p>
                  <p className="text-sm text-neutral-500 mb-1">Mon - Sat: 10AM - 7PM</p>
                  <p className="text-sm text-neutral-500 mb-6">Sun: 11AM - 5PM</p>
                </div>
                <Link href="/contact" className="text-xs tracking-widest uppercase border-b border-neutral-900 pb-1 text-neutral-900 hover:text-neutral-500 hover:border-neutral-500 transition-colors">
                  Book Here
                </Link>
              </div>
            </div>

            {/* Store 2 */}
            <div className="flex flex-col group">
              <div className="relative w-full aspect-video mb-8 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1512413914878-154a4f89d389?q=80&w=1000&auto=format&fit=crop" 
                  alt="Paris Boutique"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-serif text-2xl text-neutral-900 mb-2">Paris Atelier</h2>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                    45 Rue Cambon<br />
                    75001 Paris, France
                  </p>
                  <p className="text-sm text-neutral-500 mb-1">Mon - Sat: 10AM - 7PM</p>
                  <p className="text-sm text-neutral-500 mb-6">Sun: Closed</p>
                </div>
                <Link href="/contact" className="text-xs tracking-widest uppercase border-b border-neutral-900 pb-1 text-neutral-900 hover:text-neutral-500 hover:border-neutral-500 transition-colors">
                  Book Here
                </Link>
              </div>
            </div>

            {/* Store 3 */}
            <div className="flex flex-col group">
              <div className="relative w-full aspect-video mb-8 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1000&auto=format&fit=crop" 
                  alt="London Boutique"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-serif text-2xl text-neutral-900 mb-2">London Showroom</h2>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                    88 Mayfair Street<br />
                    London W1K 2PB, UK
                  </p>
                  <p className="text-sm text-neutral-500 mb-1">Mon - Sat: 9AM - 6PM</p>
                  <p className="text-sm text-neutral-500 mb-6">Sun: 11AM - 4PM</p>
                </div>
                <Link href="/contact" className="text-xs tracking-widest uppercase border-b border-neutral-900 pb-1 text-neutral-900 hover:text-neutral-500 hover:border-neutral-500 transition-colors">
                  Book Here
                </Link>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="flex flex-col h-full">
              <div className="w-full h-full min-h-75 bg-neutral-100 flex items-center justify-center p-8 border border-neutral-200">
                <div className="text-center">
                  <svg className="w-12 h-12 text-neutral-400 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <h3 className="font-serif text-xl text-neutral-800 mb-2">Interactive Map</h3>
                  <p className="text-sm text-neutral-500">More locations coming soon globally.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
