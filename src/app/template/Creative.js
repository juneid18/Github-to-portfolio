// app/components/CreativePortfolio.js
"use client";

import { FaGithub, FaLinkedin, FaFileDownload, FaCode, FaRocket, FaStar, FaRegEnvelope, FaTwitter } from "react-icons/fa";
import { SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiJavascript } from "react-icons/si";
import { motion } from "framer-motion";
import Image from "next/image";
import { RiContactsFill } from "react-icons/ri";

const CreativePortfolio = ({ data }) => {
  const featuredRepos = data?.repos
    .filter(repo => !repo.fork)
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 4);

  const skills = [
    { name: "React", icon: <SiReact className="text-[#61DAFB]" />, color: "from-[#61DAFB] to-[#2186C4]" },
    { name: "Next.js", icon: <SiNextdotjs className="text-black" />, color: "from-black to-[#363636]" },
    { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" />, color: "from-[#3178C6] to-[#2B6CB0]" },
    { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" />, color: "from-[#F7DF1E] to-[#D6BA32]" },
    { name: "Tailwind", icon: <SiTailwindcss className="text-[#06B6D4]" />, color: "from-[#06B6D4] to-[#0891B2]" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-gray-100 font-sans overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute w-[500px] h-[500px] bg-[#2563EB]/20 blur-3xl -top-64 -left-64 rounded-full" />
      <div className="absolute w-[400px] h-[400px] bg-[#8B5CF6]/20 blur-3xl -bottom-64 -right-64 rounded-full" />

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 space-y-8"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {data?.userData?.name}
          </h1>
          <p className="text-xl text-gray-300">{data?.userData?.bio}</p>
          <div className="flex gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={data?.userData?.html_url}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              target="_blank"
              rel="noopener"
            >
              <FaGithub className="text-xl" /> GitHub Profile
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`mailto:${data?.email}`}
              className="flex items-center gap-2 px-6 py-3 border border-blue-600 rounded-lg hover:bg-blue-600/20 transition-colors"
            >
              <RiContactsFill className="text-xl" /> Contact me
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 blur-2xl opacity-30 rounded-2xl" />
          <Image
            src={data?.userData?.avatar_url}
            alt={data?.userData?.name}
            width={500}
            height={500}
            className="relative z-10 w-full h-auto rounded-2xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="relative py-20 bg-black/20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Technical Arsenal
            </span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-6 rounded-xl bg-gradient-to-br ${skill.color} hover:shadow-xl transition-all"
              >
                <div className="absolute inset-0 bg-black/50 rounded-xl group-hover:opacity-0 transition-opacity" />
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <span className="text-4xl">{skill?.icon}</span>
                  <span className="text-lg font-medium">{skill?.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Featured Creations
            </span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredRepos?.map((repo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-2xl p-8 hover:shadow-2xl transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold">{repo?.name}</h3>
                    <a
                      href={repo?.html_url}
                      className="text-gray-400 hover:text-white transition-colors"
                      target="_blank"
                      rel="noopener"
                    >
                      <FaGithub className="text-2xl" />
                    </a>
                  </div>
                  <p className="text-gray-400 mb-6">
                    {repo?.description || "No description provided"}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    {repo?.language && (
                      <div className="flex items-center gap-2">
                        <FaCode className="text-blue-400" />
                        {repo?.language}
                      </div>
                    )}
                    {repo?.stargazers_count > 0 && (
                      <div className="flex items-center gap-2">
                        <FaStar className="text-yellow-400" />
                        {repo?.stargazers_count}
                      </div>
                    )}
                    {repo?.homepage && (
                      <a
                        href={repo?.homepage}
                        className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                        target="_blank"
                        rel="noopener"
                      >
                        <FaRocket className="animate-pulse" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Let&apos;s Create Together
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Have an exciting project in mind? Let&apos;s turn your ideas into reality!
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={`mailto:${data?.email}`}
            className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-lg font-medium hover:shadow-xl transition-all"
          >
            <FaRegEnvelope className="text-xl" />
            Get in Touch
          </motion.a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-gray-400">
            © {new Date().getFullYear()} {data?.userData?.name}. All rights reserved by CodeFolio
          </div>
          <div className="flex gap-6">
            <a
              href={data?.userData?.html_url}
              className="text-gray-400 hover:text-white transition-colors"
              target="_blank"
              rel="noopener"
            >
              <FaGithub className="text-2xl" />
            </a>
            {data?.userData?.twitter_username && (
              <a
                href={`https://twitter.com/${data?.userData?.twitter_username}`}
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener"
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

export default CreativePortfolio;