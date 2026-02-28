
import React, { useState } from 'react';
import { Phone, Mail, CheckCircle, ArrowRight, Smartphone } from 'lucide-react';

interface ContactSectionProps {
  onLeadCapture?: (data: { name: string, phone: string, email: string, service: string, details: string }) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onLeadCapture }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    details: '',
    website: '' // Honeypot field
  });



  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    details: ''
  });

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone: string) => {
    const cleanPhone = phone.replace(/[\s-]/g, '');
    return cleanPhone.length >= 10 && cleanPhone.length <= 13 && /^\d+$/.test(cleanPhone.replace('+', ''));
  };



  const validateField = (name: string, value: string) => {
    let error = '';
    if (name === 'email' && value && !validateEmail(value)) {
      error = 'Please enter a valid email address.';
    }
    if (name === 'phone') {
      if (!value) error = 'Phone number is required.';
      else if (!validatePhone(value)) error = 'Please enter a valid UK phone number.';
    }
    if (name === 'name' && !value.trim()) {
      error = 'Name is required.';
    }
    if (name === 'service' && !value) {
      error = 'Please select a service.';
    }
    if (name === 'details' && !value.trim()) {
      error = 'Please provide some project details.';
    }

    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (name === 'name' || name === 'phone' || name === 'email' || name === 'service' || name === 'details') {
      validateField(name, value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Spam check
    if (formData.website) {
      console.log("Spam detected");
      return;
    }

    validateField('name', formData.name);
    validateField('phone', formData.phone);
    validateField('service', formData.service);
    validateField('details', formData.details);
    if (formData.email) validateField('email', formData.email);

    if (!errors.name && !errors.phone && !errors.email && !errors.service && !errors.details && 
        formData.name && formData.phone && formData.service && formData.details) {
      if (onLeadCapture) {
        onLeadCapture(formData);
      }
      alert('Success! Your enquiry has been securely received by Mark & Kate. We will review your project details and contact you within 24 hours.');
      setFormData({ name: '', phone: '', email: '', service: '', details: '' });

    }
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -skew-x-12 transform translate-x-32 -z-10 hidden lg:block"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Information */}
          <div className="lg:col-span-5 pt-8">
            <span className="text-brand-600 font-bold tracking-wider uppercase text-sm">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 mt-2">
              Ready to Secure Your Property?
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Whether you need a simple fence repair or a complete perimeter installation, our Oxshott team is ready to help. Get a fast, no-obligation estimate today.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-5 group cursor-pointer" onClick={() => window.location.href = 'tel:01372803159'}>
                <div className="bg-brand-100 p-4 rounded-2xl text-brand-700 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-brand-600 transition-colors">Office</h3>
                  <a href="tel:01372803159" className="text-xl font-serif font-bold text-brand-700 group-hover:text-brand-900 transition-colors block mt-1">01372 803159</a>
                </div>
              </div>

              <div className="flex items-start gap-5 group cursor-pointer" onClick={() => window.location.href = 'tel:07305665690'}>
                <div className="bg-brand-100 p-4 rounded-2xl text-brand-700 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                  <Smartphone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-brand-600 transition-colors">Mobile</h3>
                  <a href="tel:07305665690" className="text-xl font-serif font-bold text-brand-700 group-hover:text-brand-900 transition-colors block mt-1">07305 665690</a>
                </div>
              </div>

              <div className="flex items-start gap-5 group cursor-pointer" onClick={() => window.location.href = 'mailto:info@oxshottfencing.co.uk'}>
                <div className="bg-brand-100 p-4 rounded-2xl text-brand-700 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-brand-600 transition-colors">Email Enquiries</h3>
                  <a href="mailto:info@oxshottfencing.co.uk" className="text-lg text-slate-600 group-hover:text-brand-900 transition-colors block mt-1 lowercase">info@oxshottfencing.co.uk</a>
                </div>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 mt-4 shadow-sm">
                <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <CheckCircle size={18} className="text-brand-600" />
                  Why Contact the Specialists?
                </h4>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li>• Free site surveys & written estimates</li>
                  <li>• Expert advice on fencing materials & styles</li>
                  <li>• No pressure sales, just honest local estimates</li>
                </ul>
              </div>

              <div className="mt-8">
                <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  Our Location
                </h4>
                <div className="aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative group/map">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19934.33125633878!2d-0.3791242!3d51.32833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4875df0b2c15923b%3A0x86749961622080!2sBlundel%20Ln%2C%20Oxshott%2C%20Leatherhead!5e0!3m2!1sen!2suk!4v1690000000000!5m2!1sen!2suk" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, minHeight: '250px' }} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full object-cover"
                  ></iframe>
                  <a href="https://www.google.com/maps/place/Blundel+Ln,+Oxshott,+Leatherhead/@51.32833,-0.36667,15z" target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10 bg-transparent" aria-label="View Blundel Lane, Oxshott on Google Maps"></a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 mt-8 lg:mt-0">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-400 to-brand-700"></div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-2 uppercase tracking-tighter">Request a Specialist Survey</h3>
              <p className="text-slate-500 mb-8 font-medium">Fill in the form below and Mark & Kate will get back to you shortly.</p>

              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest" htmlFor="name">Full Name *</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        
                        className={`w-full px-5 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all ${errors.name ? 'border-red-500' : 'border-slate-200'}`}
                        placeholder="Your Name" 
                        required 
                      />
                      {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name}</span>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest" htmlFor="phone">Phone Number *</label>
                    <div className="relative">
                      <input 
                        type="tel" 
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        
                        className={`w-full px-5 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all ${errors.phone ? 'border-red-500' : 'border-slate-200'}`}
                        placeholder="UK Phone Number" 
                        required 
                      />
                      {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone}</span>}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest" htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      
                      className={`w-full px-5 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all ${errors.email ? 'border-red-500' : 'border-slate-200'}`}
                      placeholder="email@example.co.uk"
                    />
                    {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email}</span>}
                  </div>
                  
                  {/* Honeypot Field - Hidden from users */}
                  <div className="hidden">
                    <label htmlFor="website">Website</label>
                    <input 
                      type="text" 
                      id="website" 
                      name="website" 
                      value={formData.website || ''} 
                      onChange={handleChange} 
                      tabIndex={-1} 
                      autoComplete="off"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest" htmlFor="service">Fencing Requirement</label>
                    <select 
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full px-5 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all text-slate-700 font-medium ${errors.service ? 'border-red-500' : 'border-slate-200'}`}
                    >
                      <option value="">Select a requirement...</option>
                      <option value="Luxury Fencing">Luxury Fencing (Cedar/Contemporary)</option>
                      <option value="Closeboard">Standard Closeboard Fencing</option>
                      <option value="Security">Security Perimeter Fencing</option>
                      <option value="Repair">Boundary Repair / Storm Damage</option>
                    </select>
                    {errors.service && <span className="text-red-500 text-xs mt-1">{errors.service}</span>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest" htmlFor="details">Project Details</label>
                  <textarea 
                    id="details"
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    rows={4} 
                    className={`w-full px-5 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all ${errors.details ? 'border-red-500' : 'border-slate-200'}`} 
                    placeholder="Tell us about your boundary requirements..."
                  ></textarea>
                  {errors.details && <span className="text-red-500 text-xs mt-1">{errors.details}</span>}
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-brand-900 hover:bg-brand-800 text-white font-black py-5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                >
                  <span>Submit Specialist Request</span>
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
