import React, { useState, useEffect, useCallback } from 'react';
import { EditorPanel } from './components/EditorPanel.jsx';
import { PreviewPanel } from './components/PreviewPanel.jsx';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { INITIAL_PROFILE, INITIAL_SOCIALS, INITIAL_SKILLS, INITIAL_WIDGETS, INITIAL_PROJECTS } from './constants.jsx';
import { generateMarkdown } from './utils/markdownGenerator.js';

const App = () => {
    const [profile, setProfile] = useState(INITIAL_PROFILE);
    const [socials, setSocials] = useState(INITIAL_SOCIALS);
    const [skills, setSkills] = useState(INITIAL_SKILLS);
    const [widgets, setWidgets] = useState(INITIAL_WIDGETS);
    const [projects, setProjects] = useState(INITIAL_PROJECTS);
    const [markdown, setMarkdown] = useState('');

    const handleMarkdownGeneration = useCallback(() => {
        const newMarkdown = generateMarkdown(profile, socials, skills, widgets, projects);
        setMarkdown(newMarkdown);
    }, [profile, socials, skills, widgets, projects]);

    useEffect(() => {
        handleMarkdownGeneration();
    }, [handleMarkdownGeneration]);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto p-4 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                <EditorPanel
                    profile={profile}
                    setProfile={setProfile}
                    socials={socials}
                    setSocials={setSocials}
                    skills={skills}
                    setSkills={setSkills}
                    widgets={widgets}
                    setWidgets={setWidgets}
                    projects={projects}
                    setProjects={setProjects}
                />
                <PreviewPanel markdown={markdown} />
            </main>
            <Footer />
        </div>
    );
};

export default App;