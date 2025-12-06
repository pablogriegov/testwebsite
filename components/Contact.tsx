
import React, { useState } from 'react';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent. We will respond shortly.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-black text-white py-20 lg:py-32 px-6 lg:px-12 border-t border-white/5 relative">
        
      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
            <h2 className="font-display text-4xl md:text-5xl lg:text-7xl font-light uppercase tracking-tighter mb-4 lg:mb-6">
                Get in Touch
            </h2>
            <p className="text-gray-500 font-sans font-light text-xs lg:text-sm max-w-md uppercase tracking-wide">
                New Mexico Based // Available Worldwide
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
            {/* Info */}
            <div className="lg:col-span-4 space-y-10 lg:space-y-12 text-center lg:text-left pt-0 lg:pt-4">
                <div>
                    <h4 className="font-sans text-[10px] text-gray-500 uppercase tracking-widest mb-4 font-bold">Contact</h4>
                    <p className="text-lg lg:text-xl font-display uppercase tracking-wide">paul@paulgriegophoto.com</p>
                    <p className="text-lg lg:text-xl font-display uppercase tracking-wide mt-2">+1 (505) 555-0123</p>
                </div>
                
                <div>
                    <h4 className="font-sans text-[10px] text-gray-500 uppercase tracking-widest mb-4 font-bold">Studio</h4>
                    <p className="text-gray-300 font-light text-sm leading-relaxed">
                        Albuquerque, New Mexico<br/>
                        By Appointment Only
                    </p>
                </div>

                <div>
                    <h4 className="font-sans text-[10px] text-gray-500 uppercase tracking-widest mb-4 font-bold">Connect</h4>
                    <div className="flex flex-col space-y-2 lg:items-start items-center">
                        <a href="#" className="text-sm font-sans hover:text-white text-gray-400 transition-colors border-b border-transparent hover:border-white pb-1">Instagram</a>
                        <a href="#" className="text-sm font-sans hover:text-white text-gray-400 transition-colors border-b border-transparent hover:border-white pb-1">LinkedIn</a>
                    </div>
                </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-8">
                <form onSubmit={handleSubmit} className="space-y-10 lg:space-y-12">
                    <div className="relative">
                        <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-transparent border-b border-white/10 py-3 lg:py-4 text-lg lg:text-xl font-display font-light uppercase text-white placeholder-white/20 focus:outline-none focus:border-white transition-all rounded-none"
                        placeholder="Name"
                        required
                        />
                    </div>
                    
                    <div className="relative">
                        <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-transparent border-b border-white/10 py-3 lg:py-4 text-lg lg:text-xl font-display font-light uppercase text-white placeholder-white/20 focus:outline-none focus:border-white transition-all rounded-none"
                        placeholder="Email"
                        required
                        />
                    </div>
                    
                    <div className="relative">
                        <textarea 
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-transparent border-b border-white/10 py-3 lg:py-4 text-lg lg:text-xl font-display font-light uppercase text-white placeholder-white/20 focus:outline-none focus:border-white transition-all resize-none rounded-none"
                        placeholder="Message"
                        required
                        />
                    </div>

                    <div className="flex justify-center lg:justify-end">
                        <button type="submit" className="group flex items-center space-x-4 px-8 py-4 bg-white text-black hover:bg-gray-200 transition-colors w-full lg:w-auto justify-center">
                            <span className="font-sans text-xs uppercase tracking-[0.2em] font-medium">Send Request</span>
                            <Send className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </form>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
