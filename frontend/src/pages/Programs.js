import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Server, Shield, Lock, Brain, Eye, Network, ArrowRight } from "lucide-react";

const Programs = () => {
  const programs = [
    {
      icon: <Server className="w-12 h-12" />,
      title: "DevOps (A-Z)",
      slug: "devops",
      description: "Complete DevOps mastery from Linux fundamentals to advanced Kubernetes orchestration and cloud automation.",
      duration: "12 Weeks",
      level: "Beginner to Advanced",
      topics: ["Linux & Networking", "Git & GitHub", "CI/CD Pipelines", "Docker & Kubernetes", "Terraform & Ansible", "Monitoring & Logging"],
      color: "bg-blue-500"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "SRE (Site Reliability Engineering)",
      slug: "sre",
      description: "Master the art of building and maintaining reliable, scalable production systems with SRE principles.",
      duration: "10 Weeks",
      level: "Intermediate to Advanced",
      topics: ["SLIs, SLOs, SLAs", "Error Budgets", "Incident Management", "Chaos Engineering", "Production Readiness", "On-Call Practices"],
      color: "bg-emerald-500"
    },
    {
      icon: <Lock className="w-12 h-12" />,
      title: "DevSecOps",
      slug: "devsecops",
      description: "Integrate security into every phase of the DevOps lifecycle with modern security tools and practices.",
      duration: "10 Weeks",
      level: "Intermediate",
      topics: ["Secure CI/CD", "SAST & DAST", "Container Security", "Secrets Management", "Compliance", "Cloud Security"],
      color: "bg-red-500"
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "MLOps",
      slug: "mlops",
      description: "Bridge the gap between machine learning and operations with end-to-end ML pipeline management.",
      duration: "10 Weeks",
      level: "Intermediate",
      topics: ["ML Lifecycle", "Model Training", "Model Versioning", "ML Pipelines", "Model Monitoring", "MLflow & Kubeflow"],
      color: "bg-purple-500"
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: "AIOps",
      slug: "aiops",
      description: "Leverage artificial intelligence to enhance IT operations, monitoring, and incident management.",
      duration: "8 Weeks",
      level: "Advanced",
      topics: ["AI Monitoring", "Anomaly Detection", "Predictive Alerting", "Incident Correlation", "Observability", "Real-world Use Cases"],
      color: "bg-orange-500"
    },
    {
      icon: <Network className="w-12 h-12" />,
      title: "Cyber Security (Cloud Focused)",
      slug: "cyber-security",
      description: "Comprehensive cybersecurity training focused on cloud infrastructure and modern threat landscapes.",
      duration: "12 Weeks",
      level: "Beginner to Advanced",
      topics: ["Security Fundamentals", "Cloud Threat Models", "IAM & Zero Trust", "Network Security", "SOC Basics", "Hands-on Labs"],
      color: "bg-indigo-500"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-slate-50" data-testid="programs-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Our <span className="text-gradient">Training Programs</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Comprehensive, industry-aligned programs designed to take you from beginner to expert in cutting-edge technologies.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="programs-list">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {programs.map((program, index) => (
              <motion.div
                key={program.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-2xl overflow-hidden shadow-custom card-hover"
                data-testid={`program-${program.slug}`}
              >
                <div className="grid lg:grid-cols-3 gap-0">
                  <div className={`${program.color} p-12 flex items-center justify-center`}>
                    <div className="text-white text-center">
                      <div className="inline-flex items-center justify-center mb-6">
                        {program.icon}
                      </div>
                      <h3 className="text-3xl font-bold mb-4">{program.title}</h3>
                      <div className="space-y-2">
                        <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                          {program.duration}
                        </div>
                        <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium ml-2">
                          {program.level}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-2 p-12">
                    <p className="text-lg text-slate-700 mb-8 leading-relaxed">
                      {program.description}
                    </p>
                    
                    <h4 className="font-bold text-slate-900 mb-4 text-lg">Key Topics Covered:</h4>
                    <div className="grid sm:grid-cols-2 gap-3 mb-8">
                      {program.topics.map((topic, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <div className={`${program.color} w-1.5 h-1.5 rounded-full mt-2`} />
                          <span className="text-slate-700">{topic}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Link
                      to={`/programs/${program.slug}`}
                      className="inline-flex items-center bg-slate-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-slate-800 transition-all hover:scale-105"
                      data-testid={`learn-more-${program.slug}`}
                    >
                      Learn More
                      <ArrowRight className="ml-2" size={20} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Not Sure Which Program is Right for You?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Our career advisors are here to help you choose the perfect learning path based on your goals and experience.
            </p>
            <Link
              to="/contact"
              className="btn-primary inline-flex items-center"
              data-testid="contact-advisor-btn"
            >
              Talk to an Advisor
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Programs;