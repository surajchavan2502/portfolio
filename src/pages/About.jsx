// import React from "react";
// import { motion } from "framer-motion";
// import {
//   Cpu,
//   Shield,
//   GitBranch,
//   Layers,
//   Code,
//   BookOpen,
//   Server,
//   Users,
// } from "lucide-react";

// const About = () => {
//   const skills = [
//     {
//       icon: <Cpu className="text-green-500" size={24} />,
//       title: "DevOps & Tools",
//       items: [
//         { name: "Git/GitHub", level: 90 },
//         { name: "CI/CD Pipelines", level: 85 },
//         { name: "AWS Basics", level: 75 },
  
//       ],
//       color: "green",
//     },
//     {
//       icon: <Shield className="text-orange-500" size={24} />,
//       title: "Security Practices",
//       items: [
//         { name: "JWT Authentication", level: 88 },
//         { name: "RBAC", level: 85 },
//         { name: "Data Validation", level: 90 },
//         { name: "Rate Limiting", level: 82 },
//       ],
//       color: "orange",
//     },
//     {
//       icon: <GitBranch className="text-purple-500" size={24} />,
//       title: "Development",
//       items: [
//         { name: "Agile Methodology", level: 85 },
//         { name: "Code Reviews", level: 88 },
//         { name: "Technical Docs", level: 90 },
//       ],
//       color: "purple",
//     },
//     {
//       icon: <Layers className="text-blue-500" size={24} />,
//       title: "Soft Skills",
//       items: [
//         { name: "Problem Solving", level: 92 },
//         { name: "Team Collaboration", level: 90 },
//         { name: "Continuous Learning", level: 95 },
//         { name: "Communication", level: 88 },
//       ],
//       color: "blue",
//     },
//   ];

//   const stats = [
//     {
//       value: "7+",
//       label: "Months Experience",
//       icon: <Code className="text-blue-500" />,
//     },
//     {
//       value: "15+",
//       label: "Projects Completed",
//       icon: <Server className="text-green-500" />,
//     },
//     {
//       value: "1000+",
//       label: "Hours Coding",
//       icon: <BookOpen className="text-purple-500" />,
//     },
//     {
//       value: "5+",
//       label: "Tech Communities",
//       icon: <Users className="text-orange-500" />,
//     },
//   ];

//   return (
//     <section
//       id="about"
//       className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50"
//     >
//       <div className="max-w-7xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start"
//         >
//           {/* Left Column - About Content */}
//           <div className="relative space-y-8">
//             {/* Animated background blobs */}
//             <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
//             <div className="absolute bottom-20 -right-10 w-48 h-48 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
//             <div className="absolute top-1/3 -right-5 w-32 h-32 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

//             <motion.div
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.2 }}
//               className="relative"
//             >
//               <motion.h2
//                 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6"
//                 initial={{ opacity: 0, y: 10 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: 0.3 }}
//               >
//                 About Me
//               </motion.h2>

//               <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
//                 <motion.p
//                   initial={{ opacity: 0, y: 10 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: 0.4 }}
//                   className="bg-white/50 backdrop-blur-sm p-4 rounded-lg border border-gray-100"
//                 >
//                   My journey in web development began with curiosity and a
//                   desire to build something meaningful from scratch. I started
//                   by exploring HTML and CSS, then gradually moved into
//                   JavaScript and backend technologies. After diving into the
//                   MERN stack, I knew I had found a space where logic,
//                   creativity, and problem-solving meet perfectly.
//                 </motion.p>

//                 <motion.p
//                   initial={{ opacity: 0, y: 10 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: 0.5 }}
//                   className="bg-white/50 backdrop-blur-sm p-4 rounded-lg border border-gray-100"
//                 >
//                   What drives me is the satisfaction of creating efficient
//                   solutions that have real impact. I believe technology should
//                   be clean, accessible, and purposeful. I strive to write code
//                   that not only works but is also maintainable, scalable, and
//                   easy to understand for others.
//                 </motion.p>

