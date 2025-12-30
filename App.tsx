
import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Code,
  Briefcase,
  User as UserIcon,
  GraduationCap,
  Cpu,
  ArrowRight,
  Menu,
  X,
  Home as HomeIcon
} from 'lucide-react';
import { GravityStarsBackground } from '@/components/animate-ui/components/backgrounds/gravity-stars';
import { PORTFOLIO_DATA } from './constants';
import mePhoto from './photo/me.jpeg';

type View = 'home' | 'about' | 'experience' | 'projects' | 'skills';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isWarping, setIsWarping] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as View;
      if (['home', 'about', 'experience', 'projects', 'skills'].includes(hash)) {
        navigateTo(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view: View) => {
    setIsWarping(true);
    setTimeout(() => {
      setActiveView(view);
      window.location.hash = view;
      setIsWarping(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 400);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', view: 'home' as View, icon: HomeIcon },
    { label: 'About', view: 'about' as View, icon: UserIcon },
    { label: 'Experience', view: 'experience' as View, icon: Briefcase },
    { label: 'Projects', view: 'projects' as View, icon: Code },
    { label: 'Skills', view: 'skills' as View, icon: Cpu },
  ];

  const renderView = () => {
    switch (activeView) {
      case 'home': return <HomeView onNavigate={navigateTo} />;
      case 'about': return <AboutView />;
      case 'experience': return <ExperienceView />;
      case 'projects': return <ProjectsView />;
      case 'skills': return <SkillsView />;
      default: return <HomeView onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-indigo-600 selection:text-white flex flex-col text-slate-900">
      <GravityStarsBackground
        className="fixed inset-0 z-0"
        starsCount={500}
        starsSize={2}
        starsOpacity={0.7}
        glowIntensity={14}
        movementSpeed={0.35}
        mouseInfluence={180}
        gravityStrength={70}
      />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 transition-all duration-500 bg-white/40 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 group cursor-pointer" 
            onClick={() => navigateTo('home')}
          >
            <div className="relative">
                <div className="absolute inset-0 bg-indigo-100 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-xl group-hover:scale-105 transition-all">
                U
                </div>
            </div>
            <span className="font-black text-2xl tracking-tighter hidden sm:block">UMANG<span className="text-indigo-600">.</span></span>
          </div>

          <div className="hidden md:flex items-center gap-2 glass-panel p-1 rounded-full border-slate-100">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => navigateTo(item.view)}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 ${
                  activeView === item.view 
                    ? 'bg-slate-900 text-white shadow-lg translate-y-[-1px]' 
                    : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => (window.location.href = `mailto:${PORTFOLIO_DATA.email}`)}
              className="px-8 py-3 bg-slate-900 text-white font-bold uppercase tracking-widest rounded-full hover:bg-indigo-600 transition-all text-xs shadow-xl active:scale-95"
            >
              Get In Touch
            </button>
          </div>

          <button className="md:hidden p-2 text-slate-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className={`relative z-10 flex-1 transition-all duration-500 warp-transition ${isWarping ? 'opacity-0 scale-98 translate-y-8' : 'opacity-100 scale-100 translate-y-0'}`}>
        <div className="pt-24 pb-12">
            {renderView()}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-16 px-6 bg-white/40 border-t border-slate-100 text-center relative z-10">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="flex items-center justify-center gap-8">
            <SocialIcon href={`https://${PORTFOLIO_DATA.github}`} icon={<Github size={24} />} />
            <SocialIcon href={`https://${PORTFOLIO_DATA.linkedin}`} icon={<Linkedin size={24} />} />
            <SocialIcon href={`mailto:${PORTFOLIO_DATA.email}`} icon={<Mail size={24} />} />
          </div>
          <div className="space-y-2">
            <p className="text-slate-500 text-xs tracking-[0.4em] uppercase font-bold">
                UBC VANCOUVER // {new Date().getFullYear()}
            </p>
            <p className="text-slate-400 text-[10px] uppercase font-semibold">
                Open to internships and co-op roles
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
};

// --- View Components ---

const HomeView: React.FC<{ onNavigate: (v: View) => void }> = ({ onNavigate }) => (
  <section className="min-h-[85vh] flex flex-col items-center justify-center px-6 relative z-10">
    <div className="max-w-6xl w-full">
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-12">
        <div className="w-full md:w-2/3 space-y-10 text-center md:text-left">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-slate-50 border border-slate-100 text-slate-600 text-[10px] font-black tracking-[0.3em] uppercase">
            Open to internships and co-op roles
          </div>

          <h1 className="text-6xl md:text-[7.5rem] font-black tracking-tighter leading-[0.9] text-slate-900">
            UMANG<br />
            <span className="gradient-text uppercase">BHAVSAR.</span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-500 max-w-2xl leading-relaxed font-light">
            Third-year Computer Science student at UBC. Currently focused on agentic AI and building AI-powered web and mobile applications.
          </p>

          <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start gap-6 pt-4">
            <button
              onClick={() => onNavigate('projects')}
              className="group relative px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest flex items-center gap-4 transition-all hover:bg-indigo-600 hover:shadow-2xl active:scale-95"
            >
              View Projects
              <ArrowRight className="group-hover:translate-x-3 transition-transform duration-500" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-10 py-5 bg-white border border-slate-200 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:border-slate-900 hover:text-slate-900 transition-all active:scale-95 shadow-sm"
            >
              About Me
            </button>
          </div>
        </div>

        <div className="w-full md:w-1/3 flex justify-center md:justify-end md:-translate-x-6 md:mt-10">
          <div className="glass-panel p-2.5 rounded-[2.5rem] bg-white/80 shadow-xl">
            <img
              src={mePhoto}
              alt="Umang Bhavsar"
              className="h-72 w-56 md:h-80 md:w-64 object-cover rounded-[2.2rem]"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AboutView: React.FC = () => (
  <section className="py-20 px-6 max-w-6xl mx-auto space-y-32 relative z-10">
    <Header label="About" title="Profile" />
    <div className="grid grid-cols-1 lg:grid-cols-6 gap-20 items-center">
      <div className="lg:col-span-3 space-y-10">
        <h3 className="text-4xl font-black uppercase tracking-tight text-slate-900">Professional Summary</h3>
        <p className="text-2xl text-slate-600 leading-relaxed font-light">
          Third-year BSc Computer Science student at the <span className="font-bold text-slate-900">University of British Columbia</span>. I enjoy building reliable, user-focused software with an emphasis on AI integration and mobile development.
        </p>
        <div className="p-8 border-l-8 border-indigo-600 bg-slate-50 rounded-r-[2.5rem] text-slate-700">
          Currently exploring agentic AI and actively seeking internships or co-op opportunities.
        </div>
      </div>
      <div className="lg:col-span-3">
        <div className="glass-panel p-12 rounded-[3.5rem] border-slate-100 bg-white/90">
            <div className="flex items-center gap-6 mb-10">
                <div className="p-5 bg-slate-900 rounded-3xl text-white">
                    <GraduationCap size={40} />
                </div>
                <div>
                    <h4 className="font-black text-2xl uppercase">UBC Vancouver</h4>
                    <p className="text-indigo-600 font-bold uppercase text-xs tracking-widest">BSc Computer Science</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {["OOP", "Software Construction", "Operating Systems", "Data Structures", "Algorithms", "Linear Algebra"].map(c => (
                    <div key={c} className="flex items-center gap-3 text-sm text-slate-500 font-bold uppercase tracking-tight">
                        <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                        {c}
                    </div>
                ))}
            </div>
            <div className="mt-10 pt-10 border-t border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Expected Graduation</span>
                <p className="text-3xl font-black text-slate-900">MAY 2028</p>
            </div>
        </div>
      </div>
    </div>
  </section>
);

const ExperienceView: React.FC = () => (
  <section className="py-20 px-6 max-w-5xl mx-auto space-y-20 relative z-10">
    <Header label="Experience" title="Work Experience" />
    <div className="space-y-12">
      {PORTFOLIO_DATA.experience.map((exp) => (
        <div key={exp.id} className="group glass-panel rounded-[3rem] p-12 hover:scale-[1.01] transition-all bg-white/80">
          <div className="flex flex-col md:flex-row justify-between mb-8">
            <div>
              <h3 className="text-3xl font-black uppercase text-slate-900">{exp.role}</h3>
              <p className="text-indigo-600 font-bold tracking-widest uppercase">{exp.company}</p>
            </div>
            <span className="text-slate-400 font-bold text-sm uppercase mt-2 md:mt-0">{exp.period}</span>
          </div>
          <ul className="space-y-4">
            {exp.description.map((point, i) => (
              <li key={i} className="text-slate-600 flex items-start gap-4 text-lg font-light">
                <div className="mt-2.5 w-2 h-2 rounded-full bg-slate-200 flex-shrink-0 group-hover:bg-indigo-500 transition-colors"></div>
                {point}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

const ProjectsView: React.FC = () => (
  <section className="py-20 px-6 max-w-7xl mx-auto space-y-20 relative z-10">
    <Header label="Projects" title="Technical Projects" />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {PORTFOLIO_DATA.projects.map((project) => (
        <div key={project.id} className="glass-panel rounded-[4rem] overflow-hidden group bg-white/90">
          <div className="aspect-video overflow-hidden">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" />
          </div>
          <div className="p-12 space-y-8">
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="px-4 py-1.5 bg-slate-50 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-500 border border-slate-100">
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-4xl font-black uppercase tracking-tighter text-slate-900">{project.title}</h3>
            <p className="text-slate-500 text-lg font-light leading-relaxed">{project.description}</p>
            <div className="flex gap-4">
              <a href={project.link} className="flex-1 py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-center text-xs tracking-widest hover:bg-indigo-600 transition-all shadow-lg">
                View Project
              </a>
              <a href={`https://${PORTFOLIO_DATA.github}`} className="p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-slate-100 transition-colors">
                <Github size={20} className="text-slate-600" />
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const SkillsView: React.FC = () => (
  <section className="py-20 px-6 max-w-6xl mx-auto space-y-20 relative z-10">
    <Header label="Skills" title="Technical Skills" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {PORTFOLIO_DATA.skills.map((group) => (
        <div key={group.category} className="glass-panel p-12 rounded-[3.5rem] bg-white/95">
          <h3 className="text-xl font-black mb-10 uppercase tracking-[0.2em] text-indigo-600">{group.category}</h3>
          <div className="flex flex-wrap gap-3 mt-auto">
            {group.items.map((skill) => (
              <span key={skill} className="px-5 py-3 bg-slate-50 rounded-2xl text-xs font-bold uppercase tracking-widest text-slate-600 border border-slate-100 hover:border-slate-900 transition-all">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

// --- Sub-components ---

const Header: React.FC<{ label: string; title: string }> = ({ label, title }) => (
  <div className="space-y-4">
    <span className="text-slate-400 text-sm font-black uppercase tracking-[0.6em]">{label}</span>
    <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 uppercase">{title}</h2>
    <div className="w-32 h-3 bg-slate-900 rounded-full" />
  </div>
);

const SocialIcon: React.FC<{ href: string; icon: React.ReactNode }> = ({ href, icon }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="p-6 rounded-[2rem] bg-white border border-slate-100 hover:border-slate-900 hover:scale-110 active:scale-95 transition-all shadow-sm text-slate-400 hover:text-slate-900"
  >
    {icon}
  </a>
);

export default App;
