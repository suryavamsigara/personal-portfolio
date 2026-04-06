import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Mail, Linkedin, ChevronDown } from 'lucide-react';
import { link } from 'framer-motion/client';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center"
    >
      <div className="bg-white/10 backdrop-blur-md border border-white/10 px-12 py-5 rounded-full flex items-center gap-8 shadow-2xl shadow-black/50">
        <a href="#home" className="text-sm font-medium text-white/90 hover:text-white transition-colors">Home</a>
        <a href="#work" className="text-sm font-medium text-white/90 hover:text-white transition-colors">Projects</a>
        <a href="#skills" className="text-sm font-medium text-white/90 hover:text-white transition-colors">Skills</a>
        <a href="#about" className="text-sm font-medium text-white/90 hover:text-white transition-colors">About</a>
        <a href="#contact" className="text-sm font-medium text-white/90 hover:text-white transition-colors">Contact</a>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <motion.div 
        style={{ y, opacity }}
        className="text-center z-10 px-4 max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <span className="text-4xl md:text-5xl text-ios-subtext font-medium block mb-3">Hello, I'm</span>
          <h1 className="text-6xl md:text-9xl font-semibold tracking-tighter text-white mb-6">
            Surya Vamsi
          </h1>
          <span className="text-2xl md:text-3xl text-ios-subtext tracking-tight block mt-8">
            Intelligent Systems • AI/ML • Web Dev
          </span>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-1lg md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-light"
        >
          I build intelligent systems that automate decisions and workflows and clean and scalable web interfaces.
        </motion.p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="text-white/30 animate-bounce" size={24} />
      </motion.div>
    </section>
  );
};