//                 <motion.p
//                   initial={{ opacity: 0, y: 10 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: 0.6 }}
//                   className="bg-white/50 backdrop-blur-sm p-4 rounded-lg border border-gray-100"
//                 >
//                   When approaching projects, I focus on understanding the core
//                   problem, planning with clarity, and delivering with precision.
//                   Whether it's crafting a responsive UI or building a secure
//                   backend, I follow a modular and test-driven development
//                   approach to ensure quality and consistency.
//                 </motion.p>
//               </div>
//             </motion.div>

//             {/* Stats Grid */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.7 }}
//               className="grid grid-cols-2 gap-4 mt-8"
//             >
//               {stats.map((stat, index) => (
//                 <motion.div
//                   key={index}
//                   whileHover={{ y: -5 }}
//                   className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
//                 >
//                   <div className="flex items-center mb-2">
//                     <div className="p-2 rounded-lg bg-gray-50 mr-3">
//                       {stat.icon}
//                     </div>
//                     <span className="text-2xl font-bold text-gray-900">
//                       {stat.value}
//                     </span>
//                   </div>
//                   <p className="text-sm text-gray-600">{stat.label}</p>
//                 </motion.div>
//               ))}
//             </motion.div>

//             {/* Beyond Code Section */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.8 }}
//               className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 group"
//             >
//               <h3 className="font-semibold text-lg mb-3 text-gray-800 flex items-center">
//                 <span className="w-3 h-3 bg-blue-500 rounded-full mr-2 group-hover:animate-pulse"></span>
//                 Beyond Code
//               </h3>
//               <p className="text-gray-600">
//                 Outside of coding, I enjoy going to the gym, exploring new tech
//                 trends, and reading books on mindset and self-growth. I believe
//                 discipline and continuous learning are keys to long-term success
//                 — both in life and in software development.
//               </p>
//             </motion.div>
//           </div>

//           {/* Right Column - Skills */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//             {skills.map((skill, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, margin: "-50px" }}
//                 transition={{ delay: 0.2 + index * 0.1 }}
//                 whileHover={{ y: -5 }}
//                 className={`bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden`}
//               >
//                 <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                 <div className="relative z-10">
//                   <div className="flex items-center mb-5">
//                     <div
//                       className={`p-3 rounded-lg bg-${skill.color}-50 shadow-sm mr-4 border border-${skill.color}-100`}
//                     >
//                       {skill.icon}
//                     </div>
//                     <h3 className="text-xl font-semibold text-gray-800">
//                       {skill.title}
//                     </h3>
//                   </div>
//                   <ul className="space-y-4">
//                     {skill.items.map((item, i) => (
//                       <motion.li
//                         key={i}
//                         className="flex flex-col"
//                         whileHover={{ x: 5 }}
//                         transition={{ type: "spring", stiffness: 300 }}
//                       >
//                         <div className="flex justify-between text-sm text-gray-600 mb-1">
//                           <span>{item.name}</span>
//                           <span>{item.level}%</span>
//                         </div>
//                         <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
//                           <motion.div
//                             className={`h-full rounded-full bg-${skill.color}-500`}
//                             initial={{ width: 0 }}
//                             whileInView={{ width: `${item.level}%` }}
//                             viewport={{ once: true }}
//                             transition={{ duration: 1, delay: i * 0.1 }}
//                           />
//                         </div>
//                       </motion.li>
//                     ))}
//                   </ul>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default About;
import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Linkedin,
  Github,
  Twitter,
  Mail,
  Instagram,
  Send,
  Check,
  X,
  Phone,
  MapPin,
  MessageSquare,
  User,
} from "lucide-react";
import emailjs from "@emailjs/browser";

