// app/components/Portfolio.js
"use client";

import { FaGithub, FaLinkedin, FaFilePdf, FaRegEnvelope, FaStar, FaCodeBranch, FaTwitter } from "react-icons/fa";
import { SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiJavascript, SiPython } from "react-icons/si";
import Image from "next/image";
import { motion } from "framer-motion";

const languageIcons = {
  JavaScript: <SiJavascript className="text-[#f7df1e]" />,
  TypeScript: <SiTypescript className="text-[#3178c6]" />,
  Python: <SiPython className="text-[#3572A5]" />,
  CSS: <SiTailwindcss className="text-[#06b6d4]" />,
  HTML: <FaCodeBranch className="text-[#e34f26]" />,
  React: <SiReact className="text-[#61dafb]" />,
  Nextjs: <SiNextdotjs className="text-black dark:text-white" />
};

export default function Portfolio({ data }) {
  const stats = [
    { value: data?.userData?.public_repos, label: "Public Repositories" },
    { value: data?.userData?.followers, label: "GitHub Followers" },
    { value: data?.repos.filter(repo => !repo.fork).length, label: "Original Projects" }
  ];

  const topLanguages = Array.from(
    new Set(data?.repos.map(repo => repo.language).filter(Boolean)
  )).slice(0, 6)

  const featuredRepos = data?.repos
    .filter(repo => !repo.fork)
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-neutral-800 font-sans antialiased">
      {/* Hero Section */}
      <header className="max-w-6xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <Image
              src={data?.userData?.avatar_url}
              alt={`${data?.userData?.name}'s Profile`}
              width={200}
              height={200}
              className="rounded-full mx-auto border-8 border-white shadow-xl"
              priority
            />
          </div>
          <h1 className="text-5xl font-bold text-neutral-900 mb-4 leading-tight">
            {data?.userData?.name}
          </h1>
          <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            {data?.userData?.bio}
          </p>
          <div className="flex justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              href={data?.userData?.html_url}
              className="bg-neutral-900 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-neutral-800 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub /> GitHub Profile
            </motion.a>
            {data?.email && (
              <motion.a
                whileHover={{ scale: 1.05 }}
                href={`mailto:${data?.email}`}
                className="border-2 border-neutral-900 text-neutral-900 px-6 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-neutral-50 transition-colors"
              >
                <FaRegEnvelope /> Contact Me
              </motion.a>
            )}
          </div>
        </motion.div>
      </header>

      {/* Key Metrics */}
      <section className="bg-neutral-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-sm"
            >
              <div className="text-4xl font-bold text-neutral-900 mb-2">
                {stat.value}
              </div>
              <div className="text-neutral-600 text-sm uppercase tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technical Expertise */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">
            Technical Expertise
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {topLanguages.map((language, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="text-4xl mb-4 text-neutral-900">
                  {languageIcons[language] || <FaCodeBranch />}
                </div>
                <div className="text-sm font-medium text-neutral-900">
                  {language}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Project Showcase */}
      <section className="bg-neutral-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredRepos?.map((repo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                      {repo.name}
                    </h3>
                    <p className="text-sm text-neutral-600">
                      {repo.description || "No description provided"}
                    </p>
                  </div>
                  <a
                    href={repo.html_url}
                    className="text-neutral-600 hover:text-neutral-900"
                    aria-label="View on GitHub"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub size={20} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-neutral-600">
                  {repo.language && (
                    <div className="flex items-center gap-2">
                      {languageIcons[repo.language]}
                      {repo.language}
                    </div>
                  )}
                  {repo.stargazers_count > 0 && (
                    <div className="flex items-center gap-2">
                      <FaStar />
                      {repo.stargazers_count}
                    </div>
                  )}
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      className="text-blue-600 hover:underline flex items-center gap-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-6 mb-8">
            <a
              href={data?.userData?.html_url}
              className="text-neutral-300 hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </a>
            {data?.userData?.twitter_username && (
              <a
                href={`https://twitter.com/${data.userData.twitter_username}`}
                className="text-neutral-300 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaTwitter size={24} />
              </a>
            )}
          </div>
          <p className="text-neutral-400 text-sm">
            © {new Date().getFullYear()} {data?.userData?.name}. All rights reserved.
            Built by CodeFolio
          </p>
        </div>
      </footer>
    </div>
  );
}