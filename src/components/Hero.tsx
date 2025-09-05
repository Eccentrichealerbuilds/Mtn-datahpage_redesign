import React, { useEffect, useState, useRef } from 'react';
import { SearchIcon, Rocket, Wifi, Globe, Plane } from 'lucide-react';
const Hero = () => {
  const [rocketActive, setRocketActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [animationState, setAnimationState] = useState('idle');
  const [handwritingVisible, setHandwritingVisible] = useState(false);
  const [textComplete, setTextComplete] = useState(false);
  const [runwayVisible, setRunwayVisible] = useState(false);
  const [isPlane, setIsPlane] = useState(false);
  const rocketRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const handleRocketClick = () => {
    if (animationState !== 'idle') return;
    setAnimationState('takeoff');
    setRocketActive(true);
    // Sequence of animations
    setTimeout(() => {
      setRunwayVisible(true);
    }, 500);
    setTimeout(() => {
      setHandwritingVisible(true);
    }, 1500);
    setTimeout(() => {
      setTextComplete(true);
    }, 4000);
    setTimeout(() => {
      setHandwritingVisible(false);
      setTextComplete(false);
    }, 5500);
    setTimeout(() => {
      setIsPlane(true);
      setAnimationState('returning');
    }, 6000);
    setTimeout(() => {
      setAnimationState('landing');
    }, 7500);
    setTimeout(() => {
      setAnimationState('idle');
      setIsPlane(false);
      setRocketActive(false);
      setRunwayVisible(false);
    }, 9500);
  };
  return <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-40 h-40 bg-yellow-400 dark:bg-yellow-500 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-yellow-300 dark:bg-yellow-600 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-200 dark:bg-yellow-500 rounded-full filter blur-3xl opacity-10"></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-slate-200/20 dark:bg-grid-slate-700/20 [mask-image:linear-gradient(to_bottom,transparent,white)]"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-1/2 text-center md:text-left" data-aos="fade-right">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 bg-gradient-to-r from-yellow-600 to-yellow-400 dark:from-yellow-400 dark:to-yellow-300 bg-clip-text text-transparent">
              Supercharge Your Digital Life
            </h2>
            <p className="text-lg mb-8 text-slate-700 dark:text-slate-300 max-w-lg mx-auto md:mx-0">
              Experience lightning-fast connectivity with MTN's next-generation
              data plans. Seamlessly stream, work, and connect like never
              before.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
              <div className="flex items-center space-x-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors">
                <Wifi size={18} className="text-yellow-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Ultra-fast 5G
                </span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors">
                <Globe size={18} className="text-yellow-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Global Coverage
                </span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors">
                <Rocket size={18} className="text-yellow-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Quantum Speed
                </span>
              </div>
            </div>
            <div className="relative max-w-md mx-auto md:mx-0">
              <input type="text" placeholder="Search data plans..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full py-3 px-6 rounded-full shadow-lg bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 text-slate-800 dark:text-slate-200" />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-yellow-500 hover:bg-yellow-600 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-white p-2 rounded-full transition-colors">
                <SearchIcon size={18} />
              </button>
              {searchQuery && <div className="absolute top-full mt-2 left-0 right-0 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 p-2 animate-fade-in">
                  <div className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded cursor-pointer">
                    Daily Data Plan - 1GB
                  </div>
                  <div className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded cursor-pointer">
                    Weekly Data Plan - 2.5GB
                  </div>
                  <div className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded cursor-pointer">
                    Monthly Data Plan - 10GB
                  </div>
                </div>}
            </div>
          </div>
          <div className="md:w-1/2 h-[400px] md:h-[500px]" data-aos="fade-left">
            <div className="relative w-full h-full">
              {/* Animation stage */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Runway */}
                {runwayVisible && <div className="absolute w-full h-12 bottom-1/4 flex items-center justify-center">
                    <div className="w-full h-6 bg-slate-300 dark:bg-slate-700 rounded-full relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full h-1 flex">
                          {Array.from({
                        length: 12
                      }).map((_, i) => <div key={i} className="h-full bg-yellow-500 flex-1 mx-4"></div>)}
                        </div>
                      </div>
                      <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-300 dark:from-slate-700 to-transparent"></div>
                      <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-300 dark:from-slate-700 to-transparent"></div>
                    </div>
                  </div>}
                {/* Handwriting text */}
                {handwritingVisible && <div ref={textRef} className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="relative">
                      {/* Hand with pen */}
                      <div className={`absolute -right-16 -top-12 transition-all duration-1000 ${textComplete ? 'opacity-0 translate-x-10' : 'opacity-100'}`}>
                        <div className="w-16 h-16 bg-[url('https://cdn3.iconfinder.com/data/icons/education-209/64/pencil-pen-stationery-school-512.png')] bg-contain bg-center bg-no-repeat transform -rotate-45"></div>
                      </div>
                      {/* Text being written */}
                      <div className={`text-2xl md:text-4xl font-bold text-yellow-600 dark:text-yellow-400 whitespace-nowrap overflow-hidden transition-all duration-1000 border-r-4 border-yellow-500 pr-1 ${textComplete ? 'border-transparent animate-fade-out' : 'animate-typing'}`} style={{
                    width: textComplete ? '100%' : '0%'
                  }}>
                        the future of telecom
                      </div>
                    </div>
                  </div>}
                {/* Orbit rings */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-yellow-300 dark:border-yellow-600 rounded-full ${animationState === 'idle' ? 'animate-[spin_8s_linear_infinite]' : 'opacity-0 transition-opacity duration-500'}`}></div>
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-yellow-300 dark:border-yellow-600 rounded-full ${animationState === 'idle' ? 'animate-[spin_5s_linear_infinite]' : 'opacity-0 transition-opacity duration-500'}`}></div>
                {/* Rocket/Plane container */}
                <div ref={rocketRef} onClick={handleRocketClick} className={`absolute cursor-pointer transition-all duration-1000 ease-in-out z-10
                    ${animationState === 'idle' ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' : ''}
                    ${animationState === 'takeoff' ? 'top-0 -translate-y-full left-1/2 -translate-x-1/2 scale-75' : ''}
                    ${animationState === 'returning' ? 'top-0 -translate-y-full left-full translate-x-full scale-75 rotate-180' : ''}
                    ${animationState === 'landing' ? 'top-3/4 left-1/2 -translate-x-1/2 scale-100 rotate-180' : ''}
                  `}>
                  {/* Glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-yellow-500/30 to-yellow-300/30 dark:from-yellow-500/30 dark:to-yellow-300/30 rounded-full blur-xl transition-all duration-500 ${rocketActive ? 'scale-125 opacity-80' : 'scale-100 opacity-30'}`}></div>
                  {/* Rocket/Plane body */}
                  <div className={`bg-white dark:bg-slate-800 w-32 h-32 rounded-full shadow-lg flex items-center justify-center z-10 transition-all duration-300 ${rocketActive ? 'shadow-yellow-400/50 dark:shadow-yellow-500/50 shadow-2xl scale-110' : ''}`}>
                    {isPlane ? <Plane size={64} className={`text-yellow-500 dark:text-yellow-400 transition-all duration-700`} /> : <Rocket size={64} className={`text-yellow-500 dark:text-yellow-400 transform -rotate-45 transition-all duration-700 ${rocketActive && animationState === 'idle' ? 'translate-y-[-8px] rotate-[-30deg]' : ''}`} />}
                  </div>
                  {/* Floating data particles */}
                  <div className={`absolute top-0 right-10 w-8 h-8 bg-yellow-500 rounded-full shadow-lg transition-all duration-500 ${animationState !== 'idle' ? 'opacity-0' : rocketActive ? 'animate-bounce' : 'animate-pulse'}`}></div>
                  <div className={`absolute bottom-10 left-5 w-6 h-6 bg-yellow-400 rounded-full shadow-lg transition-all duration-500 ${animationState !== 'idle' ? 'opacity-0' : rocketActive ? 'animate-bounce' : 'animate-pulse'}`}></div>
                  <div className={`absolute top-1/3 left-0 w-5 h-5 bg-yellow-300 rounded-full shadow-lg transition-all duration-500 ${animationState !== 'idle' ? 'opacity-0' : rocketActive ? 'animate-bounce' : 'animate-pulse'}`}></div>
                  {/* Rocket/Plane boost effect */}
                  {(rocketActive || animationState !== 'idle') && <>
                      <div className={`absolute ${isPlane ? 'top-1/3' : 'bottom-1/3'} left-1/2 -translate-x-1/2 w-4 h-16 bg-gradient-to-t from-yellow-500 to-transparent rounded-full blur-sm animate-pulse`}></div>
                      <div className={`absolute ${isPlane ? 'top-1/3' : 'bottom-1/3'} left-1/2 -translate-x-1/2 w-8 h-8 bg-yellow-400 rounded-full blur-md opacity-70 animate-ping`}></div>
                    </>}
                </div>
              </div>
              {/* Interactive hint */}
              {animationState === 'idle' && <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-sm text-slate-500 dark:text-slate-400 animate-pulse">
                  Click on the rocket for takeoff!
                </p>}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;