const ContactMe = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [activeField, setActiveField] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const socialLinks = [
    {
      icon: <Linkedin size={20} />,
      url: "https://www.linkedin.com/in/suraj-chavan-68026618b/",
      name: "LinkedIn",
      color: "hover:bg-blue-100/50",
      border: "border-blue-200",
      hoverColor: "hover:text-blue-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600"
    },
    {
      icon: <Github size={20} />,
      url: "https://github.com/surajchavan2502",
      name: "GitHub",
      color: "hover:bg-gray-100/50",
      border: "border-gray-200",
      hoverColor: "hover:text-gray-800",
      bgColor: "bg-gray-50",
      textColor: "text-gray-600"
    },
    {
      icon: <Twitter size={20} />,
      url: "https://x.com/_suraj25_",
      name: "Twitter",
      color: "hover:bg-blue-50/50",
      border: "border-blue-100",
      hoverColor: "hover:text-blue-400",
      bgColor: "bg-blue-50",
      textColor: "text-blue-500"
    },
    {
      icon: <Instagram size={20} />,
      url: "https://www.instagram.com/surajchavan25/",
      name: "Instagram",
      color: "hover:bg-pink-50/50",
      border: "border-pink-100",
      hoverColor: "hover:text-pink-600",
      bgColor: "bg-pink-50",
      textColor: "text-pink-500"
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await emailjs.sendForm(
        "service_wwwk94e",
        "template_s57hzcd",
        form.current,
        "hyYepsSlSaCiRZ2fg"
      );

      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      console.error(error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800"
      id="contact"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            className="inline-block px-4 py-2 text-sm font-semibold text-blue-600 bg-blue-50 rounded-full mb-4 dark:bg-blue-900/20 dark:text-blue-300"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            LET'S CONNECT
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 dark:text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Get In <span className="text-blue-600 dark:text-blue-400">Touch</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 max-w-2xl mx-auto dark:text-gray-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Have a project in mind or want to collaborate? Drop me a message and
            I'll get back to you soon.
          </motion.p>
          <motion.div
            className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-6 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Contact Info */}
          <motion.div
            className="w-full lg:w-2/5 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-200/50 dark:bg-gray-800/80 dark:border-gray-700"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2 dark:text-white">
              <span className="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></span>
              Contact Information
            </h3>

            <div className="space-y-6">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start gap-4 p-4 hover:bg-gray-50/50 rounded-xl transition-all dark:hover:bg-gray-700/50"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex-shrink-0 bg-blue-50 p-3 rounded-lg text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">
                    Email
                  </h4>
                  <a
                    href="mailto:chavansuraj950@gmail.com"
                    className="text-gray-900 hover:text-blue-600 transition-colors font-medium dark:text-white dark:hover:text-blue-400"
                  >
                    chavansuraj950@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start gap-4 p-4 hover:bg-gray-50/50 rounded-xl transition-all dark:hover:bg-gray-700/50"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex-shrink-0 bg-purple-50 p-3 rounded-lg text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">
                    Phone
                  </h4>
                  <a
                    href="tel:+919623407741"
                    className="text-gray-900 hover:text-purple-600 transition-colors font-medium dark:text-white dark:hover:text-purple-400"
                  >
                    +91 9623407741
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start gap-4 p-4 hover:bg-gray-50/50 rounded-xl transition-all dark:hover:bg-gray-700/50"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex-shrink-0 bg-green-50 p-3 rounded-lg text-green-600 dark:bg-green-900/20 dark:text-green-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-1 dark:text-gray-400">
                    Location
                  </h4>
                  <p className="text-gray-900 font-medium dark:text-white">
                    Kolhapur, India
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2 dark:text-white">
                <span className="w-4 h-4 bg-purple-500 rounded-full animate-pulse"></span>
                Find Me On
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ y: -3 }}
                    className={`flex items-center gap-2 p-3 rounded-lg border ${social.border} ${social.color} transition-all dark:border-gray-700 dark:hover:bg-gray-700/50`}
                    aria-label={social.name}
                  >
                    <span className={`${social.textColor} ${social.hoverColor}`}>
                      {social.icon}
                    </span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {social.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            className="w-full lg:w-3/5 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-200/50 dark:bg-gray-800/80 dark:border-gray-700"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2 dark:text-white">
              <span className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></span>
              Send Me a Message
            </h3>

            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <motion.div whileHover={{ scale: 1.01 }} className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="user_name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      onFocus={() => setActiveField("name")}
                      onBlur={() => setActiveField(null)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                        activeField === "name"
                          ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-900/30"
                          : "border-gray-300 dark:border-gray-600"
                      } focus:outline-none transition-all bg-white/80 dark:bg-gray-700/50 dark:text-white`}
                      placeholder="John Doe"
                    />
                    {activeField === "name" && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.div>
                </motion.div>

                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Your Email <span className="text-red-500">*</span>
                  </label>
                  <motion.div whileHover={{ scale: 1.01 }} className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      name="user_email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      onFocus={() => setActiveField("email")}
                      onBlur={() => setActiveField(null)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                        activeField === "email"
                          ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-900/30"
                          : "border-gray-300 dark:border-gray-600"
                      } focus:outline-none transition-all bg-white/80 dark:bg-gray-700/50 dark:text-white`}
                      placeholder="john@example.com"
                    />
                    {activeField === "email" && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.div>
                </motion.div>
              </div>

              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <label
                  htmlFor="subject"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Subject <span className="text-red-500">*</span>
                </label>
                <motion.div whileHover={{ scale: 1.01 }} className="relative">
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    onFocus={() => setActiveField("subject")}
                    onBlur={() => setActiveField(null)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      activeField === "subject"
                        ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-900/30"
                        : "border-gray-300 dark:border-gray-600"
                    } focus:outline-none transition-all bg-white/80 dark:bg-gray-700/50 dark:text-white`}
                    placeholder="Project Inquiry"
                  />
                  {activeField === "subject" && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.div>
              </motion.div>

              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Your Message <span className="text-red-500">*</span>
                </label>
                <motion.div whileHover={{ scale: 1.01 }} className="relative">
                  <div className="absolute top-3 left-3">
                    <MessageSquare className="h-5 w-5 text-gray-400" />
                  </div>
                  <textarea
                    name="message"
                    id="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    onFocus={() => setActiveField("message")}
                    onBlur={() => setActiveField(null)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                      activeField === "message"
                        ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-900/30"
                        : "border-gray-300 dark:border-gray-600"
                    } focus:outline-none transition-all bg-white/80 dark:bg-gray-700/50 dark:text-white`}
                    placeholder="Hello Suraj, I'd like to discuss..."
                  ></textarea>
                  {activeField === "message" && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.div>
              </motion.div>

              <motion.div
                className="pt-2"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 px-6 rounded-xl font-medium flex items-center justify-center gap-2 transition-all relative overflow-hidden ${
                    isSubmitting
                      ? "bg-gray-300 cursor-not-allowed dark:bg-gray-600"
                      : "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg text-white"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 hover:opacity-20 transition-opacity duration-300"></span>
                </motion.button>
              </motion.div>

              {/* Submission Status */}
              <AnimatePresence>
                {submitStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`mt-4 p-4 rounded-xl flex items-center gap-3 ${
                      submitStatus === "success"
                        ? "bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-200"
                        : "bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-200"
                    }`}
                  >
                    {submitStatus === "success" ? (
                      <Check
                        className="text-green-500 dark:text-green-400"
                        size={20}
                      />
                    ) : (
                      <X className="text-red-500 dark:text-red-400" size={20} />
                    )}
                    <span className="font-medium">
                      {submitStatus === "success"
                        ? "Message sent successfully! I'll get back to you soon."
                        : "Failed to send message. Please try again or email me directly."}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactMe;