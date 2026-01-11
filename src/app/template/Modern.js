// app/components/ModernPortfolio.js
"use client";

import { FaGithub, FaLinkedin, FaFileDownload, FaCode, FaStar, FaRocket, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from "next/image";
// import { TechIcons } from "@/components/TechIcons"; // Create a separate icon component

const ModernPortfolio = ({ data }) => {
  const featuredRepos = data?.repos
    ?.filter(repo => !repo?.fork)
    ?.sort((a, b) => new Date(b?.pushed_at) - new Date(a?.pushed_at))
    ?.slice(0, 4) || [];

  const topLanguages = Array.from(
    new Set(data?.repos?.map(repo => repo?.language)?.filter(Boolean))
  )?.slice(0, 6) || [];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative group lg:w-1/2"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl transform rotate-2 scale-105 opacity-20 group-hover:opacity-30 transition-opacity" />
            <Image
              src={data?.userData?.avatar_url || '/default-avatar.png'}
              alt={data?.userData?.name || 'Profile picture'}
              width={600}
              height={600}
              className="relative z-10 rounded-3xl shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 space-y-6"
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              {data?.userData?.name || 'Full Stack Developer'}
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-300">
              {data?.userData?.bio || 'Passionate developer creating digital experiences'}
            </p>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                href={data?.userData?.html_url}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 px-6 py-3 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors"
              >
                <FaGithub className="text-xl" />
                GitHub Profile
              </motion.a>
              
              {data?.email && (
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  href={`mailto:${data.email}`}
                  className="flex items-center gap-2 px-6 py-3 border-2 border-neutral-300 dark:border-neutral-600 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                  <FaFileDownload className="text-xl" />
                  Contact Me
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-white dark:bg-neutral-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {topLanguages?.map((language, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center p-6 bg-neutral-50 dark:bg-neutral-700 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                {/* <TechIcons language={language} className="text-4xl mb-4" /> */}
                <span className="font-medium">{language}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredRepos?.map((repo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-neutral-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">
                    {repo?.name || 'Project'}
                  </h3>
                  <a
                    href={repo?.html_url}
                    target="_blank"
                    rel="noopener"
                    className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                  >
                    <FaGithub className="text-2xl" />
                  </a>
                </div>
                <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                  {repo?.description || 'No description available'}
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  {repo?.language && (
                    <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full">
                      <FaCode />
                      {repo.language}
                    </div>
                  )}
                  {repo?.stargazers_count > 0 && (
                    <div className="flex items-center gap-2 px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full">
                      <FaStar />
                      {repo.stargazers_count}
                    </div>
                  )}
                  {repo?.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener"
                      className="flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full hover:opacity-80"
                    >
                      <FaRocket />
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
      <footer className="border-t border-neutral-200 dark:border-neutral-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-neutral-600 dark:text-neutral-400 text-center md:text-left">
            © {new Date().getFullYear()} {data?.userData?.name || 'Portfolio'}. All rights reserved by CodeFolio
          </div>
          <div className="flex gap-6">
            <a
              href={data?.userData?.html_url}
              target="_blank"
              rel="noopener"
              className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              <FaGithub className="text-2xl" />
            </a>
            {data?.userData?.twitter_username && (
              <a
                href={`https://twitter.com/${data.userData.twitter_username}`}
                target="_blank"
                rel="noopener"
                className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
              >
                <FaTwitter className="text-2xl" />
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ModernPortfolio;