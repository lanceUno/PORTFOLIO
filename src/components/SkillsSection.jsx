import React, { act, useState } from 'react';
import { cn } from '@/lib/utils';

const skills =[
    //fontend skills
    {name: "HTML/CSS", level: 95, Category: "frontend"},
    {name: "JavaScript", level: 90, Category: "frontend"},
    {name: "React", level: 90, Category: "frontend"},
    {name: "TypeScript", level: 85, Category: "frontend"},
    {name: "Tailwind CSS", level: 90, Category: "frontend"},
    {name: "Next.js", level: 80, Category: "frontend"},

    //backend skills
    {name: "Node.js", level: 80, Category: "backend"},
    {name: "Express.js", level: 75, Category: "backend"},
    {name: "MongoDB", level: 70, Category: "backend"},
    {name: "PostgreSQL", level: 65, Category: "backend"},
    {name: "GraphQL", level: 60, Category: "backend"},

    //tools and technologies
    {name: "Git", level: 85, Category: "tools"},
    {name: "Docker", level: 70, Category: "tools"},
    {name: "Figma", level: 75, Category: "tools"},
    {name: "VS Code", level: 95, Category: "tools"},
    {name: "Photoshop", level: 80, Category: "tools"},
    {name: "Microsoft Office", level: 80, Category: "tools"},
];

const categories = ["all", "frontend", "backend", "tools"];

export const SkillSection = () => {
    
    const [activeCategory, setActiveCategory] = useState("all");
    const filteredSkills = skills.filter((skill) => activeCategory === "all" || skill.Category === activeCategory);

    return ( 
        <section id="skills" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    My <span className="text-primary"> Skills</span>
                </h2>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category, key) => (
                        <button 
                        key={key} 
                        onClick={() => setActiveCategory(category)}
                        className={cn("px-5 py-2 rounded-full transition-colors duration-300",
                            activeCategory === category ? "bg-primary text-primary-foreground" : "bg-secondary/70 text-foreground hover: bd-secondary"
                        )}>{category}</button>
                    ))}
                </div>

                <div className="grid grid-col-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSkills.map((skill, key) => (
                        <div key={key} className="bg-card p-6 rounded-lg shadow-xs card-hover">
                            <div className="text-left mb-4">
                                <h3 className="font-semibold text-lg">{skill.name}</h3>
                            </div>
                            <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                                <div className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out" 
                                style={{width: skill.level + "%"}} />
                                </div>
                                <div className="text-right mt-1">
                                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                                </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
