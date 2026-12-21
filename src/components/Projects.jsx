import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaApple } from 'react-icons/fa';
import { projects, categories } from '../data/projects';

const Projects = () => {
  const [active, setActive] = useState('All');
  const list = projects.filter((p) => active === 'All' || p.category === active);

  return (
    <section id="projects" className="py-24 px-6 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-primary-600 dark:text-primary-400 mb-3">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
            Apps &amp; Websites I've Shipped
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            iOS apps live on the App Store, plus the STAYGO website.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === c
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-500'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 justify-center">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article
                layout
                key={p.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col rounded-2xl p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-2xl hover:shadow-primary-600/10 transition-shadow"
              >
                {p.featured && (
                  <span className="absolute top-4 right-4 text-xs font-semibold px-2 py-1 rounded-full bg-primary-100 text-primary-700 dark:bg-primary-800/60 dark:text-primary-300">
                    Featured
                  </span>
                )}
                <div
                  className={`w-20 h-20 mb-4 overflow-hidden shadow-lg shadow-slate-900/20 group-hover:rotate-3 transition-transform ${
                    p.logo
                      ? 'rounded-2xl bg-slate-100 dark:bg-slate-200 p-2 flex items-center justify-center'
                      : 'rounded-[22%]'
                  }`}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${p.image}`}
                    alt={`${p.name} icon`}
                    loading="lazy"
                    className={p.logo ? 'w-full h-full object-contain' : 'w-full h-full object-cover'}
                  />
                </div>
                <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {p.category}
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{p.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 flex-1">{p.summary}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-slate-100 dark:border-slate-700">
                  {p.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      {l.url.includes('apple.com') ? <FaApple /> : l.url.includes('github.com') ? <FaGithub /> : <FaExternalLinkAlt />}
                      {l.label}
                    </a>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
