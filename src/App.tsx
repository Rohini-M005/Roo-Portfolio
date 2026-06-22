import React from "react";
import {
  Github,
  Linkedin,
  Mail,
  Code,
  Database,
  Cloud,
  Shield,
  Brain,
  Sparkles,
  ArrowUpRight,
  Coffee,
  Users,
  Award,
  GraduationCap,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.97]);

  return (
    <div className="min-h-screen bg-[#F7F2EA] text-[#2B2420] font-sans selection:bg-[#C1542C] selection:text-[#F7F2EA]">
      {/* Reading progress line */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#C1542C] origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <nav className="fixed w-full z-40 bg-[#F7F2EA]/90 backdrop-blur-sm border-b border-[#2B2420]/10">
        <div className="container mx-auto px-6 md:px-10 py-5">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-display text-xl tracking-tight"
            >
              Rohini M.
            </motion.div>
            <div className="hidden md:flex items-center space-x-9">
              <NavLink href="#home">Home</NavLink>
              <NavLink href="#about">Experience</NavLink>
              <NavLink href="#skills">Skills</NavLink>
              <NavLink href="#projects">Work</NavLink>
              <NavLink href="#leadership">Leadership</NavLink>
              <NavLink href="#contact">Contact</NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero — editorial, asymmetric */}
      <section
        id="home"
        className="min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden"
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[15%] right-[8%] w-72 h-72 rounded-full bg-[#E8D5C4]/60 blur-3xl" />
          <div className="absolute bottom-[10%] left-[5%] w-96 h-96 rounded-full bg-[#8A7B4F]/10 blur-3xl" />
        </div>

        <div className="container mx-auto px-6 md:px-10">
          <motion.div style={{ opacity, scale }} className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-2 mb-8 font-mono text-xs tracking-[0.2em] uppercase text-[#8A7B4F]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Specialist Programmer · Infosys</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-[15vw] md:text-8xl lg:text-9xl leading-[0.9] tracking-tight mb-10"
            >
              Rohini
              <br />
              <span className="relative inline-block">
                M.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 16"
                  fill="none"
                  preserveAspectRatio="none"
                  style={{ height: "0.12em" }}
                >
                  <path
                    d="M2 10C50 4 100 14 150 8C200 2 250 12 298 6"
                    stroke="#C1542C"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <div className="grid md:grid-cols-12 gap-8 items-start">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="md:col-span-7 text-xl md:text-2xl leading-relaxed text-[#2B2420]/80 font-light"
              >
                I'm a Specialist Programmer at Infosys with a background in
                Artificial Intelligence and Data Science, passionate about
                building intelligent systems that solve real problems in
                security, analytics, and decision-making.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="md:col-span-5 md:pl-8 md:border-l border-[#2B2420]/15"
              >
                <p className="text-[#2B2420]/60 leading-relaxed mb-6">
                  Graduated with a 9.41 CGPA in AI & Data Science from
                  Siddaganga Institute of Technology. Drawn to Machine
                  Learning, Cloud Computing, Cybersecurity, and Generative
                  AI — and how they intersect to build smarter, safer
                  software.
                </p>
                <motion.a
                  href="#contact"
                  className="group inline-flex items-center space-x-2 px-6 py-3 bg-[#2B2420] text-[#F7F2EA] rounded-full font-medium hover:bg-[#C1542C] transition-colors duration-300"
                  whileHover={{ x: 2 }}
                >
                  <span>Let's connect</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience */}
      <section id="about" className="py-28 border-t border-[#2B2420]/10">
        <div className="container mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="flex items-baseline justify-between mb-16 flex-wrap gap-4">
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                Experience
              </h2>
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#8A7B4F]">
                Current Role
              </span>
            </div>

            <div className="space-y-0">
              <ExperienceRow
                index="01"
                role="Specialist Programmer"
                company="Infosys"
                period="Oct 2025 — Present"
                description="Completed intensive training in C#, ASP.NET Core, Entity Framework Core, Angular, SQL Server, and full-stack development, then applied it by building GigaChat, a full-stack real-time chat application on the .NET and Angular stack. Built enterprise-grade web applications following software engineering best practices, developed and integrated REST APIs with relational databases, and gained hands-on experience with Agentic AI, Semantic Kernel, and AI application orchestration."
                tags={["ASP.NET Core", "Angular", "Entity Framework Core", "REST APIs", "Agentic AI"]}
                icon={<Code className="w-5 h-5" />}
                last
              />
            </div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-4 pt-10 border-t border-[#2B2420]/10"
            >
              <div className="flex items-baseline justify-between mb-10 flex-wrap gap-4">
                <h3 className="font-display text-2xl md:text-3xl tracking-tight">
                  Education
                </h3>
              </div>

              <div className="grid md:grid-cols-12 gap-6 mb-10">
                <div className="md:col-span-1 font-mono text-sm text-[#8A7B4F]">01</div>
                <div className="md:col-span-3 flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#E8D5C4] flex items-center justify-center text-[#C1542C] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg leading-snug">
                      B.E., AI & Data Science
                    </h4>
                    <p className="text-[#8A7B4F] text-sm">
                      Siddaganga Institute of Technology
                    </p>
                  </div>
                </div>
                <div className="md:col-span-8">
                  <p className="font-mono text-xs tracking-wider uppercase text-[#2B2420]/40 mb-3">
                    2021 - 2025 · CGPA 9.41/10.00
                  </p>
                  <p className="text-[#2B2420]/75 leading-relaxed mb-4">
                    Core coursework spanning Data Structures and Algorithms,
                    Machine Learning, Deep Learning, Cloud Computing,
                    Distributed Data Storage Management, Generative AI, and
                    Information Security.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-12 gap-6">
                <div className="md:col-span-1 font-mono text-sm text-[#8A7B4F]">02</div>
                <div className="md:col-span-3 flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#E8D5C4] flex items-center justify-center text-[#C1542C] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg leading-snug">
                      Pre-University
                    </h4>
                    <p className="text-[#8A7B4F] text-sm">
                      Sri Chaitanya PU College
                    </p>
                  </div>
                </div>
                <div className="md:col-span-8">
                  <p className="font-mono text-xs tracking-wider uppercase text-[#2B2420]/40 mb-3">
                    96.8%
                  </p>
                  <p className="text-[#2B2420]/75 leading-relaxed">
                    Strong foundation in Mathematics, Physics, Chemistry,
                    and Computer Science.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-6 mt-16 pt-10 border-t border-[#2B2420]/10"
            >
              <Stat number="9.41" label="CGPA / 10.00" />
              <Stat number="5+" label="Projects" />
              <Stat number="2" label="Leadership Roles" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-28 border-t border-[#2B2420]/10 bg-[#EFE6D8]/50">
        <div className="container mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="mb-16">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#8A7B4F] block mb-3">
                Capabilities
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                Skills & expertise
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#2B2420]/10 border border-[#2B2420]/10 rounded-2xl overflow-hidden">
              <SkillCard
                icon={<Code className="w-5 h-5" />}
                title="Programming Languages"
                skills={["Python", "C#", "C++", "C", "R Programming"]}
              />
              <SkillCard
                icon={<Code className="w-5 h-5" />}
                title="Full-Stack Development"
                skills={["ASP.NET Core", "Entity Framework Core", "Angular", "REST APIs", "React", "TypeScript"]}
              />
              <SkillCard
                icon={<Brain className="w-5 h-5" />}
                title="AI & Generative AI"
                skills={["Agentic AI", "Semantic Kernel", "LLMs", "Prompt Engineering"]}
              />
              <SkillCard
                icon={<Sparkles className="w-5 h-5" />}
                title="Machine Learning & Deep Learning"
                skills={["Supervised Learning", "Classification", "Clustering", "CNNs", "Image Classification"]}
              />
              <SkillCard
                icon={<Database className="w-5 h-5" />}
                title="Database Technologies"
                skills={["MS SQL Server", "MongoDB", "MongoDB Atlas", "Query Optimization"]}
              />
              <SkillCard
                icon={<Shield className="w-5 h-5" />}
                title="Cybersecurity & Cloud"
                skills={["Cloud Computing", "AES Encryption", "OAuth 2.0", "Vulnerability Assessment"]}
              />
              <SkillCard
                icon={<Code className="w-5 h-5" />}
                title="Tools & DevOps"
                skills={["Azure DevOps", "Postman", "Swagger", "Git"]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-28 border-t border-[#2B2420]/10">
        <div className="container mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="mb-16">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#8A7B4F] block mb-3">
                Selected work
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                Projects
              </h2>
            </div>

            <div className="divide-y divide-[#2B2420]/10 border-t border-b border-[#2B2420]/10">
              <ProjectRow
                index="01"
                title="GigaChat"
                description="A full-stack real-time chat application built on the .NET and Angular stack during Infosys training — implementing REST APIs, relational database integration, and enterprise-grade software engineering practices end to end."
                tags={["ASP.NET Core", "Angular", "Entity Framework Core", "SQL Server", "REST API"]}
              />
              <ProjectRow
                index="02"
                title="Data Leakage Detection and Management Using Cloud Computing"
                description="A system to protect sensitive cloud-based information from unauthorized access and leakage — monitoring data movement while implementing encryption and authentication. Worked on secure authentication architecture, encryption workflows, and monitoring functionality."
                tags={["React", "TypeScript", "MongoDB Atlas", "AES Encryption", "OAuth 2.0"]}
              />
              <ProjectRow
                index="03"
                title="Animal Image Classification Using Machine Learning"
                description="Classified animal images from the CIFAR-10 dataset using Convolutional Neural Networks. Handled data preprocessing, image normalization, model training, and performance evaluation."
                tags={["Python", "Deep Learning", "CNN", "CIFAR-10"]}
              />
              <ProjectRow
                index="04"
                title="Udemy Course Subscriber Analysis and Clustering"
                description="Analyzed subscriber behavior across online courses and identified meaningful groups using K-Means clustering, helping uncover patterns that could improve course offerings."
                tags={["R Programming", "R Studio", "K-Means Clustering"]}
              />
              <ProjectRow
                index="05"
                title="Blood Bank Management System"
                description="A database system to streamline blood donation and distribution, helping hospitals and blood banks track donor records, inventory, and distribution details."
                tags={["DBMS", "SQL"]}
              />
              <ProjectRow
                index="06"
                title="Website Vulnerability Assessment Tool"
                description="A security assessment application that identifies website vulnerabilities through automated scanning, integrating the OWASP ZAP API with a Python GUI and generating detailed PDF reports."
                tags={["Python", "CustomTkinter", "OWASP ZAP API"]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Leadership & Certifications */}
      <section id="leadership" className="py-28 border-t border-[#2B2420]/10 bg-[#EFE6D8]/50">
        <div className="container mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="mb-16">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#8A7B4F] block mb-3">
                Beyond the code
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                Leadership & growth
              </h2>
            </div>

            {/* Leadership */}
            <div className="grid md:grid-cols-2 gap-px bg-[#2B2420]/10 border border-[#2B2420]/10 rounded-2xl overflow-hidden mb-12">
              <div className="bg-[#F7F2EA] p-8">
                <div className="w-10 h-10 rounded-full bg-[#C1542C]/10 flex items-center justify-center text-[#C1542C] mb-5">
                  <Users className="w-5 h-5" />
                </div>
                <p className="font-mono text-xs tracking-wider uppercase text-[#2B2420]/40 mb-2">
                  June 2024 — Present
                </p>
                <h3 className="font-display text-lg mb-2">
                  Secretary, IEEE Women in Engineering (WIE)
                </h3>
                <p className="text-[#2B2420]/70 text-sm leading-relaxed">
                  Leading event planning, coordinating technical workshops,
                  managing volunteer teams, and supporting student
                  engagement.
                </p>
              </div>
              <div className="bg-[#F7F2EA] p-8">
                <div className="w-10 h-10 rounded-full bg-[#C1542C]/10 flex items-center justify-center text-[#C1542C] mb-5">
                  <Users className="w-5 h-5" />
                </div>
                <p className="font-mono text-xs tracking-wider uppercase text-[#2B2420]/40 mb-2">
                  July 2023 — May 2024
                </p>
                <h3 className="font-display text-lg mb-2">
                  Department Coordinator, IEEE Student Branch (AI&DS)
                </h3>
                <p className="text-[#2B2420]/70 text-sm leading-relaxed">
                  Organized technical events, coordinated departmental
                  activities, and managed event logistics.
                </p>
              </div>
            </div>

            {/* Certifications + Hackathons */}
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <Award className="w-4 h-4 text-[#C1542C]" />
                  <h3 className="font-display text-xl">Certifications</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    "GeeksforGeeks Data Structures and Algorithms Training",
                    "Python Basics Certification",
                    "CCNA Introduction to Networks",
                    "STEP Program Certification",
                    "Feel Employable Certification",
                  ].map((cert) => (
                    <li
                      key={cert}
                      className="flex items-start text-[#2B2420]/75 text-sm leading-relaxed"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#8A7B4F] mr-3 mt-2 shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <Coffee className="w-4 h-4 text-[#C1542C]" />
                  <h3 className="font-display text-xl">Hackathons</h3>
                </div>
                <div className="bg-[#F7F2EA] border border-[#2B2420]/10 rounded-2xl p-6">
                  <h4 className="font-display text-lg mb-2">WIE CODE 2023</h4>
                  <p className="text-[#2B2420]/70 text-sm leading-relaxed">
                    Participated in a 12-hour national-level hackathon,
                    demonstrating teamwork, rapid problem-solving, and
                    technical implementation under strict time constraints.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Career Goals */}
      <section className="py-28 border-t border-[#2B2420]/10">
        <div className="container mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="mb-16">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#8A7B4F] block mb-3">
                Looking ahead
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                Where I'm headed
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-px bg-[#2B2420]/10 border border-[#2B2420]/10 rounded-2xl overflow-hidden">
              <div className="bg-[#EFE6D8]/50 p-8">
                <p className="font-mono text-xs tracking-wider uppercase text-[#2B2420]/40 mb-4">
                  Short-Term
                </p>
                <ul className="space-y-3 text-[#2B2420]/75 leading-relaxed">
                  <li className="flex items-start">
                    <span className="w-1 h-1 rounded-full bg-[#C1542C] mr-3 mt-2 shrink-0" />
                    Deepen hands-on expertise in Machine Learning, Deep
                    Learning, and applied AI engineering at scale.
                  </li>
                  <li className="flex items-start">
                    <span className="w-1 h-1 rounded-full bg-[#C1542C] mr-3 mt-2 shrink-0" />
                    Grow into cloud and security-focused engineering work,
                    building on cybersecurity and cloud computing foundations.
                  </li>
                  <li className="flex items-start">
                    <span className="w-1 h-1 rounded-full bg-[#C1542C] mr-3 mt-2 shrink-0" />
                    Expand a portfolio of production-grade AI and Data
                    Science projects.
                  </li>
                </ul>
              </div>
              <div className="bg-[#EFE6D8]/50 p-8">
                <p className="font-mono text-xs tracking-wider uppercase text-[#2B2420]/40 mb-4">
                  Long-Term
                </p>
                <ul className="space-y-3 text-[#2B2420]/75 leading-relaxed">
                  <li className="flex items-start">
                    <span className="w-1 h-1 rounded-full bg-[#C1542C] mr-3 mt-2 shrink-0" />
                    Grow into a senior AI/ML engineering role, leading
                    projects that bring intelligent systems into production.
                  </li>
                  <li className="flex items-start">
                    <span className="w-1 h-1 rounded-full bg-[#C1542C] mr-3 mt-2 shrink-0" />
                    Contribute to applied research and innovation within
                    industry-scale AI and security systems.
                  </li>
                  <li className="flex items-start">
                    <span className="w-1 h-1 rounded-full bg-[#C1542C] mr-3 mt-2 shrink-0" />
                    Mentor early-career engineers, drawing on leadership
                    experience from IEEE.
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28 border-t border-[#2B2420]/10 bg-[#EFE6D8]/50">
        <div className="container mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="flex items-center space-x-2 mb-6 font-mono text-xs tracking-[0.2em] uppercase text-[#8A7B4F]">
              <span className="w-1.5 h-1.5 bg-[#C1542C] rounded-full animate-pulse" />
              <span>Open to opportunities</span>
            </div>

            <h2 className="font-display text-4xl md:text-6xl tracking-tight mb-6 max-w-3xl">
              Ready to build something amazing?
            </h2>
            <p className="text-xl text-[#2B2420]/60 max-w-2xl leading-relaxed mb-14 font-light">
              I'm passionate about AI, data, and secure software. Whether
              you have a project in mind or just want to connect, I'd love
              to hear from you.
            </p>

            <div className="grid md:grid-cols-3 gap-px bg-[#2B2420]/10 border border-[#2B2420]/10 rounded-2xl overflow-hidden mb-12">
              <ContactCard
                icon={<Mail className="w-5 h-5" />}
                title="Email"
                sub="Quick response guaranteed"
                href="mailto:rohinim.1si21ad043@gmail.com"
                label="rohinim.1si21ad043@gmail.com"
              />
              <ContactCard
                icon={<Linkedin className="w-5 h-5" />}
                title="LinkedIn"
                sub="Professional networking"
                href="https://www.linkedin.com/in/rohini-m-81379a24b?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                label="Connect with me"
                external
              />
              <ContactCard
                icon={
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                }
                title2="GitHub"
                sub="Explore my projects"
                href="https://github.com/Rohini-M005"
                label="View my repositories"
                external
              />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="bg-[#2B2420] text-[#F7F2EA] rounded-2xl p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
            >
              <div className="flex items-center space-x-4">
                <Cloud className="w-6 h-6 text-[#E8D5C4]" />
                <div>
                  <p className="font-display text-xl mb-1">
                    Let's talk AI, cloud, or security
                  </p>
                  <p className="text-[#F7F2EA]/60 text-sm">
                    Always glad to discuss a new idea or opportunity.
                  </p>
                </div>
              </div>
              <motion.a
                href="mailto:rohinim.1si21ad043@gmail.com?subject=Let's%20Connect!"
                className="group inline-flex items-center space-x-2 bg-[#C1542C] text-[#F7F2EA] px-7 py-3.5 rounded-full font-medium hover:bg-[#a8451f] transition-colors duration-300 shrink-0"
                whileHover={{ x: 2 }}
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#2B2420]/10">
        <div className="container mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#2B2420]/60">
            © {new Date().getFullYear()} Rohini M. All rights reserved.
          </p>
          <motion.a
            href="https://github.com/Rohini-M005"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 text-sm text-[#C1542C] hover:text-[#2B2420] transition-colors"
            whileHover={{ x: 2 }}
          >
            <span>Explore my work</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      className="text-sm text-[#2B2420]/70 hover:text-[#2B2420] transition-colors relative group"
      whileHover={{ y: -1 }}
    >
      {children}
      <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-[#C1542C] transition-all duration-300 group-hover:w-full" />
    </motion.a>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl md:text-4xl text-[#C1542C] mb-1">{number}</div>
      <div className="font-mono text-xs tracking-[0.15em] uppercase text-[#2B2420]/50">{label}</div>
    </div>
  );
}

function ExperienceRow({
  index,
  role,
  company,
  period,
  description,
  tags,
  icon,
  last,
}: {
  index: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  last?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`grid md:grid-cols-12 gap-6 py-10 ${!last ? "border-b border-[#2B2420]/10" : ""}`}
    >
      <div className="md:col-span-1 font-mono text-sm text-[#8A7B4F]">{index}</div>
      <div className="md:col-span-3 flex items-start space-x-3">
        <div className="w-10 h-10 rounded-full bg-[#E8D5C4] flex items-center justify-center text-[#C1542C] shrink-0">
          {icon}
        </div>
        <div>
          <h3 className="font-display text-lg leading-snug">{role}</h3>
          <p className="text-[#8A7B4F] text-sm">{company}</p>
        </div>
      </div>
      <div className="md:col-span-8">
        <p className="font-mono text-xs tracking-wider uppercase text-[#2B2420]/40 mb-3">
          {period}
        </p>
        <p className="text-[#2B2420]/75 leading-relaxed mb-4">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-[#E8D5C4]/60 text-[#2B2420]/70 rounded-full text-xs font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function SkillCard({
  icon,
  title,
  skills,
}: {
  icon: React.ReactNode;
  title: string;
  skills: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-[#F7F2EA] p-8 hover:bg-[#EFE6D8] transition-colors duration-300"
    >
      <div className="w-10 h-10 rounded-full bg-[#C1542C]/10 flex items-center justify-center text-[#C1542C] mb-5">
        {icon}
      </div>
      <h3 className="font-display text-lg mb-4">{title}</h3>
      <ul className="space-y-2">
        {skills.map((skill) => (
          <li key={skill} className="text-[#2B2420]/70 text-sm flex items-center">
            <span className="w-1 h-1 rounded-full bg-[#8A7B4F] mr-2.5" />
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ProjectRow({
  index,
  title,
  description,
  tags,
}: {
  index: string;
  title: string;
  description: string;
  tags: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="group grid md:grid-cols-12 gap-4 md:gap-6 py-9 items-start hover:bg-[#EFE6D8]/40 transition-colors duration-300 px-3 -mx-3 rounded-lg"
    >
      <div className="md:col-span-1 font-mono text-sm text-[#8A7B4F] pt-1">{index}</div>
      <div className="md:col-span-8">
        <h3 className="font-display text-xl md:text-2xl mb-2 group-hover:text-[#C1542C] transition-colors">
          {title}
        </h3>
        <p className="text-[#2B2420]/65 leading-relaxed">{description}</p>
      </div>
      <div className="md:col-span-3 flex flex-wrap gap-2 content-start">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-[#E8D5C4]/60 text-[#2B2420]/70 rounded-full text-xs font-mono"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function ContactCard({
  icon,
  title,
  title2,
  sub,
  href,
  label,
  external,
}: {
  icon: React.ReactNode;
  title?: string;
  title2?: string;
  sub: string;
  href: string;
  label: string;
  external?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ y: -2 }}
      className="bg-[#F7F2EA] p-8 hover:bg-[#EFE6D8] transition-colors duration-300 flex flex-col"
    >
      <div className="w-11 h-11 rounded-full bg-[#C1542C]/10 flex items-center justify-center text-[#C1542C] mb-5">
        {icon}
      </div>
      <h3 className="font-display text-lg mb-1">{title || title2}</h3>
      <p className="text-[#2B2420]/50 text-sm mb-5">{sub}</p>
      <span className="inline-flex items-center space-x-1.5 text-[#C1542C] text-sm font-medium mt-auto">
        <span>{label}</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </span>
    </motion.a>
  );
}

export default App;