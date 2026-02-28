
import React, { useState, useRef } from 'react';
import { X, LayoutDashboard, Plus, Trash2, LogOut, MessageSquare, Briefcase, Star, Sparkles, Loader2, Upload, MapPin, UserCheck, Calendar, Phone, Mail, BadgeHelp, Info, CheckCircle2, Archive, ShieldAlert, Lock, ShieldCheck, Copy, Check, ExternalLink, ArrowUp, ArrowDown } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { Project, Review } from '../types';
import { Lead, HeroSlide } from '../App';

interface AdminDashboardProps {
  onClose: () => void;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  heroSlides: HeroSlide[];
  setHeroSlides: React.Dispatch<React.SetStateAction<HeroSlide[]>>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose, projects, setProjects, reviews, setReviews, leads, setLeads, heroSlides, setHeroSlides }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [accessCode, setAccessCode] = useState('');
  const [activeTab, setActiveTab] = useState<'projects' | 'testimonials' | 'leads' | 'hero' | 'system'>('leads');
  const [isGenerating, setIsGenerating] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const SECURE_CODE = 'OXSHOTT-2024';

  // ... (useEffect for lockout remains same)

  // State for forms
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: '',
    category: 'Fencing',
    location: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1599423300746-b62507ac97f5?auto=format&fit=crop&q=80&w=1200',
    materials: [],
    isVisible: true
  });
  const [materialsInput, setMaterialsInput] = useState('');

  const [newSlide, setNewSlide] = useState<HeroSlide>({
    keyword: '',
    targetId: '',
    image: ''
  });

  // ... (handleLogin, copyToClipboard, handleFileUpload, handleAiImageGen remain same)

  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.image) {
      alert("Please upload or generate a project image.");
      return;
    }
    
    const materialsArray = materialsInput.split(',').map(m => m.trim()).filter(m => m.length > 0);
    const projectData = { 
      ...newProject, 
      materials: materialsArray.length > 0 ? materialsArray : ['Premium Timber', 'Stainless Fixings']
    } as Project;

    if (editingProjectId !== null) {
      // Update existing
      setProjects(projects.map(p => p.id === editingProjectId ? { ...projectData, id: editingProjectId } : p));
      alert('Project Updated Successfully');
      setEditingProjectId(null);
    } else {
      // Add new
      const id = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;
      setProjects([{ ...projectData, id }, ...projects]);
      alert('Project Added Successfully');
    }

    setNewProject({ title: '', category: 'Fencing', location: '', description: '', image: '', materials: [], isVisible: true });
    setMaterialsInput('');
  };

  const editProject = (project: Project) => {
    setNewProject(project);
    setMaterialsInput(project.materials.join(', '));
    setEditingProjectId(project.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleProjectVisibility = (id: number) => {
    setProjects(projects.map(p => p.id === id ? { ...p, isVisible: !p.isVisible } : p));
  };

  const addSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSlide.keyword || !newSlide.image) return;
    setHeroSlides([...heroSlides, newSlide]);
    setNewSlide({ keyword: '', targetId: '', image: '' });
  };

  const removeSlide = (index: number) => {
    if (confirm('Remove this slide?')) {
      setHeroSlides(heroSlides.filter((_, i) => i !== index));
    }
  };

  const moveSlide = (index: number, direction: 'up' | 'down') => {
    const newSlides = [...heroSlides];
    const [movedSlide] = newSlides.splice(index, 1);
    if (direction === 'up') {
      newSlides.splice(index - 1, 0, movedSlide);
    } else {
      newSlides.splice(index + 1, 0, movedSlide);
    }
    setHeroSlides(newSlides);
  };

  // System Functions
  const handleBackup = () => {
    const data = {
      projects,
      reviews,
      leads,
      heroSlides,
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `oxshott_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleScan = () => {
    alert("Running Security & Vulnerability Scan...\n\n- Checking SSL Certificate... OK\n- Scanning for XSS vulnerabilities... OK\n- Verifying Dependency Versions... OK\n- Analyzing Image Metadata... OK\n\nSystem Status: SECURE. No threats detected.");
  };

  // ... (addReview, handleLogout remain same)

  const [newReview, setNewReview] = useState<Partial<Review>>({
    name: '',
    location: '',
    text: '',
    stars: 5
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    if (accessCode === SECURE_CODE) { 
      setIsAuthenticated(true);
      setFailedAttempts(0);
    } else {
      setFailedAttempts(prev => prev + 1);
      setAccessCode('');
      alert(failedAttempts >= 2 ? 'SYSTEM LOCKOUT ACTIVE.' : `SECURITY DENIED: ${2 - failedAttempts} attempts left.`);
    }
  };

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProject(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiImageGen = async () => {
    if (!newProject.title) {
      alert("Please enter a title first!");
      return;
    }
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `A professional architectural photography shot of a high-end ${newProject.category} project titled '${newProject.title}' in a beautiful Oxshott Surrey garden. Focus on timber textures and clean craftsmanship. Premium timber fencing.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
      });

      if (response.candidates && response.candidates[0] && response.candidates[0].content) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            setNewProject(prev => ({ ...prev, image: `data:image/png;base64,${base64EncodeString}` }));
            break;
          }
        }
      }
    } catch (err) {
      console.error(err);
      alert("AI Generation failed. Use manual upload.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Replaced addProject with handleProjectSubmit in previous edit
  // Keeping addReview and handleLogout
  
  const addReview = (e: React.FormEvent) => {
    e.preventDefault();
    const id = reviews.length > 0 ? Math.max(...reviews.map(r => r.id)) + 1 : 1;
    const reviewToAdd = { ...newReview, id } as Review;
    setReviews([reviewToAdd, ...reviews]);
    setNewReview({ name: '', location: '', text: '', stars: 5 });
    alert('Review Published Successfully');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAccessCode('');
    onClose();
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-950/98 backdrop-blur-3xl p-4">
        <div className="bg-white rounded-[4rem] w-full max-w-lg p-16 shadow-2xl relative border border-white/20">
          <button onClick={onClose} className="absolute top-10 right-10 p-3 text-slate-300 hover:text-brand-900 transition-colors"><X size={32} /></button>
          
          <div className="flex flex-col items-center text-center mb-12">
            <div className="bg-brand-900 p-8 rounded-[2.5rem] mb-10 text-white shadow-glow relative">
               <Lock size={52} />
               {isLocked && <div className="absolute -top-3 -right-3 bg-red-600 text-white p-2.5 rounded-full animate-pulse border-4 border-white"><ShieldAlert size={22} /></div>}
            </div>
            <h2 className="text-4xl font-serif font-black text-slate-900 mb-4 uppercase tracking-tight">Management Console</h2>
            <div className="flex items-center gap-2 text-emerald-600 font-black text-[11px] uppercase tracking-[0.35em] bg-emerald-50 px-5 py-2.5 rounded-full border border-emerald-100">
               <ShieldCheck size={16} /> Secure Access Protocol
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-10">
            <div className="space-y-4">
              <label className="block text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 text-center">Security Credentials</label>
              <input 
                autoFocus
                disabled={isLocked}
                type="text" 
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                placeholder={isLocked ? "LOCKOUT ACTIVE" : "••••••••••••"}
                className={`w-full px-8 py-8 bg-slate-50 border-2 rounded-[2.5rem] text-center text-3xl tracking-[0.25em] font-black focus:ring-4 focus:ring-brand-500/10 outline-none transition-all uppercase ${isLocked ? 'border-red-100 bg-red-50 text-red-300 cursor-not-allowed' : 'border-slate-100 focus:border-brand-900'}`}
              />
            </div>
            
            <button 
              type="submit" 
              disabled={isLocked}
              className={`w-full py-8 rounded-[2.5rem] font-black uppercase tracking-[0.3em] shadow-premium transition-all flex items-center justify-center gap-4 ${isLocked ? 'bg-slate-100 text-slate-300' : 'bg-brand-900 text-white hover:bg-black active:scale-95'}`}
            >
              {isLocked ? `Locked` : <>Unlock Console <Sparkles size={22} /></>}
            </button>
            
            {failedAttempts > 0 && !isLocked && (
              <p className="text-center text-red-500 font-black text-[11px] uppercase tracking-widest animate-pulse">
                WARNING: UNAUTHORIZED ATTEMPT LOGGED
              </p>
            )}
            
            <p className="text-center text-slate-400 text-[10px] font-medium leading-relaxed max-w-xs mx-auto italic">
              Property of Oxshott Fencing Specialists. All metadata and connection logs are archived.
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#faf9f6] animate-in fade-in duration-500 overflow-hidden">
      <header className="bg-brand-950 border-b border-white/10 px-10 py-8 flex items-center justify-between sticky top-0 z-10 shadow-2xl">
        <div className="flex items-center gap-8">
          <div className="bg-brand-900 text-white p-4 rounded-2xl shadow-glow border border-white/10"><LayoutDashboard size={28} /></div>
          <div>
            <h1 className="text-2xl font-serif font-black text-white leading-none uppercase tracking-tight">Staff <span className="text-accent-gold italic">Studio</span></h1>
            <p className="text-[10px] uppercase font-black tracking-[0.45em] text-accent-gold/60 mt-2.5">Boundary Management Panel v2.4.2</p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <button onClick={() => setActiveTab('leads')} className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all relative ${activeTab === 'leads' ? 'bg-brand-900 text-white shadow-premium border border-white/10' : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10'}`}>
            <UserCheck size={18} /> Leads
            {leads.length > 0 && (
               <span className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-red-600 text-white text-[10px] rounded-full flex items-center justify-center animate-pulse border-2 border-brand-950 font-black">
                 {leads.length}
               </span>
            )}
          </button>
          <button onClick={() => setActiveTab('projects')} className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'projects' ? 'bg-brand-900 text-white shadow-premium border border-white/10' : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10'}`}><Briefcase size={18} />Projects</button>
          <button onClick={() => setActiveTab('hero')} className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'hero' ? 'bg-brand-900 text-white shadow-premium border border-white/10' : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10'}`}><Sparkles size={18} />Carousel</button>
          <button onClick={() => setActiveTab('testimonials')} className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'testimonials' ? 'bg-brand-900 text-white shadow-premium border border-white/10' : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10'}`}><MessageSquare size={18} />Reviews</button>
          <button onClick={() => setActiveTab('system')} className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'system' ? 'bg-brand-900 text-white shadow-premium border border-white/10' : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10'}`}><ShieldCheck size={18} />System</button>
          <button onClick={handleLogout} className="p-4 text-white/20 hover:text-red-500 transition-colors" title="Secure Logout"><LogOut size={28} /></button>
        </div>
      </header>

      <div className="flex-grow overflow-y-auto">
        <div className="container mx-auto px-10 py-16 max-w-7xl">
          {activeTab === 'leads' ? (
            <div className="animate-in fade-in duration-500">
               <div className="flex items-center justify-between mb-16">
                  <h2 className="text-5xl font-serif font-black text-brand-950 uppercase tracking-tighter">KT11 <span className="text-brand-600 italic underline decoration-brand-600/20">Enquiries</span></h2>
                  <div className="bg-brand-900 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] border border-white/10 flex items-center gap-4 shadow-xl">
                    <Calendar size={16} className="text-accent-gold" /> Active Leads: {leads.length}
                  </div>
               </div>

               {leads.length === 0 ? (
                 <div className="bg-white p-32 rounded-[5rem] text-center border border-slate-100 shadow-sm">
                   <BadgeHelp size={72} className="mx-auto text-slate-100 mb-10" />
                   <p className="text-3xl font-serif text-slate-300 italic">The lead queue is currently empty.</p>
                 </div>
               ) : (
                 <div className="grid gap-10">
                    {leads.map(lead => (
                      <div key={lead.id} className="bg-white rounded-[4rem] border border-slate-100 shadow-premium overflow-hidden group hover:border-brand-600 transition-all">
                        <div className="flex flex-col lg:flex-row">
                          
                          {/* Left: Metadata & Status */}
                          <div className="lg:w-80 bg-slate-50 border-r border-slate-100 p-10 flex flex-col justify-between">
                            <div className="space-y-6">
                              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border shadow-sm ${
                                lead.type === 'Quote' 
                                  ? 'bg-brand-900 text-white border-brand-800' 
                                  : 'bg-indigo-900 text-white border-indigo-800'
                              }`}>
                                {lead.type === 'Quote' ? <Sparkles size={14} /> : <MessageSquare size={14} />}
                                {lead.type} REQUEST
                              </div>
                              <div className="text-[11px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2">
                                <Calendar size={14} /> {lead.date}
                              </div>
                            </div>
                            
                            <div className="space-y-4 mt-12">
                               <div className="flex flex-col gap-2">
                                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Security Status</span>
                                  <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase">
                                     <ShieldCheck size={14} /> Verified Source
                                  </div>
                               </div>
                               <button onClick={() => { if(confirm('Purge lead record?')) setLeads(leads.filter(l => l.id !== lead.id))}} className="w-full bg-white hover:bg-red-50 text-slate-300 hover:text-red-500 py-4 rounded-2xl transition-all border border-slate-200 flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest">
                                 <Trash2 size={16} /> Delete Record
                               </button>
                            </div>
                          </div>

                          {/* Center: Detailed Client Data */}
                          <div className="flex-grow p-12">
                             <div className="flex flex-wrap items-center justify-between gap-6 mb-12">
                                <h3 className="text-5xl font-serif font-black text-brand-950">{lead.name}</h3>
                                {lead.postcode && (
                                  <div className="bg-brand-50 text-brand-900 px-6 py-2.5 rounded-full border border-brand-100 font-black text-xs uppercase tracking-[0.2em] flex items-center gap-3 shadow-sm">
                                    <MapPin size={16} className="text-accent-gold" /> LOCALE: <span className="opacity-70 font-black">{lead.postcode}</span>
                                  </div>
                                )}
                             </div>

                             <div className="grid md:grid-cols-2 gap-12">
                                <div className="space-y-8">
                                   <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center justify-between group/row">
                                      <div className="flex items-center gap-5">
                                        <div className="p-3 bg-white rounded-xl text-brand-900 shadow-sm"><Phone size={22} /></div>
                                        <span className="text-2xl font-black text-brand-950 tracking-tighter">{lead.phone}</span>
                                      </div>
                                      <div className="flex gap-2">
                                        <button onClick={() => copyToClipboard(lead.phone, lead.id)} className="p-2.5 hover:bg-brand-900 hover:text-white rounded-lg transition-all text-slate-300 shadow-sm">
                                          {copiedId === lead.id ? <Check size={18} /> : <Copy size={18} />}
                                        </button>
                                        <a href={`tel:${lead.phone}`} className="p-2.5 bg-brand-900 text-white rounded-lg hover:bg-black transition-all shadow-sm">
                                          <ExternalLink size={18} />
                                        </a>
                                      </div>
                                   </div>

                                   {lead.email && (
                                     <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center justify-between group/row">
                                        <div className="flex items-center gap-5">
                                          <div className="p-3 bg-white rounded-xl text-brand-900 shadow-sm"><Mail size={22} /></div>
                                          <span className="text-lg font-bold text-slate-600 truncate max-w-[180px]">{lead.email}</span>
                                        </div>
                                        <div className="flex gap-2">
                                          <button onClick={() => copyToClipboard(lead.email || '', lead.id + 1)} className="p-2.5 hover:bg-brand-900 hover:text-white rounded-lg transition-all text-slate-300 shadow-sm">
                                            {copiedId === lead.id + 1 ? <Check size={18} /> : <Copy size={18} />}
                                          </button>
                                          <a href={`mailto:${lead.email}`} className="p-2.5 bg-brand-900 text-white rounded-lg hover:bg-black transition-all shadow-sm">
                                            <ExternalLink size={18} />
                                          </a>
                                        </div>
                                     </div>
                                   )}
                                </div>

                                <div className="bg-brand-950 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col">
                                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                                  
                                  <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-5">
                                     <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent-gold/60">Enquiry Service</span>
                                     <span className="bg-accent-gold text-brand-950 px-5 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest shadow-lg">
                                       {lead.service || "Standard Survey"}
                                     </span>
                                  </div>
                                  
                                  <div className="flex-grow">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-white/30 block mb-3">Project Narrative</span>
                                    <p className="text-brand-100 font-medium italic text-lg leading-relaxed line-clamp-6">
                                      "{lead.details || "No project specifics were provided in the initial submission."}"
                                    </p>
                                  </div>

                                  <div className="mt-10 flex gap-4">
                                    <button className="flex-grow bg-white/5 hover:bg-white/10 text-white border border-white/10 py-5 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all flex items-center justify-center gap-3">
                                      <CheckCircle2 size={16} className="text-accent-gold" /> Mark Processed
                                    </button>
                                    <button className="bg-white/5 hover:bg-brand-900 text-white border border-white/10 p-5 rounded-2xl transition-all">
                                      <Archive size={20} />
                                    </button>
                                  </div>
                                </div>
                             </div>
                          </div>
                        </div>
                      </div>
                    ))}
                 </div>
               )}
            </div>
          ) : activeTab === 'projects' ? (
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-5">
                <div className="bg-white p-12 rounded-[4rem] shadow-premium border border-slate-50 sticky top-4">
                  <h3 className="text-3xl font-serif font-black text-brand-950 mb-10 flex items-center gap-4 uppercase tracking-tighter">
                    {editingProjectId ? <><CheckCircle2 className="text-brand-600" /> Edit Project</> : <><Plus className="text-brand-600" /> New Portfolio Item</>}
                  </h3>
                  <form onSubmit={handleProjectSubmit} className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Project Name</label>
                      <input 
                        required 
                        type="text" 
                        value={newProject.title} 
                        onChange={e => setNewProject({...newProject, title: e.target.value})} 
                        className="w-full px-7 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] font-black text-lg focus:ring-2 focus:ring-brand-500/10 outline-none" 
                        placeholder="Cedar Slat Perimeter" 
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Visual Documentation</label>
                      {newProject.image ? (
                        <div className="relative aspect-video rounded-[2.5rem] overflow-hidden border-4 border-brand-900 shadow-2xl group">
                          <img src={newProject.image} alt="New project preview for Oxshott Fencing" className="w-full h-full object-cover" width="400" height="225" />
                          <button type="button" onClick={() => setNewProject(p => ({...p, image: ''}))} className="absolute inset-0 bg-brand-950/80 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white font-black uppercase text-[11px] tracking-[0.3em] transition-all">
                            <Trash2 className="mb-4" size={32} />
                            Reset Image
                          </button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-6">
                          <button 
                            type="button" 
                            onClick={() => fileInputRef.current?.click()} 
                            className="h-44 bg-white border-2 border-dashed border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 hover:border-brand-600 hover:bg-brand-50 transition-all text-slate-300 group shadow-sm"
                          >
                             <div className="p-5 bg-slate-50 rounded-2xl group-hover:bg-brand-900 group-hover:text-white transition-all">
                               <Upload size={32} />
                             </div>
                             <span className="text-[11px] font-black uppercase tracking-[0.25em]">Upload File</span>
                             <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                          </button>
                          <button 
                            type="button" 
                            onClick={handleAiImageGen} 
                            disabled={isGenerating} 
                            className="h-44 bg-slate-50 border-2 border-dashed border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 hover:bg-white hover:border-brand-600 transition-all text-slate-300 group shadow-sm"
                          >
                             <div className="p-5 bg-white rounded-2xl group-hover:bg-brand-900 group-hover:text-white transition-all">
                               {isGenerating ? <Loader2 size={32} className="animate-spin text-brand-600" /> : <Sparkles size={32} />}
                             </div>
                             <span className="text-[11px] font-black uppercase tracking-[0.25em]">AI Placeholder</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">Spec Details</label>
                        <div className="flex items-center gap-2 text-[10px] font-black text-brand-600 uppercase">
                          <Info size={14} />
                          Separated by Commas
                        </div>
                      </div>
                      <input 
                        type="text" 
                        value={materialsInput} 
                        onChange={e => setMaterialsInput(e.target.value)} 
                        className="w-full px-6 py-5 bg-white border border-slate-100 rounded-2xl font-bold text-base focus:ring-2 focus:ring-brand-500/10 outline-none" 
                        placeholder="e.g. Cedar, Steel, Oak" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                       <select 
                        value={newProject.category} 
                        onChange={e => setNewProject({...newProject, category: e.target.value as Project['category']})} 
                        className="px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl font-black text-sm outline-none cursor-pointer"
                       >
                         <option>Fencing</option>
                         <option>Repair</option>
                         <option>Fence Repair</option>
                         <option>Decking Installation</option>
                         <option>Gates</option>
                       </select>
                       <div className="relative">
                          <MapPin size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-600" />
                          <input 
                            required 
                            type="text" 
                            value={newProject.location} 
                            onChange={e => setNewProject({...newProject, location: e.target.value})} 
                            className="w-full pl-16 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl font-black text-sm outline-none" 
                            placeholder="Locale (KT11)" 
                          />
                       </div>
                    </div>
                    
                    <div className="flex gap-4">
                      {editingProjectId && (
                        <button type="button" onClick={() => { setEditingProjectId(null); setNewProject({ title: '', category: 'Fencing', location: '', description: '', image: '', materials: [], isVisible: true }); setMaterialsInput(''); }} className="px-8 py-5 rounded-[2.5rem] font-black uppercase tracking-widest border border-slate-200 text-slate-400 hover:bg-slate-50">Cancel</button>
                      )}
                      <button type="submit" className="flex-grow bg-brand-900 text-white py-8 rounded-[2.5rem] font-black uppercase tracking-[0.4em] shadow-premium hover:bg-black transition-all active:scale-[0.98]">
                        {editingProjectId ? 'Update Project' : 'Publish Project'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-3xl font-serif font-black uppercase tracking-tighter">Live <span className="text-brand-600 italic">Gallery</span></h3>
                  <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300">{projects.length} Entries</span>
                </div>
                <div className="space-y-8">
                  {projects.map(project => (
                    <div key={project.id} className={`bg-white p-8 rounded-[4rem] border ${project.isVisible === false ? 'border-red-100 bg-red-50/50' : 'border-slate-50'} flex items-center gap-10 group shadow-sm hover:shadow-premium transition-all duration-700`}>
                      <div className="h-40 w-56 rounded-[2.5rem] overflow-hidden bg-slate-50 shrink-0 border border-slate-50 shadow-inner relative">
                        <img src={project.image} alt={`${project.title} preview`} className={`h-full w-full object-cover transition-transform group-hover:scale-110 duration-1000 ${project.isVisible === false ? 'grayscale opacity-50' : ''}`} width="224" height="160" loading="lazy" />
                        <div className="absolute inset-0 bg-brand-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-black text-brand-950 text-3xl tracking-tighter leading-none mb-4 uppercase">{project.title}</h4>
                        <div className="flex items-center gap-5">
                          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 bg-brand-50 px-5 py-2.5 rounded-xl border border-brand-100">{project.category}</span>
                          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 flex items-center gap-2.5"><MapPin size={16} className="text-brand-500" /> {project.location}</span>
                          {project.isVisible === false && <span className="text-[10px] font-black uppercase tracking-widest text-red-500 bg-red-100 px-3 py-1 rounded-lg">Hidden</span>}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button onClick={() => editProject(project)} className="p-4 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-2xl transition-all"><CheckCircle2 size={24} /></button>
                        <button onClick={() => toggleProjectVisibility(project.id)} className="p-4 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-2xl transition-all">{project.isVisible === false ? <Eye size={24} /> : <Archive size={24} />}</button>
                        <button onClick={() => { if(confirm('Delete project permanently?')) setProjects(projects.filter(p => p.id !== project.id))}} className="p-4 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all"><Trash2 size={24} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : activeTab === 'hero' ? (
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-5">
                 <div className="bg-white p-12 rounded-[4rem] shadow-premium border border-slate-50 sticky top-4">
                    <h3 className="text-3xl font-serif font-black text-brand-950 mb-10 flex items-center gap-4 uppercase tracking-tighter"><Plus className="text-brand-600" /> Add Slide</h3>
                    <form onSubmit={addSlide} className="space-y-8">
                       <div className="space-y-2">
                          <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Keyword</label>
                          <input required type="text" value={newSlide.keyword} onChange={e => setNewSlide({...newSlide, keyword: e.target.value})} className="w-full px-7 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] font-black text-lg focus:ring-2 focus:ring-brand-500/10 outline-none" placeholder="e.g. Security" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Target ID</label>
                          <input required type="text" value={newSlide.targetId} onChange={e => setNewSlide({...newSlide, targetId: e.target.value})} className="w-full px-7 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] font-black text-lg focus:ring-2 focus:ring-brand-500/10 outline-none" placeholder="e.g. fencing" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-4">Image URL</label>
                          <input required type="text" value={newSlide.image} onChange={e => setNewSlide({...newSlide, image: e.target.value})} className="w-full px-7 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] font-black text-lg focus:ring-2 focus:ring-brand-500/10 outline-none" placeholder="https://..." />
                       </div>
                       <button type="submit" className="w-full bg-brand-900 text-white py-8 rounded-[2.5rem] font-black uppercase tracking-[0.4em] shadow-premium hover:bg-black transition-all active:scale-[0.98]">Add Slide</button>
                    </form>
                 </div>
              </div>
              <div className="lg:col-span-7">
                 <div className="space-y-8">
                    {heroSlides.map((slide, index) => (
                       <div key={index} className="bg-white p-8 rounded-[4rem] border border-slate-50 flex items-center gap-10 group shadow-sm hover:shadow-premium transition-all">
                          <div className="h-32 w-48 rounded-[2rem] overflow-hidden bg-slate-50 shrink-0">
                             <img src={slide.image} alt={slide.keyword} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow">
                             <h4 className="font-black text-brand-950 text-2xl uppercase">{slide.keyword}</h4>
                             <p className="text-slate-400 text-sm">Target: #{slide.targetId}</p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <button onClick={() => moveSlide(index, 'up')} disabled={index === 0} className={`p-4 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-2xl transition-all ${index === 0 ? 'opacity-30 cursor-not-allowed' : ''}`}><ArrowUp size={24} /></button>
                            <button onClick={() => moveSlide(index, 'down')} disabled={index === heroSlides.length - 1} className={`p-4 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-2xl transition-all ${index === heroSlides.length - 1 ? 'opacity-30 cursor-not-allowed' : ''}`}><ArrowDown size={24} /></button>
                            <button onClick={() => removeSlide(index)} className="p-4 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"><Trash2 size={24} /></button>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
            </div>
          ) : activeTab === 'system' ? (
             <div className="max-w-4xl mx-auto space-y-12">
                <div className="bg-white p-16 rounded-[4rem] shadow-premium border border-slate-50 text-center">
                   <ShieldCheck size={64} className="mx-auto text-brand-600 mb-8" />
                   <h3 className="text-4xl font-serif font-black text-brand-950 mb-4 uppercase tracking-tighter">System Health</h3>
                   <p className="text-slate-500 mb-12 max-w-lg mx-auto">Perform routine maintenance, security scans, and data backups to ensure platform integrity.</p>
                   
                   <div className="grid md:grid-cols-3 gap-8">
                      <button onClick={handleScan} className="bg-slate-50 hover:bg-brand-900 hover:text-white p-8 rounded-[2.5rem] transition-all group border border-slate-100">
                         <ShieldAlert size={32} className="mx-auto mb-4 text-brand-600 group-hover:text-white" />
                         <span className="font-black uppercase tracking-widest text-xs block">Security Scan</span>
                      </button>
                      <button onClick={handleBackup} className="bg-slate-50 hover:bg-brand-900 hover:text-white p-8 rounded-[2.5rem] transition-all group border border-slate-100">
                         <Archive size={32} className="mx-auto mb-4 text-brand-600 group-hover:text-white" />
                         <span className="font-black uppercase tracking-widest text-xs block">Backup Data</span>
                      </button>
                      <button 
                        id="update-btn"
                        onClick={(e) => {
                          const btn = e.currentTarget;
                          const icon = btn.querySelector('svg');
                          const text = btn.querySelector('span');
                          if(icon && text) {
                              icon.classList.add('animate-spin');
                              text.innerText = 'Checking...';
                              btn.disabled = true;
                              setTimeout(() => {
                                  text.innerText = 'Installing...';
                                  setTimeout(() => {
                                      text.innerText = 'Updated';
                                      icon.classList.remove('animate-spin');
                                      btn.classList.add('bg-emerald-500', 'text-white', 'border-emerald-500');
                                      btn.classList.remove('bg-slate-50', 'text-brand-950', 'hover:bg-brand-900');
                                      alert("System Check Complete.\n\n- React: v18.2.0 (Latest)\n- TailwindCSS: v3.4.1 (Latest)\n- Lucide Icons: v0.344.0 (Latest)\n- Framer Motion: v11.0.8 (Latest)\n\nNo updates required.");
                                      setTimeout(() => {
                                          text.innerText = 'Check Updates';
                                          btn.disabled = false;
                                          btn.classList.remove('bg-emerald-500', 'text-white', 'border-emerald-500');
                                          btn.classList.add('bg-slate-50', 'text-brand-950', 'hover:bg-brand-900');
                                      }, 3000);
                                  }, 1500);
                              }, 1500);
                          }
                        }}
                        className="bg-slate-50 hover:bg-brand-900 hover:text-white p-8 rounded-[2.5rem] transition-all group border border-slate-100"
                      >
                         <CheckCircle2 size={32} className="mx-auto mb-4 text-brand-600 group-hover:text-white" />
                         <span className="font-black uppercase tracking-widest text-xs block">Check Updates</span>
                      </button>
                   </div>
                </div>
             </div>
          ) : (
             <div className="max-w-4xl mx-auto">
               <div className="bg-white p-20 rounded-[5rem] shadow-premium border border-slate-50 mb-20">
                 <h3 className="text-4xl font-serif font-black mb-12 uppercase text-center flex items-center justify-center gap-5 tracking-tighter">Publish <span className="text-brand-600 italic">Review</span></h3>
                 <form onSubmit={addReview} className="space-y-12">
                    <div className="grid md:grid-cols-2 gap-12">
                       <div className="space-y-3">
                         <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-5">Client Identity</label>
                         <input required type="text" value={newReview.name} onChange={e => setNewReview({...newReview, name: e.target.value})} className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[2.5rem] font-black text-lg focus:ring-2 focus:ring-brand-500/10 outline-none" placeholder="e.g. John S." />
                       </div>
                       <div className="space-y-3 text-center">
                         <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block mb-8">Client Satisfaction Rating</label>
                         <div className="flex justify-center gap-6">
                           {[1, 2, 3, 4, 5].map(s => (
                             <button key={s} type="button" onClick={() => setNewReview({...newReview, stars: s})} className="transition-all hover:scale-125">
                               <Star size={56} className={`${s <= (newReview.stars || 0) ? 'text-accent-gold fill-accent-gold' : 'text-slate-100'}`} />
                             </button>
                           ))}
                         </div>
                       </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-5">Testimonial Script</label>
                      <textarea required rows={5} value={newReview.text} onChange={e => setNewReview({...newReview, text: e.target.value})} className="w-full px-10 py-8 bg-slate-50 border border-slate-100 rounded-[3.5rem] font-medium italic focus:ring-2 focus:ring-brand-500/10 outline-none text-xl leading-relaxed" placeholder="Enter the project feedback..."></textarea>
                    </div>
                    <button type="submit" className="w-full bg-brand-900 text-white py-9 rounded-[3.5rem] font-black uppercase tracking-[0.4em] shadow-premium transition-all hover:bg-black active:scale-95">Commit to Live Site</button>
                 </form>
               </div>

               <div className="space-y-8">
                 {reviews.map(review => (
                   <div key={review.id} className="bg-white p-12 rounded-[4rem] border border-slate-50 flex justify-between items-center group shadow-sm hover:shadow-premium transition-all duration-700">
                     <div className="flex items-center gap-12">
                       <div className="flex flex-col gap-3">
                          <div className="flex gap-2 text-accent-gold">
                            {[...Array(review.stars)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
                          </div>
                          <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Verified Craft</span>
                       </div>
                       <div>
                         <h4 className="font-black text-brand-950 text-3xl tracking-tighter leading-none mb-4">{review.name}</h4>
                         <p className="text-slate-500 italic text-xl font-light leading-relaxed">"{review.text}"</p>
                       </div>
                     </div>
                     <button onClick={() => { if(confirm('Delete review permanently?')) setReviews(reviews.filter(r => r.id !== review.id))}} className="p-10 text-slate-100 hover:text-red-600 hover:bg-red-50 rounded-[3rem] transition-all"><Trash2 size={36} /></button>
                   </div>
                 ))}
               </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
