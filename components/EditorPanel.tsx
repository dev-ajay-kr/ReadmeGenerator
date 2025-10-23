import React, { useState } from 'react';
import { getAiSummary } from '../services/geminiService.js';

const Section = ({ title, children }) => (
    <div className="bg-slate-800 rounded-lg p-4 mb-4">
        <h3 className="text-lg font-semibold text-cyan-400 mb-3 border-b border-slate-600 pb-2">{title}</h3>
        {children}
    </div>
);

export const EditorPanel = ({
    profile, setProfile, socials, setSocials, skills, setSkills, widgets, setWidgets, projects, setProjects
}) => {
    const [isAiLoading, setIsAiLoading] = useState(false);
    const [skillSearch, setSkillSearch] = useState('');

    const handleProfileChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSocialToggle = (id) => {
        setSocials(socials.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
    };

    const handleSkillToggle = (id) => {
        setSkills(skills.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
    };

    const handleWidgetToggle = (id) => {
        setWidgets(widgets.map(w => w.id === id ? { ...w, enabled: !w.enabled } : w));
    };
    
    const handleProjectChange = (id, field, value) => {
        setProjects(projects.map(p => p.id === id ? { ...p, [field]: value } : p));
    };

    const addProject = () => {
        setProjects([...projects, { id: Date.now(), name: '', url: '', description: '' }]);
    };

    const removeProject = (id) => {
        setProjects(projects.filter(p => p.id !== id));
    };

    const handleAiSummary = async () => {
        setIsAiLoading(true);
        const enabledSkills = skills.filter(s => s.enabled).map(s => s.name);
        const enabledWidgets = widgets.filter(w => w.enabled).map(w => w.name);
        const summary = await getAiSummary(profile.tagline, enabledSkills, enabledWidgets);
        setProfile({ ...profile, summary });
        setIsAiLoading(false);
    };

    const filteredSkills = skills.filter(skill =>
        skill.name.toLowerCase().includes(skillSearch.toLowerCase())
    );

    return (
        <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 h-full max-h-[calc(100vh-150px)] overflow-y-auto">
            <Section title="Profile Details">
                <div className="space-y-3">
                    <label className="block">
                        <span className="text-slate-400">Name</span>
                        <input type="text" name="name" value={profile.name} onChange={handleProfileChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500" />
                    </label>
                    <label className="block">
                        <span className="text-slate-400">Tagline</span>
                        <input type="text" name="tagline" value={profile.tagline} onChange={handleProfileChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500" />
                    </label>
                     <label className="block">
                        <span className="text-slate-400">GitHub Username</span>
                        <input type="text" name="githubUsername" value={profile.githubUsername} onChange={handleProfileChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500" />
                    </label>
                </div>
            </Section>

            <Section title="About Me Summary">
                <textarea name="summary" value={profile.summary} onChange={handleProfileChange} rows={4} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500"></textarea>
                <div className="flex items-center mt-2 space-x-2">
                    <button onClick={handleAiSummary} disabled={isAiLoading} className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:bg-slate-500 disabled:cursor-not-allowed">
                         {isAiLoading ? (
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                         ) : '✨'}
                        {isAiLoading ? 'Generating...' : 'Suggest Summary with AI'}
                    </button>
                    <div className="relative group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 cursor-help" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2 bg-slate-700 text-slate-200 text-xs text-center rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            For your security, the Gemini API key is managed by the environment. This app is designed to run where the key is provided automatically.
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-slate-700"></div>
                        </div>
                    </div>
                </div>
            </Section>

             <Section title="My Projects">
                <div className="space-y-4">
                    {projects.map((project, index) => (
                        <div key={project.id} className="p-3 bg-slate-700/50 rounded-md border border-slate-600">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-slate-300">Project #{index + 1}</span>
                                <button onClick={() => removeProject(project.id)} className="text-red-400 hover:text-red-300 text-xs font-bold">REMOVE</button>
                            </div>
                            <div className="space-y-2">
                                <input type="text" placeholder="Project Name" value={project.name} onChange={(e) => handleProjectChange(project.id, 'name', e.target.value)} className="block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500" />
                                <input type="text" placeholder="https://github.com/user/repo" value={project.url} onChange={(e) => handleProjectChange(project.id, 'url', e.target.value)} className="block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500" />
                                <textarea placeholder="A brief description of the project" value={project.description} onChange={(e) => handleProjectChange(project.id, 'description', e.target.value)} rows={2} className="block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500"></textarea>
                            </div>
                        </div>
                    ))}
                </div>
                <button onClick={addProject} className="mt-3 w-full px-4 py-2 border border-dashed border-slate-600 text-sm font-medium rounded-md shadow-sm text-slate-300 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500">
                    + Add Project
                </button>
            </Section>

            <Section title="Social & Professional Links">
                <div className="space-y-2">
                    {socials.map(social => (
                        <label key={social.id} className="flex items-center justify-between p-2 bg-slate-700 rounded-md">
                           <div className="flex items-center gap-3">
                            {social.icon}
                            <span>{social.name}</span>
                           </div>
                           <input type="checkbox" checked={social.enabled} onChange={() => handleSocialToggle(social.id)} className="h-4 w-4 rounded bg-slate-600 border-slate-500 text-cyan-600 focus:ring-cyan-500"/>
                        </label>
                    ))}
                </div>
            </Section>

            <Section title="Skills & Technologies">
                 <input
                    type="text"
                    placeholder="Search skills..."
                    value={skillSearch}
                    onChange={(e) => setSkillSearch(e.target.value)}
                    className="w-full bg-slate-900/80 border-slate-600 rounded-md shadow-sm mb-4 px-3 py-2 focus:ring-cyan-500 focus:border-cyan-500"
                    aria-label="Search skills"
                />
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
                    {filteredSkills.map(skill => (
                        <div key={skill.id} title={skill.name} className={`flex flex-col items-center p-2 rounded-md cursor-pointer transition-all ${skill.enabled ? 'bg-cyan-500/20 ring-1 ring-cyan-500' : 'bg-slate-700 hover:bg-slate-600'}`} onClick={() => handleSkillToggle(skill.id)}>
                            <img src={skill.iconUrl} alt={skill.name} className="w-8 h-8"/>
                            <span className="text-xs mt-1 text-center truncate w-full">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </Section>

            <Section title="GitHub Widgets">
                 <div className="space-y-2">
                    {widgets.map(widget => (
                        <label key={widget.id} className="flex items-center justify-between p-2 bg-slate-700 rounded-md">
                           <span>{widget.name}</span>
                           <input type="checkbox" checked={widget.enabled} onChange={() => handleWidgetToggle(widget.id)} className="h-4 w-4 rounded bg-slate-600 border-slate-500 text-cyan-600 focus:ring-cyan-500"/>
                        </label>
                    ))}
                </div>
            </Section>
        </div>
    );
};