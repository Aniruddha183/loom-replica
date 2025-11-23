import React from 'react';
import { Play, Zap, Monitor, Aperture, ArrowRight, Layers, Smartphone, Globe, Github, Twitter, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="relative w-full min-h-screen flex flex-col">
      
      {/* Navigation / Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-3 glass px-4 py-2 rounded-full">
            <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.3)]">
               <Aperture className="w-4 h-4 text-black" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">
              Crystal
            </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-4">
            <button className="hidden md:block text-sm font-medium text-neutral-400 hover:text-white transition-colors px-4">
                Sign In
            </button>
            <button onClick={onStart} className="px-5 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-neutral-200 transition-colors shadow-lg shadow-white/10">
                Get Started
            </button>
        </div>
      </nav>

      {/* Main Scrollable Area */}
      <div className="flex-1 flex flex-col items-center pt-32 px-6">
        
        {/* Hero Section */}
        <div className="text-center max-w-5xl mx-auto mb-32 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8 hover:bg-white/10 transition-colors cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-semibold text-neutral-300 tracking-wider uppercase">System Operational</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8 leading-[0.9]">
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-neutral-500">Crystal.</span>
            <br />
            <span className="text-shimmer">Capture Reality.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed tracking-wide">
            The next generation of screen recording. 
            <span className="text-neutral-200"> Zero latency. Crystal clarity.</span>
            <br/>No Account. No Sign Up. And it's free.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <button
                onClick={onStart}
                className="group relative px-10 py-5 bg-white text-black rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_50px_-15px_rgba(255,255,255,0.4)] overflow-hidden flex items-center gap-3"
                >
                <span className="relative z-10">Start Recording</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                
                <button className="px-10 py-5 rounded-full font-medium text-lg text-white border border-white/10 hover:bg-white/5 transition-all flex items-center gap-3 backdrop-blur-sm">
                <Play className="w-4 h-4 fill-current" />
                <span>Watch Showreel</span>
                </button>
            </div>
        </div>

        {/* Bento Grid Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-5 w-full max-w-[1400px] mb-32">
            
            {/* Large Feature - Studio Quality */}
            <div className="md:col-span-2 md:row-span-2 relative h-[500px] md:h-auto rounded-[32px] border border-white/10 bg-neutral-900/40 backdrop-blur-md overflow-hidden glass-card-hover group animate-fade-in-up delay-100">
            <div className="absolute inset-0 z-0">
                <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
                alt="Abstract Dark Glass" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
            </div>
            
            <div className="relative z-10 h-full flex flex-col justify-end p-10">
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-6 shadow-lg">
                <Aperture className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-3xl font-medium mb-3 text-white">Studio Quality</h3>
                <p className="text-neutral-400 text-lg max-w-md">Engineered for perfection. Record in 4K with adaptive bitrate and lossless audio processing.</p>
            </div>
            </div>

            {/* Feature 2 - Dual Stream */}
            <div className="md:col-span-1 relative h-[300px] md:h-auto rounded-[32px] border border-white/10 bg-neutral-900/40 backdrop-blur-md overflow-hidden glass-card-hover group animate-fade-in-up delay-200">
                <div className="absolute inset-0 z-0">
                    <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop" 
                    alt="Technology" 
                    className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
            <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Layers className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="text-xl font-medium mb-2 text-white">Multi-Layer</h3>
                    <p className="text-neutral-400 text-sm">Advanced composition with intelligent cutout.</p>
                </div>
            </div>
            </div>

            {/* Feature 3 - Performance */}
            <div className="md:col-span-1 relative h-[300px] md:h-auto rounded-[32px] border border-white/10 bg-neutral-900/40 backdrop-blur-md overflow-hidden glass-card-hover group animate-fade-in-up delay-200">
                <div className="absolute inset-0 z-0">
                    <img 
                    src="https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=2574&auto=format&fit=crop" 
                    alt="Fast Speed Neon" 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black to-transparent"></div>
                </div>
            <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="text-xl font-medium mb-2 text-white">Instant</h3>
                    <p className="text-neutral-400 text-sm">Zero-latency rendering pipeline.</p>
                </div>
            </div>
            </div>

            {/* Wide Feature - Cross Platform */}
            <div className="md:col-span-2 relative h-[280px] rounded-[32px] border border-white/10 bg-neutral-900/40 backdrop-blur-md overflow-hidden glass-card-hover group animate-fade-in-up delay-300">
                <div className="absolute right-0 top-0 w-1/2 h-full">
                    <img 
                        src="https://images.unsplash.com/photo-1614850523060-8da1d56ae167?q=80&w=2670&auto=format&fit=crop" 
                        alt="Light refraction"
                        className="w-full h-full object-cover opacity-30 mask-image-gradient"
                        style={{ maskImage: 'linear-gradient(to right, transparent, black)' }}
                    />
                </div>
                <div className="relative z-10 p-10 h-full flex flex-col justify-center max-w-md">
                <div className="flex gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                        <Monitor className="w-5 h-5 text-neutral-300" />
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                        <Smartphone className="w-5 h-5 text-neutral-300" />
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                        <Globe className="w-5 h-5 text-neutral-300" />
                    </div>
                </div>
                <h3 className="text-2xl font-medium mb-2 text-white">Universal Capture</h3>
                <p className="text-neutral-400">Works seamlessly across all modern browsers. No installation required. Your content, everywhere.</p>
                </div>
            </div>
        </div>
      </div>
      
      {/* Modern Footer */}
      <footer className="w-full border-t border-white/5 bg-black/40 backdrop-blur-lg pt-12 pb-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
                
                {/* Brand Column */}
                <div className="md:col-span-4 flex flex-col gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                           <Aperture className="w-3 h-3 text-black" />
                        </div>
                        <span className="font-bold text-lg text-white">Crystal</span>
                    </div>
                    <p className="text-neutral-500 leading-relaxed max-w-sm">
                        Redefining how the world communicates through video. 
                        Crystal clear, instantly shareable, and beautifully designed.
                    </p>
                    
                    {/* Newsletter */}
                    <div className="mt-4">
                        <p className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Stay in the loop</p>
                        <div className="flex gap-2">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="bg-neutral-900 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/30 transition-colors w-full max-w-[240px]"
                            />
                            <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-neutral-200 transition-colors">
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Links Column 1 */}
                <div className="md:col-span-2 md:col-start-7">
                    <h4 className="text-white font-semibold mb-6">Product</h4>
                    <ul className="space-y-4">
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Features</a></li>
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Pricing</a></li>
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Enterprise</a></li>
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Changelog</a></li>
                    </ul>
                </div>

                {/* Links Column 2 */}
                <div className="md:col-span-2">
                    <h4 className="text-white font-semibold mb-6">Company</h4>
                    <ul className="space-y-4">
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">About</a></li>
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Careers</a></li>
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Blog</a></li>
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Contact</a></li>
                    </ul>
                </div>

                 {/* Links Column 3 */}
                 <div className="md:col-span-2">
                    <h4 className="text-white font-semibold mb-6">Legal</h4>
                    <ul className="space-y-4">
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Privacy</a></li>
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Terms</a></li>
                        <li><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Security</a></li>
                    </ul>
                </div>
            </div>

            {/* Massive Embedded Text */}
            <div className="w-full flex justify-center py-6 select-none pointer-events-none">
                <span className="text-[14vw] md:text-[16vw] font-bold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-neutral-700 to-transparent opacity-80">
                    CRYSTAL
                </span>
            </div>

            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="text-neutral-600 text-sm">© 2024 Crystal Loom Inc. All rights reserved.</p>
                
                <div className="flex gap-6">
                    <a href="#" className="text-neutral-600 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                    <a href="#" className="text-neutral-600 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                    <a href="#" className="text-neutral-600 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                    <a href="#" className="text-neutral-600 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};