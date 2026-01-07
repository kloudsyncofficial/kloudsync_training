import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Building, Users, Target, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CorporateTraining = () => {
  const programs = [
    {
      title: "DevOps for Teams",
      description: "Comprehensive DevOps training for your engineering teams covering CI/CD, containerization, and cloud automation.",
      duration: "4-8 Weeks",
      icon: <Building className="w-8 h-8" />,
      color: "bg-blue-500"
    },
    {
      title: "SRE Practices",
      description: "Implement SRE principles and practices to improve system reliability and operational excellence.",
      duration: "4-6 Weeks",
      icon: <Target className="w-8 h-8" />,
      color: "bg-emerald-500"
    },
    {
      title: "Security Training",
      description: "Train your teams on DevSecOps practices, cloud security, and compliance requirements.",
      duration: "4-6 Weeks",
      icon: <Award className="w-8 h-8" />,
      color: "bg-red-500"
    },
    {
      title: "Custom Programs",
      description: "Tailored training programs designed specifically for your organization's needs and technology stack.",
      duration: "Flexible",
      icon: <Users className="w-8 h-8" />,
      color: "bg-purple-500"
    }
  ];

  const benefits = [
    { title: "Upskill Your Team", description: "Keep your engineering teams updated with latest technologies and best practices" },
    { title: "Reduce Hiring Costs", description: "Train existing employees instead of hiring expensive external talent" },
    { title: "Improve Productivity", description: "Efficient teams with modern tools and practices deliver faster" },
    { title: "Custom Curriculum", description: "Programs tailored to your specific technology stack and business needs" },
    { title: "Flexible Delivery", description: "Onsite, remote, or hybrid training options to suit your organization" },
    { title: "Expert Instructors", description: "Learn from industry veterans with real-world experience" }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-slate-50" data-testid="corporate-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Corporate <span className="text-gradient">Training</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Empower your teams with enterprise-grade training in DevOps, Cloud, and Security
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="programs-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Training Programs
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive training solutions designed for enterprise teams
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-2xl p-8 shadow-custom card-hover"
              >
                <div className={`${program.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                  {program.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{program.title}</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">{program.description}</p>
                <div className="inline-block bg-white px-3 py-1 rounded-full text-sm font-medium text-slate-700">
                  {program.duration}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50" data-testid="benefits-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Choose KLOUDSYNC?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Benefits of partnering with us for your corporate training needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-custom"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="case-studies">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              See how we've helped organizations transform their teams
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-2xl p-8 shadow-custom"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-xl mr-4">
                  F
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Fortune 500 Tech Company</h3>
                  <p className="text-slate-600">150+ Engineers Trained</p>
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed">
                "KLOUDSYNC helped us transition our entire engineering team to a DevOps culture. The training was comprehensive, practical, and perfectly aligned with our needs. We saw a 40% improvement in deployment frequency within 3 months."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-2xl p-8 shadow-custom"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl mr-4">
                  S
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Global Startup</h3>
                  <p className="text-slate-600">50+ Engineers Trained</p>
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed">
                "The SRE training from KLOUDSYNC was exactly what we needed. Our team learned production-ready practices that immediately improved our system reliability. Highly recommended for any growing tech company."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Transform Your Team?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Let's discuss how we can help your organization achieve its training goals
            </p>
            <Link
              to="/contact"
              className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition-all inline-flex items-center"
              data-testid="contact-us-cta"
            >
              Contact Us
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CorporateTraining;