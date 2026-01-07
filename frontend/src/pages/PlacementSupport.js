import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Briefcase, FileText, Users, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const PlacementSupport = () => {
  const services = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Resume Building",
      description: "Professional resume review and optimization to highlight your skills and projects effectively.",
      color: "bg-blue-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Mock Interviews",
      description: "Practice interviews with industry professionals to build confidence and improve performance.",
      color: "bg-emerald-500"
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Job Referrals",
      description: "Direct referrals to our 50+ corporate partners and exclusive job opportunities.",
      color: "bg-purple-500"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Career Coaching",
      description: "One-on-one career guidance to help you navigate your professional journey.",
      color: "bg-orange-500"
    }
  ];

  const companies = [
    "Amazon", "Google", "Microsoft", "Netflix", "IBM", "AWS",
    "Oracle", "Salesforce", "Adobe", "Dell", "Cisco", "VMware"
  ];

  const stats = [
    { number: "500+", label: "Successful Placements" },
    { number: "95%", label: "Placement Rate" },
    { number: "50+", label: "Partner Companies" },
    { number: "₹8-15 LPA", label: "Average Package" }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-slate-50" data-testid="placement-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Placement <span className="text-gradient">Support</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Comprehensive career support to help you land your dream job in top tech companies
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-slate-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Placement Services
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              End-to-end support to ensure your success in landing your dream job
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-custom card-hover text-center"
              >
                <div className={`${service.color} w-20 h-20 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="companies-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Alumni Work At
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Students from KLOUDSYNC have been placed in leading tech companies worldwide
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-xl p-6 flex items-center justify-center font-semibold text-slate-700 hover:bg-white hover:shadow-md transition-all"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50" data-testid="process-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Placement Process
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our structured approach to help you secure your dream job
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Profile Building", desc: "Create your professional profile and portfolio" },
              { step: "2", title: "Interview Prep", desc: "Practice with mock interviews and feedback" },
              { step: "3", title: "Job Matching", desc: "Match with suitable roles from our partners" },
              { step: "4", title: "Offer Support", desc: "Guidance on offers and negotiations" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-custom text-center"
              >
                <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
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
              Ready to Start Your Career Journey?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Join our programs and get access to comprehensive placement support
            </p>
            <Link
              to="/programs"
              className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition-all inline-flex items-center"
              data-testid="explore-programs-cta"
            >
              Explore Programs
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PlacementSupport;