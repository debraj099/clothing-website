"use client";

export default function Footer() {
  return (
    <footer id="about" className="w-full bg-black border-t border-white/5 pt-24 pb-12 px-6 md:px-12 relative z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
        
        {/* Left Side: Brand & Newsletter */}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <h3 className="font-serif text-3xl font-semibold tracking-wider text-white select-none">
            Arch march.
          </h3>
          <p className="font-sans text-white/50 font-light max-w-sm">
            Join the Archive. Subscribe to get early access to new drops, exclusive collections, and underground releases.
          </p>
          
          <form className="mt-4 flex flex-col sm:flex-row gap-4 w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              required
              className="bg-transparent border-b border-white/20 pb-2 text-white placeholder:text-white/30 focus:outline-none focus:border-white transition-colors duration-300 w-full font-sans text-sm"
            />
            <button 
              type="submit"
              className="sm:w-auto w-full text-left sm:text-center text-white/80 hover:text-white uppercase tracking-widest text-xs font-semibold mt-2 sm:mt-0 pb-2 border-b border-transparent hover:border-white transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Right Side: Links */}
        <div className="w-full md:w-1/3 flex justify-between gap-8 md:justify-end md:gap-24">
          <div className="flex flex-col gap-4">
            <h4 className="text-white uppercase tracking-widest text-xs font-semibold mb-2">Shop</h4>
            <a href="/shop" className="text-white/50 hover:text-white transition-colors text-sm font-light">All Products</a>
            <a href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">New Arrivals</a>
            <a href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">Accessories</a>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-white uppercase tracking-widest text-xs font-semibold mb-2">Socials</h4>
            <a href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">Instagram</a>
            <a href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">Twitter / X</a>
            <a href="#" className="text-white/50 hover:text-white transition-colors text-sm font-light">TikTok</a>
          </div>
        </div>
      </div>

      {/* Bottom Legal */}
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/30 text-xs font-light">
        <p>&copy; {new Date().getFullYear()} Arch march. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
