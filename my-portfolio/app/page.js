'use client';
import React, { useState } from 'react';
import { Briefcase, GraduationCap, Mail, Linkedin, Github, ExternalLink, Code2, Cpu, Smartphone, Globe } from 'lucide-react';
import { education, experience, skills, projects, specialties } from './constants';

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('about');

  return (
    <div className="min-h-screen text-gray-300" style={{ background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 100%)' }}>
      {/* Mobile/Tablet Header */}
      <div className="lg:hidden border-b py-8 px-6 text-center" style={{ 
        backgroundColor: '#0d0d0d',
        borderColor: '#2c5f6f'
      }}>
        <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-3">Fatima Shahid</h1>
        <p className="text-sm sm:text-base md:text-lg mb-6" style={{ color: '#6aabc0' }}>AI Engineer & Software Developer</p>
        
        <a 
          href="mailto:shahidfatima785@gmail.com"
          className="inline-flex items-center gap-2 text-sm text-gray-400 mb-6 transition-all duration-300 px-4 py-2 rounded-full border group"
          style={{ borderColor: 'rgba(44, 95, 111, 0.4)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#2c5f6f';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(44, 95, 111, 0.4)';
          }}
        >
          <Mail size={16} className="transition-colors duration-300" style={{ color: 'inherit' }} 
            onMouseEnter={(e) => e.currentTarget.style.color = '#2c5f6f'}
          />
          shahidfatima785@gmail.com
        </a>

        <div className="flex gap-4 justify-center">
          <a 
            href="https://www.linkedin.com/in/fatima-shahid-044430209/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border group"
            style={{ backgroundColor: '#1a1a1a', borderColor: 'rgba(44, 95, 111, 0.4)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(44, 95, 111, 0.2)';
              e.currentTarget.style.borderColor = '#2c5f6f';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1a1a1a';
              e.currentTarget.style.borderColor = 'rgba(44, 95, 111, 0.4)';
            }}
          >
            <Linkedin size={20} className="transition-colors duration-300" style={{ color: '#d1d5db' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#2c5f6f'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
            />
          </a>
          <a 
            href="https://github.com/Fatima-Shahid11"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border group"
            style={{ backgroundColor: '#1a1a1a', borderColor: 'rgba(44, 95, 111, 0.4)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(44, 95, 111, 0.2)';
              e.currentTarget.style.borderColor = '#2c5f6f';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1a1a1a';
              e.currentTarget.style.borderColor = 'rgba(44, 95, 111, 0.4)';
            }}
          >
            <Github size={20} className="transition-colors duration-300" style={{ color: '#d1d5db' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#2c5f6f'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
            />
          </a>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Sidebar - Desktop Only */}
        <div className="hidden lg:flex w-80 border-r p-8 pt-12 flex-col items-center transition-all duration-300 min-h-screen" 
          style={{ 
            backgroundColor: '#0d0d0d',
            borderColor: '#2c5f6f'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#141414'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0d0d0d'}
        >
          <h1 className="text-white text-3xl xl:text-4xl font-bold mb-3">Fatima Shahid</h1>
          <p className="text-base xl:text-lg text-center mb-6" style={{ color: '#2c5f6f' }}>AI Engineer & Software Developer</p>
          
          <a 
            href="mailto:shahidfatima785@gmail.com"
            className="flex items-center gap-2 text-sm text-gray-400 mb-8 transition-all duration-300 px-4 py-2 rounded-full border group"
            style={{ borderColor: 'rgba(44, 95, 111, 0.4)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#2c5f6f';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(44, 95, 111, 0.4)';
            }}
          >
            <Mail size={16} className="transition-colors duration-300" style={{ color: 'inherit' }} 
              onMouseEnter={(e) => e.currentTarget.style.color = '#2c5f6f'}
            />
            shahidfatima785@gmail.com
          </a>

          <div className="flex gap-4 mb-8">
            <a 
              href="https://www.linkedin.com/in/fatima-shahid-044430209/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border group"
              style={{ backgroundColor: '#1a1a1a', borderColor: 'rgba(44, 95, 111, 0.4)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(44, 95, 111, 0.2)';
                e.currentTarget.style.borderColor = '#2c5f6f';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#1a1a1a';
                e.currentTarget.style.borderColor = 'rgba(44, 95, 111, 0.4)';
              }}
            >
              <Linkedin size={20} className="transition-colors duration-300" style={{ color: '#d1d5db' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#2c5f6f'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
              />
            </a>
            <a 
              href="https://github.com/Fatima-Shahid11"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border group"
              style={{ backgroundColor: '#1a1a1a', borderColor: 'rgba(44, 95, 111, 0.4)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(44, 95, 111, 0.2)';
                e.currentTarget.style.borderColor = '#2c5f6f';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#1a1a1a';
                e.currentTarget.style.borderColor = 'rgba(44, 95, 111, 0.4)';
              }}
            >
              <Github size={20} className="transition-colors duration-300" style={{ color: '#d1d5db' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#2c5f6f'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
              />
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Navigation */}
          <nav className="flex justify-center lg:justify-end gap-3 lg:gap-4 pt-8 p-4 lg:pt-8 lg:p-8">
            <button
              onClick={() => setActiveTab('about')}
              className="px-4 lg:px-6 py-2 rounded-lg transition-all duration-300 text-sm lg:text-base cursor-pointer"
              style={{
                backgroundColor: activeTab === 'about' ? '#2c5f6f' : 'transparent',
                color: activeTab === 'about' ? 'white' : 'rgb(156, 163, 175)',
                border: activeTab === 'about' ? '2px solid #2c5f6f' : 'none',
                fontWeight: activeTab === 'about' ? '600' : '400'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== 'about') e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                if (activeTab !== 'about') e.currentTarget.style.color = 'rgb(156, 163, 175)';
              }}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab('resume')}
              className="px-4 lg:px-6 py-2 rounded-lg transition-all duration-300 text-sm lg:text-base cursor-pointer"
              style={{
                backgroundColor: activeTab === 'resume' ? '#2c5f6f' : 'transparent',
                color: activeTab === 'resume' ? 'white' : 'rgb(156, 163, 175)',
                border: activeTab === 'resume' ? '2px solid #2c5f6f' : 'none',
                fontWeight: activeTab === 'resume' ? '600' : '400'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== 'resume') e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                if (activeTab !== 'resume') e.currentTarget.style.color = 'rgb(156, 163, 175)';
              }}
            >
              Resume
            </button>
            <button
              onClick={() => setActiveTab('portfolio')}
              className="px-4 lg:px-6 py-2 rounded-lg transition-all duration-300 text-sm lg:text-base cursor-pointer"
              style={{
                backgroundColor: activeTab === 'portfolio' ? '#2c5f6f' : 'transparent',
                color: activeTab === 'portfolio' ? 'white' : 'rgb(156, 163, 175)',
                border: activeTab === 'portfolio' ? '2px solid #2c5f6f' : 'none',
                fontWeight: activeTab === 'portfolio' ? '600' : '400'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== 'portfolio') e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                if (activeTab !== 'portfolio') e.currentTarget.style.color = 'rgb(156, 163, 175)';
              }}
            >
              Portfolio
            </button>
          </nav>

          {/* Content Area */}
          <div className="px-6 lg:px-8 pb-8">
            {/* About Tab */}
            {activeTab === 'about' && (
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 inline-block pb-2" style={{ borderBottom: '2px solid #2c5f6f' }}>About Me</h2>
                <p className="text-gray-400 mb-8 lg:mb-12 leading-relaxed mt-6">
                 I’m a Software Engineer with real experience building and integrating AI into applications. I build AI, web, and mobile applications, and I like creating solutions that are easy for people to use. I focus on writing solid tech and bringing a bit of creativity into every project I take on.
                </p>

                <h3 className="text-xl lg:text-2xl font-bold text-white mb-6 inline-block pb-2" style={{ borderBottom: '2px solid #2c5f6f' }}>What I'm Doing</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mb-8 lg:mb-12 mt-6">
                  {specialties.map((specialty, idx) => {
                    const IconComponent = specialty.icon;
                    return (
                      <div 
                        key={idx}
                        className="border rounded-lg p-4 lg:p-6 transition-all duration-300"
                        style={{ 
                          background: 'linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%)',
                          borderColor: 'rgba(44, 95, 111, 0.4)'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = '#2c5f6f'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(44, 95, 111, 0.4)'}
                      >
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(44, 95, 111, 0.2)' }}>
                          <IconComponent style={{ color: '#2c5f6f' }} size={24} />
                        </div>
                        <h4 className="text-white font-semibold mb-2">{specialty.title}</h4>
                        <p className="text-gray-400 text-sm">{specialty.description}</p>
                      </div>
                    );
                  })}
                </div>

                <h3 className="text-xl lg:text-2xl font-bold text-white mb-6 inline-block pb-2" style={{ borderBottom: '2px solid #2c5f6f' }}>Skills</h3>
                <div className="flex flex-wrap gap-2 lg:gap-3 mt-6">
                  {skills.map((skill, idx) => (
                    <span 
                      key={idx}
                      className="px-3 lg:px-4 py-2 rounded-full text-xs lg:text-sm transition-all duration-300 cursor-default border"
                      style={{ backgroundColor: '#1a1a1a', borderColor: 'rgba(44, 95, 111, 0.4)' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#2c5f6f';
                        e.currentTarget.style.color = 'white';
                        e.currentTarget.style.borderColor = '#2c5f6f';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#1a1a1a';
                        e.currentTarget.style.color = 'inherit';
                        e.currentTarget.style.borderColor = 'rgba(44, 95, 111, 0.4)';
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Resume Tab */}
            {activeTab === 'resume' && (
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 inline-block pb-2" style={{ borderBottom: '2px solid #2c5f6f' }}>Resume</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-8">
                  {/* Education */}
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(44, 95, 111, 0.2)' }}>
                        <GraduationCap style={{ color: '#2c5f6f' }} size={24} />
                      </div>
                      <h3 className="text-lg lg:text-xl font-bold text-white">Education</h3>
                    </div>

                    {education.map((edu, idx) => (
                      <div key={idx} className="mb-6 relative pl-6 border-l-2" style={{ borderColor: 'rgba(44, 95, 111, 0.4)' }}>
                        <div className="absolute w-3 h-3 rounded-full top-2" style={{ backgroundColor: '#2c5f6f', left: '-7px' }}></div>
                        <h4 className="text-white font-semibold mb-1">{edu.degree}</h4>
                        <p className="text-sm mb-2" style={{ color: '#2c5f6f' }}>{edu.duration}</p>
                        <p className="text-gray-400 text-sm mb-1">{edu.institution}</p>
                        <p className="text-gray-500 text-sm mb-1">{edu.majors}</p>
                        <p className="text-sm font-semibold" style={{ color: '#2c5f6f' }}>{edu.grade}</p>
                      </div>
                    ))}
                  </div>

                  {/* Experience */}
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(44, 95, 111, 0.2)' }}>
                        <Briefcase style={{ color: '#2c5f6f' }} size={24} />
                      </div>
                      <h3 className="text-lg lg:text-xl font-bold text-white">Experience</h3>
                    </div>

                    {experience.map((exp, idx) => (
                      <div key={idx} className="mb-6 relative pl-6 border-l-2" style={{ borderColor: 'rgba(44, 95, 111, 0.4)' }}>
                        <div className="absolute w-3 h-3 rounded-full top-2" style={{ backgroundColor: '#2c5f6f', left: '-7px' }}></div>
                        <h4 className="text-white font-semibold mb-1">{exp.title}</h4>
                        <p className="text-sm mb-2" style={{ color: '#2c5f6f' }}>{exp.duration}</p>
                        <p className="text-gray-400 text-sm mb-2">{exp.company}</p>
                        <p className="text-gray-500 text-sm">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Portfolio Tab */}
            {activeTab === 'portfolio' && (
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 inline-block pb-2" style={{ borderBottom: '2px solid #2c5f6f' }}>Portfolio</h2>
                <p className="text-gray-400 mb-8 mt-6">
                  Here are some of my featured projects from Github, showcasing my expertise across different technologies and domains.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 lg:gap-6 mb-8">
                  {projects.map((project, idx) => (
                    <a
                      key={idx}
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border rounded-lg p-4 lg:p-6 transition-all duration-300 group cursor-pointer block"
                      style={{ 
                        background: 'linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%)',
                        borderColor: 'rgba(44, 95, 111, 0.4)',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#2c5f6f';
                        e.currentTarget.style.boxShadow = '0 0 60px rgba(44, 95, 111, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-8px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(44, 95, 111, 0.4)';
                        e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.8)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(44, 95, 111, 0.2)' }}>
                          <Github style={{ color: '#2c5f6f' }} size={24} />
                        </div>
                        <ExternalLink className="text-gray-500 transition-colors duration-300" size={20}
                          onMouseEnter={(e) => e.currentTarget.style.color = '#2c5f6f'}
                          onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}
                        />
                      </div>
                      <h4 className="text-white font-semibold mb-2">
                        {project.name}
                      </h4>
                      <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                      <span className="inline-flex items-center gap-2 text-xs text-gray-400">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#2c5f6f' }}></span>
                        {project.tech}
                      </span>
                    </a>
                  ))}
                </div>

                <div className="flex justify-center">
                  <a
                    href="https://github.com/Fatima-Shahid11"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 lg:px-8 py-3 rounded-lg font-semibold transition-all duration-300"
                    style={{ 
                      backgroundColor: '#2c5f6f',
                      color: 'white'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#3a7a8f';
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(44, 95, 111, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#2c5f6f';
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <Github size={20} />
                    View All Repositories
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;