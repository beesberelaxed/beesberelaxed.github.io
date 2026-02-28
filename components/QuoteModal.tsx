
import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

interface QuoteModalProps {
  onClose: () => void;
  onLeadCapture?: (data: { name: string, phone: string, postcode: string, service: string }) => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ onClose, onLeadCapture }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    postcode: '',
    service: 'General Enquiry',
    website: '' // Honeypot field
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Spam check
    if (formData.website) {
      console.log("Spam detected");
      onClose();
      return;
    }

    if (onLeadCapture) {
      onLeadCapture(formData);
    }
    alert('Thank you! Mark & Kate have received your request. We will be in touch shortly to discuss your quote.');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 relative border border-white/20">
        
        <div className="bg-brand-600 p-6 pb-8 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors text-white/80 hover:text-white"
          >
            <X size={24} />
          </button>
          <h3 className="text-2xl font-serif font-bold mb-1">Fast Quote Request</h3>
          <p className="text-brand-100 text-sm">Fill in your details and we'll call you back.</p>
        </div>
        
        <div className="p-8 pt-6 -mt-4 bg-white rounded-t-3xl relative">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Name</label>
              <input 
                autoFocus 
                type="text" 
                required 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all" 
                placeholder="Your Name" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Phone Number</label>
              <input 
                type="tel" 
                required 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all" 
                placeholder="07700 900000" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Postcode</label>
              <input 
                type="text" 
                value={formData.postcode}
                onChange={e => setFormData({...formData, postcode: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all" 
                placeholder="e.g. KT11" 
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Service Needed</label>
              <select 
                value={formData.service}
                onChange={e => setFormData({...formData, service: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all appearance-none"
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="New Fencing">New Fencing</option>
                <option value="Fence Repair">Fence Repair</option>
                <option value="Gates">Gates</option>
                <option value="Decking">Decking</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
            
            {/* Honeypot Field */}
            <div className="hidden">
               <input 
                 type="text" 
                 name="website" 
                 value={formData.website} 
                 onChange={e => setFormData({...formData, website: e.target.value})} 
                 tabIndex={-1} 
                 autoComplete="off"
               />
            </div>
            
            <button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all mt-4 flex items-center justify-center gap-2 group">
              <span>Submit Request</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          <p className="text-xs text-center text-slate-400 mt-6 italic">
            "Experienced Specialist Fencing Services."
          </p>
        </div>
      </div>
    </div>
  );
};
