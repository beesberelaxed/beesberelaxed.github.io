
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Do you offer free quotes?",
      answer: "Yes, absolutely. We provide free site visits and written estimates for all potential jobs in Oxshott, Cobham, Esher, and surrounding areas. There is no obligation to proceed."
    },
    {
      question: "How long does a typical garden fence installation take?",
      answer: "Most standard garden fencing projects are completed within 1-2 days, depending on the length of the boundary and site conditions. We always aim to secure your property as quickly as possible."
    },
    {
      question: "Do you take the old fencing away?",
      answer: "Yes, we are fully licensed waste carriers. We will remove and responsibly dispose of all old timber, concrete, and debris, leaving your garden tidy."
    },
    {
      question: "What types of fencing do you install?",
      answer: "We specialise in Closeboard (Feather Edge), Lap Panels, Picket, Trellis, and Post & Rail. We also install security fencing like Palisade and Chain Link for commercial properties."
    },
    {
      question: "Do you offer a warranty on your work?",
      answer: "Yes, all our workmanship is guaranteed. Additionally, we use high-quality pressure-treated timber that typically comes with a manufacturer's guarantee against rot."
    },
    {
      question: "What makes your KT11 service unique?",
      answer: "As a local family business led by Mark & Kate, we focus exclusively on fencing boundaries. This specialisation ensures every fence is installed to Oxshott's high standards with direct owner oversight."
    }
  ];

  return (
    <section className="py-20 bg-slate-50" id="faq">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-brand-100 text-brand-700 rounded-3xl mb-6 shadow-sm">
            <HelpCircle size={32} />
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-slate-900 mb-6">
            Frequently <span className="text-brand-600">Asked</span>
          </h2>
          <p className="text-slate-600 font-medium italic">
            "Everything you need to know about our local fencing craft."
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
            >
              <button
                className="w-full flex items-center justify-between p-8 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-serif font-black text-slate-900 text-xl pr-6">{faq.question}</span>
                <div className={`p-2 rounded-full transition-all ${openIndex === index ? 'bg-brand-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              
              <div 
                className={`px-8 overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100 pb-8' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-slate-600 leading-relaxed text-lg font-light">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
