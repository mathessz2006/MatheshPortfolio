import React, { useState, useEffect } from 'react';
import { Menu, X, Linkedin, Mail, Phone, ExternalLink, Award, Code, Briefcase, User, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
    setActiveSection(id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('✅ Message sent successfully!');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const certificates = [
    { title: 'Software Engineering Job Simulation', image: '🎓' },
    { title: 'JavaScript Certificate', image: '💻' },
    { title: 'Python Certificate', image: '🐍' },
    { title: 'Web Development Internship', image: '🌐' },
    { title: 'Typewriting Certificate', image: '⌨️' },
  ];

  const projects = [
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio showcasing my work and skills',
      tech: 'HTML, CSS, JavaScript',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Task Manager',
      description: 'Full-stack task management application',
      tech: 'PHP, MySQL, Bootstrap',
      gradient: 'from-blue-500 to-cyan-500'
    }
  ];

  const skills = [
    { name: 'HTML/CSS', level: 90, color: 'bg-orange-500' },
    { name: 'JavaScript', level: 85, color: 'bg-yellow-500' },
    { name: 'React', level: 80, color: 'bg-cyan-500' },
    { name: 'PHP', level: 75, color: 'bg-purple-500' },
    { name: 'MySQL', level: 70, color: 'bg-blue-500' },
    { name: 'Bootstrap', level: 85, color: 'bg-indigo-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Mathesh
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'certificates', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-cyan-400 transition-colors ${activeSection === item ? 'text-cyan-400' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'skills', 'certificates', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 capitalize hover:bg-slate-800 rounded-md"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-pulse"></div>
        <div className="text-center z-10 px-4">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 animate-fade-in">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Mathesh
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-2">Frontend Developer</p>
            <p className="text-lg text-gray-400">Web Development Enthusiast</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all transform hover:scale-105"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border-2 border-cyan-400 rounded-full font-semibold hover:bg-cyan-400/10 transition-all"
            >
              Get in Touch
            </button>
          </div>

          <div className="mt-16 animate-bounce">
            <ChevronDown size={32} className="mx-auto text-cyan-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            <User className="inline-block mr-3 text-cyan-400" size={40} />
            About Me
          </h2>
          <div className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-purple-500/20 shadow-xl">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 p-1 flex-shrink-0">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-6xl">
                  👨‍💻
                </div>
              </div>
              <div className="flex-1">
                <p className="text-lg text-gray-300 leading-relaxed">
                  I have a strong passion for creating user-friendly and responsive webpages. I'm eagerly ready to take on new challenges and real-world projects. My strengths are quick learning, adaptability, and problem-solving. I am currently studying BCA with the aim of becoming a web developer and frontend developer.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-cyan-500/20 rounded-full text-cyan-300 text-sm">Quick Learner</span>
                  <span className="px-4 py-2 bg-purple-500/20 rounded-full text-purple-300 text-sm">Adaptable</span>
                  <span className="px-4 py-2 bg-pink-500/20 rounded-full text-pink-300 text-sm">Problem Solver</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            <Code className="inline-block mr-3 text-cyan-400" size={40} />
            Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-cyan-500/50 transition-all">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">{skill.name}</span>
                  <span className="text-cyan-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            <Award className="inline-block mr-3 text-cyan-400" size={40} />
            Certificates
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-slate-800 to-purple-900/30 rounded-2xl p-6 border border-purple-500/20 hover:border-cyan-500/50 transition-all hover:transform hover:scale-105 cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 transition-all"></div>
                <div className="relative z-10">
                  <div className="text-6xl mb-4 text-center">{cert.image}</div>
                  <h3 className="text-lg font-semibold text-center">{cert.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            <Briefcase className="inline-block mr-3 text-cyan-400" size={40} />
            Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 transition-all hover:transform hover:scale-105"
              >
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white text-6xl`}>
                  {index === 0 ? '🎨' : '📋'}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-cyan-400">{project.tech}</span>
                    <ExternalLink className="text-gray-400 group-hover:text-cyan-400 transition-colors" size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            <Mail className="inline-block mr-3 text-cyan-400" size={40} />
            Get In Touch
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 backdrop-blur-sm rounded-3xl p-8 border border-purple-500/20">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                />
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                ></textarea>
                <button
                  onClick={handleSubmit}
                  className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                >
                  Send Message
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">Let's Connect!</h3>
                <p className="text-gray-400 mb-6">Feel free to reach out through any of these platforms:</p>
              </div>

              <button
                onClick={() => window.open('https://wa.me/918610481578?text=Hi%20Mathesh,%20I%20saw%20your%20portfolio!', '_blank')}
                className="flex items-center gap-4 bg-green-500/20 hover:bg-green-500/30 border border-green-500/50 rounded-xl p-4 transition-all group"
              >
                <Phone className="text-green-400 group-hover:scale-110 transition-transform" size={24} />
                <div className="text-left">
                  <div className="font-semibold">WhatsApp</div>
                  <div className="text-sm text-gray-400">Chat with me</div>
                </div>
              </button>

              <button
                onClick={() => window.open('https://www.linkedin.com/in/mathesh-k-79a5aa31b', '_blank')}
                className="flex items-center gap-4 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 rounded-xl p-4 transition-all group"
              >
                <Linkedin className="text-blue-400 group-hover:scale-110 transition-transform" size={24} />
                <div className="text-left">
                  <div className="font-semibold">LinkedIn</div>
                  <div className="text-sm text-gray-400">Visit my profile</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-8 text-center border-t border-slate-800">
        <p className="text-gray-400">© 2026 Mathesh - Portfolio Website</p>
        <p className="text-sm text-gray-500 mt-2">Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
}