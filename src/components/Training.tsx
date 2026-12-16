'use client';

import { motion } from 'framer-motion';

const programs = [
  {
    provider: 'Great Learning',
    title: 'All About .NET and Angular',
    dates: 'March 2026 – April 2026',
    description: 'Built REST APIs with C# and ASP.NET Web API and connected them to an Angular frontend using TypeScript.',
    tools: ['C#', 'ASP.NET Web API', 'Angular', 'TypeScript'],
    accent: 'text-cyan-200',
  },
  {
    provider: 'GeeksforGeeks',
    title: 'Machine Learning and Data Science',
    dates: 'June 2023 – July 2023',
    description: 'Practiced data modeling and machine learning using Python notebooks in Google Colab and spreadsheets in Excel.',
    tools: ['Python', 'Excel', 'Google Colab'],
    accent: 'text-emerald-200',
  },
];

export default function Training() {
  return (
    <section id="training" aria-labelledby="training-heading" className="px-5">
      <div className="mx-auto max-w-5xl">
        <h2 id="training-heading" className="mb-10 text-center text-4xl md:text-5xl">
          Training
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {programs.map(program => (
            <motion.article
              key={program.provider}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              className="panel flex flex-col gap-4 p-7 sm:p-9"
            >
              <p className={`text-sm font-medium ${program.accent}`}>{program.dates}</p>
              <h3 className="text-2xl font-bold">{program.provider}</h3>
              <p className="text-lg font-medium">{program.title}</p>
              <p className="leading-relaxed text-slate-300">{program.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                {program.tools.map(tool => (
                  <li key={tool} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm">
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
