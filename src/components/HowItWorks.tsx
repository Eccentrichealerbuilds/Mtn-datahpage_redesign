import React, { useState } from 'react';
import { Search, ShoppingCart, CreditCard, Rocket, Satellite, Wifi } from 'lucide-react';
const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const steps = [{
    icon: <Search className="text-white w-6 h-6" />,
    title: '1. Select Bundle',
    description: 'Choose from our wide range of next-gen data plans'
  }, {
    icon: <ShoppingCart className="text-white w-6 h-6" />,
    title: '2. Add To Cart',
    description: 'Click "Buy Now" to add your selected bundle to cart'
  }, {
    icon: <CreditCard className="text-white w-6 h-6" />,
    title: '3. Checkout',
    description: 'Complete payment and your data will be activated instantly'
  }];
  return <section className="relative mb-16 py-12" data-aos="fade-up">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-32 h-32 bg-yellow-400 dark:bg-yellow-500 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-yellow-300 dark:bg-yellow-600 rounded-full filter blur-3xl opacity-20"></div>
      </div>
      <div className="relative bg-white/70 dark:bg-slate-800/70 backdrop-blur-md rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-xl">
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-yellow-500 dark:bg-yellow-500 text-white rounded-full w-20 h-20 flex items-center justify-center shadow-lg animate-pulse-slow">
          <Rocket size={32} />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 mt-6 text-slate-800 dark:text-slate-200">
          How To Get Connected
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => <div className="text-center relative" key={index} data-aos="fade-up" data-aos-delay={index * 100} onMouseEnter={() => setActiveStep(index)} onMouseLeave={() => setActiveStep(null)}>
              {index < steps.length - 1 && <div className={`hidden md:block absolute top-8 left-full w-full h-0.5 transition-colors duration-300 ${activeStep === index || activeStep === index + 1 ? 'bg-gradient-to-r from-yellow-500 to-yellow-300' : 'bg-slate-200 dark:bg-slate-700'} transform -translate-x-1/2`}></div>}
              <div className={`${activeStep === index ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 scale-110' : 'bg-gradient-to-br from-yellow-500 to-yellow-300'} dark:from-yellow-400 dark:to-yellow-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-yellow-500/20 dark:shadow-yellow-400/20 transition-all duration-300`}>
                {step.icon}
              </div>
              <h3 className="font-bold mb-2 text-slate-800 dark:text-slate-200">
                {step.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
              {/* Interactive element that appears on hover */}
              {activeStep === index && <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-xs animate-fade-in">
                  Click to learn more
                </div>}
            </div>)}
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-xl flex items-center space-x-4 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors cursor-pointer">
            <div className="bg-yellow-100 dark:bg-yellow-900/50 p-3 rounded-lg">
              <Satellite size={24} className="text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <h4 className="font-medium text-slate-800 dark:text-slate-200">
                Global Coverage
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Connect anywhere in the world
              </p>
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-xl flex items-center space-x-4 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors cursor-pointer">
            <div className="bg-yellow-100 dark:bg-yellow-900/50 p-3 rounded-lg">
              <Wifi size={24} className="text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <h4 className="font-medium text-slate-800 dark:text-slate-200">
                5G Ready
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Ultra-fast next-gen speeds
              </p>
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-xl flex items-center space-x-4 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors cursor-pointer">
            <div className="bg-yellow-100 dark:bg-yellow-900/50 p-3 rounded-lg">
              <Rocket size={24} className="text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <h4 className="font-medium text-slate-800 dark:text-slate-200">
                Instant Activation
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No waiting, immediate access
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default HowItWorks;