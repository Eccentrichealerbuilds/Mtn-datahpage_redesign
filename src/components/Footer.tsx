import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Smartphone, Rocket, Mail, Phone } from 'lucide-react';
const Footer = () => {
  return <footer className="relative bg-slate-900 text-white pt-16 pb-8 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-yellow-500 rounded-full filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-yellow-400 rounded-full filter blur-3xl opacity-10"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-yellow-500 rounded-full opacity-80"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Rocket className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">MTN Nigeria</h3>
                <p className="text-xs text-yellow-400">Everywhere You Go</p>
              </div>
            </div>
            <p className="text-slate-400 mb-6">
              Experience the future of connectivity with MTN's revolutionary
              data plans and cutting-edge network technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-slate-800 hover:bg-yellow-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-slate-800 hover:bg-yellow-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-slate-800 hover:bg-yellow-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-slate-800 hover:bg-yellow-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Products</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  Data Bundles
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  Airtime
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  Business Solutions
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  Global Roaming
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  5G Network
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Company</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  News
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 group-hover:scale-125 transition-transform"></span>
                  Investors
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 group hover:text-yellow-400 transition-colors cursor-pointer">
                <Mail size={18} className="text-yellow-400 mt-0.5 group-hover:animate-bounce" />
                <span className="text-slate-400 group-hover:text-yellow-400 transition-colors">
                  support@mtn.com
                </span>
              </li>
              <li className="flex items-start space-x-3 group hover:text-yellow-400 transition-colors cursor-pointer">
                <Phone size={18} className="text-yellow-400 mt-0.5 group-hover:animate-bounce" />
                <span className="text-slate-400 group-hover:text-yellow-400 transition-colors">
                  +234 800 MTN DATA
                </span>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-slate-400 mb-3">Download Our App</p>
              <div className="flex flex-wrap gap-3">
                <a href="#" className="bg-slate-800 hover:bg-yellow-700 px-4 py-2 rounded-xl flex items-center space-x-2 transition-colors group">
                  <Smartphone size={18} className="text-yellow-400 group-hover:animate-bounce" />
                  <div>
                    <div className="text-xs">Download on</div>
                    <div className="text-sm font-medium">App Store</div>
                  </div>
                </a>
                <a href="#" className="bg-slate-800 hover:bg-yellow-700 px-4 py-2 rounded-xl flex items-center space-x-2 transition-colors group">
                  <Smartphone size={18} className="text-yellow-400 group-hover:animate-bounce" />
                  <div>
                    <div className="text-xs">Get it on</div>
                    <div className="text-sm font-medium">Play Store</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>
            © 2023 MTN Nigeria. All rights reserved. |{' '}
            <a href="#" className="hover:text-yellow-400 transition">
              Privacy Policy
            </a>{' '}
            |{' '}
            <a href="#" className="hover:text-yellow-400 transition">
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;