const SpotlightCard = ({ title, category, description, stack, githubLink, liveLink, size = "small" }) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <motion.div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`
        relative overflow-hidden rounded-3xl bg-ios-gray border border-white/10 group
        ${size === 'large' ? 'md:col-span-2 md:row-span-1 min-h-[320px]' : 'col-span-1 min-h-[320px]'}
        `}
      >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-30"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.08), transparent 40%)`,
        }}
      />
      
      <div className="relative h-full p-8 flex flex-col justify-between z-20">
        
        <div className="flex justify-between items-start">
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-ios-subtext uppercase tracking-wider backdrop-blur-md">
            {category}
          </span>
          {/* Replaced single arrow with a gap-container for multiple links */}
          <div className="flex gap-3 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-50">
            {githubLink && (
              <a href={githubLink} target="_blank" rel="noreferrer" title="View Source" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer">
                <Github className="text-white" size={16} />
              </a>
            )}
            {liveLink && (
              <a href={liveLink} target="_blank" rel="noreferrer" title="Live Preview" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer">
                <ArrowUpRight className="text-white" size={16} />
              </a>
            )}
          </div>
        </div>

        <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none">
          <svg width="240" height="240" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 200V120C0 120 40 120 40 80C40 40 80 40 80 0" stroke="white" strokeWidth="1.5"/>
              <circle cx="80" cy="0" r="3" fill="white"/>
              <path d="M40 200V160" stroke="white" strokeWidth="1.5"/>
              <circle cx="40" cy="160" r="2" fill="white"/>
              <rect x="120" y="100" width="80" height="100" stroke="white" strokeWidth="1" strokeDasharray="4 4"/>
          </svg>
        </div>

        <div>
          <h3 className="text-3xl font-semibold text-white mb-3 group-hover:translate-x-1 transition-transform duration-300">
            {title}
          </h3>
          <p className="text-gray-400 text-base leading-relaxed mb-6 max-w-sm font-normal">
            {description}
          </p>
          
          <div className="flex flex-wrap gap-3">
            {stack.map((tech) => (
              <span key={tech} className="text-xs font-mono text-ios-subtext/80 border-b border-white/10 pb-0.5 hover:text-white transition-colors">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Work = () => {
  return (
    <section id="work" className="py-32 px-4 md:px-12 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-20"
      >
        <h2 className="text-5xl md:text-6xl font-semibold mb-6 tracking-tight text-white">
          My Projects
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SpotlightCard 
          title="Tenxar" 
          category="Deep Learning" 
          description="A mini deep learning framework from scratch capable of training neural networks on real-world datasets."
          stack={["Python", "NumPy"]}
          githubLink="https://github.com/suryavamsigara/tenxar"
        />

        <SpotlightCard 
          title="Desktop Automation Agent" 
          category="Autonomous Agents" 
          size="large"
          description="An autonomous desktop agent capable of executing arbitrary user goals through natural-language instructions."
          stack={["Python", "PyAutoGUI", "Deepseek API"]}
          githubLink="https://github.com/suryavamsigara/desktop-agent"
        />

        <SpotlightCard 
          title="Quirk AI" 
          category="Generative dev tools" 
          size="large"
          description="Terminal-based AI coding agent enabling natural-language-driven code generation and refactoring via Command Line Interface (CLI)."
          stack={["Python", "FastAPI", "PostgreSQL", "MCP", "Gemini API"]}
          githubLink="https://github.com/suryavamsigara/coding-agent"
        />

         <SpotlightCard 
          title="Plotting Agent" 
          category="Agentic Workflow" 
          description="Takes a dataset and a prompt describing the plot we want and generates the plot."
          stack={["Python", "FastAPI", "Matplotlib"]}
          githubLink="https://github.com/suryavamsigara/agents/tree/main/plotting-agent"
        />

        <SpotlightCard 
          title="Semantic Search" 
          category="Vector Search"
          size="large"
          description="Search documents in 20 newsgroups dataset semantically."
          stack={["React.js", "FastAPI", "Python", "Faiss", "Sentence Transformers"]}
          githubLink="https://github.com/suryavamsigara/semantic-search-newsgroups"
          liveLink="https://semantic-search-newsgroups.vercel.app/"
        />
      </div>
    </section>
  );
};

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      items: ["Python", "Java", "JavaScript", "SQL"]
    },
    {
      title: "AI/ML",
      items: ["PyTorch", "NumPy", "Agents", "Vector Databases", "MCP", "RAG"]
    },
    {
      title: "Frontend",
      items: ["React.js", "HTML", "CSS"]
    },
    {
      title: "Backend & Systems",
      items: ["FastAPI", "PostgreSQL", "REST APIs", "SQLAlchemy"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-4 md:px-12 max-w-7xl mx-auto border-t border-white/5">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-24">
          <h2 className="text-5xl md:text-6xl font-semibold text-white tracking-tight">
            Skills
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="space-y-6">
              <h3 className="text-white font-medium text-lg border-b border-white/10 pb-5">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.items.map((item) => (
                  <li key={item} className="text-gray-400 font-light text-base hover:text-white transition-colors duration-200 cursor-default">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 px-4 md:px-12 max-w-7xl mx-auto border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row gap-16"
      >
        {/* Left Column: The Hook */}
        <div className="md:w-1/3">
          <h2 className="text-4xl font-semibold text-white mb-6">
            About Me.
          </h2>
          <div className="flex gap-6">
            <a href="https://github.com/suryavamsigara" target="_blank" rel="noreferrer" className="text-ios-subtext hover:text-white transition-colors"><Github size={24} /></a>
          </div>
        </div>

        {/* Right Column: The Narrative */}
        <div className="md:w-2/3 space-y-8">
          <p className="text-2xl md:text-3xl font-medium text-white leading-tight">
            I am a 3rd-year Computer Science undergraduate at <span className="text-white">VIT-AP University</span>.
          </p>
          
          <div className="space-y-6 text-lg text-ios-subtext font-medium leading-relaxed">
            <p>
              My work spans agentic AI systems, deep learning, LLM-driven automation, and web development. I'm particularly interested in how intelligence is orchestrated. I also build web and backend infrastructure around these systems.
            </p>
            <p>
              I enjoy working close to the foundations. I've implemented a deep learning framework from scratch using NumPy to deeply understand how modern ML systems actually work. In my agentic projects, I designed closed-loop perception-decision-action pipelines with validation and safety boundaries.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 pt-8 border-t border-white/5">
            <div>
              <h4 className="text-white font-medium mb-1">Education</h4>
              <p className="text-sm text-gray-500">B.Tech CSE, VIT-AP University</p>
              <p className="text-sm text-gray-500">2023 - 2027</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-4 md:px-12 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h2 className="text-3xl md:text-5xl font-medium text-white mb-12 leading-tight tracking-tight">
          I’m open to internships, collaborations, <br className="hidden md:block" />
          and technical discussions.
        </h2>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
          
          <a className="flex items-center gap-3 text-ios-subtext hover:text-white transition-colors duration-300 group">
            <Mail className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
            <span className="text-lg">suryavamsigara2@gmail.com</span>
          </a>

          <a href="https://github.com/suryavamsigara" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-ios-subtext hover:text-white transition-colors duration-300 group">
            <Github className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
            <span className="text-lg">GitHub</span>
          </a>

          <a href="https://x.com/suryavamsiii" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-ios-subtext hover:text-white transition-colors duration-300 group">
            <svg viewBox="0 0 24 24" className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span className="text-lg">X</span>
          </a>

          <a href="https://www.linkedin.com/in/surya-vamsi-gara-60201923b/" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-ios-subtext hover:text-white transition-colors duration-300 group">
            <Linkedin className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
            <span className="text-lg">LinkedIn</span>
          </a>

        </div>
      </motion.div>
    </section>
  );
};

function App() {
  return (
    <div className="bg-black min-h-screen selection:bg-white/20">
      <Navbar />
      <Hero />
      <Work />
      <Skills />
      <About />
      <Contact />
    </div>
  );
}

export default App;