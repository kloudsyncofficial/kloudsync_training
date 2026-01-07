import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { 
  Server, 
  Shield, 
  Network, 
  Brain, 
  Eye, 
  Lock,
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  TrendingUp,
  Briefcase
} from "lucide-react";

const Home = () => {
  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
  }, []);

  const programs = [
    {
      icon: <Server className="w-8 h-8" />,
      title: "DevOps (A-Z)",
      slug: "devops",
      description: "Master Linux, Git, CI/CD, Docker, Kubernetes, Terraform, and monitoring tools for complete DevOps proficiency.",
      color: "bg-blue-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "SRE",
      slug: "sre",
      description: "Learn SLIs, SLOs, error budgets, reliability patterns, and chaos engineering for production excellence.",
      color: "bg-emerald-500"
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "DevSecOps",
      slug: "devsecops",
      description: "Build secure CI/CD pipelines with SAST, DAST, container security, and compliance best practices.",
      color: "bg-red-500"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "MLOps",
      slug: "mlops",
      description: "Master ML lifecycle, model training, versioning, deployment, and monitoring with industry tools.",
      color: "bg-purple-500"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "AIOps",
      slug: "aiops",
      description: "Leverage AI for monitoring, log anomaly detection, predictive alerting, and incident correlation.",
      color: "bg-orange-500"
    },
    {
      icon: <Network className="w-8 h-8" />,
      title: "Cyber Security",
      slug: "cyber-security",
      description: "Learn cloud security, IAM, zero trust, threat models, and SOC basics with hands-on labs.",
      color: "bg-indigo-500"
    }
  ];

  const stats = [
    { number: "500+", label: "Successful Placements", icon: <Users className="w-6 h-6" /> },
    { number: "50+", label: "Corporate Partners", icon: <Briefcase className="w-6 h-6" /> },
    { number: "100%", label: "Practical Learning", icon: <CheckCircle className="w-6 h-6" /> },
    { number: "95%", label: "Career Transition", icon: <TrendingUp className="w-6 h-6" /> }
  ];

  const features = [
    {
      title: "Expert Mentorship",
      description: "Learn from industry veterans who have walked the path before you. Benefit from their guidance and hands-on experience.",
      image: "https://images.unsplash.com/photo-1710770563074-6d9cc0d3e338?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      title: "Real-World Projects",
      description: "Dive into practical, industry-relevant projects. Apply your learning to realistic scenarios and build impressive portfolios.",
      image: "https://images.unsplash.com/photo-1645477704075-cb3d14b349ee?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      title: "Career-Focused Curriculum",
      description: "Our curriculum is designed with industry experts to ensure you develop skills that are in high demand.",
      image: "https://images.unsplash.com/photo-1620829813573-7c9e1877706f?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      title: "Placement Assistance",
      description: "Dedicated career services team works tirelessly to connect you with top-tier employers and kickstart your dream career.",
      image: "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&q=85"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="hero-gradient pt-32 pb-20 lg:pt-40 lg:pb-32 relative overflow-hidden" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 mb-6 leading-tight">
                Engineering Reliability.
                <span className="text-gradient block mt-2">Building Careers.</span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 mb-8 leading-relaxed">
                Master DevOps, Cloud, and Security with enterprise-grade training designed for real-world success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/programs" className="btn-primary inline-flex items-center justify-center" data-testid="explore-programs-btn">
                  Explore Programs
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link to="/contact" className="btn-secondary inline-flex items-center justify-center" data-testid="contact-cta-btn">
                  Contact Us
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="DevOps Training"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
              </div>
              
              <div className="absolute -top-8 -right-8 floating-icon">
                <div className="w-24 h-24 bg-blue-500 rounded-2xl shadow-xl flex items-center justify-center">
                  <Server className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="absolute -bottom-8 -left-8 floating-icon" style={{ animationDelay: '2s' }}>
                <div className="w-24 h-24 bg-emerald-500 rounded-2xl shadow-xl flex items-center justify-center">
                  <Shield className="w-12 h-12 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
                  <div className="text-blue-600">{stat.icon}</div>
                </div>
                <div className="text-4xl font-bold text-slate-900 mb-2">{stat.number}</div>
                <div className="text-slate-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50" data-testid="programs-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Cutting-Edge Programs
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive training programs designed to transform you into an industry-ready professional
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={program.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  to={`/programs/${program.slug}`}
                  className="block bg-white rounded-2xl p-8 shadow-custom card-hover h-full"
                  data-testid={`program-card-${program.slug}`}
                >
                  <div className={`${program.color} w-16 h-16 rounded-xl flex items-center justify-center text-white mb-6`}>
                    {program.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{program.title}</h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">{program.description}</p>
                  <div className="flex items-center text-blue-600 font-semibold">
                    Learn More
                    <ArrowRight className="ml-2" size={18} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white" data-testid="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Why Choose KLOUDSYNC?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Experience enterprise-level training with unparalleled support and industry connections
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-2xl overflow-hidden shadow-custom card-hover"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Career?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Join hundreds of successful professionals who started their journey with KLOUDSYNC
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/programs"
                className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition-all inline-flex items-center justify-center"
                data-testid="view-programs-cta"
              >
                View All Programs
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-slate-900 transition-all inline-flex items-center justify-center"
                data-testid="contact-us-cta"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;