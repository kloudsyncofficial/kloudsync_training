import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ArrowRight, CheckCircle, Clock, Users, Award } from "lucide-react";

const ProgramDetail = () => {
  const { slug } = useParams();

  const programs = {
    "devops": {
      title: "DevOps (A-Z)",
      tagline: "Complete DevOps Mastery",
      description: "Master the complete DevOps lifecycle from Linux fundamentals to advanced Kubernetes orchestration and cloud automation.",
      duration: "12 Weeks",
      level: "Beginner to Advanced",
      image: "https://images.unsplash.com/photo-1645477704075-cb3d14b349ee?crop=entropy&cs=srgb&fm=jpg&q=85",
      color: "bg-blue-500",
      modules: [
        { title: "Linux & Networking", topics: ["Linux fundamentals", "Shell scripting", "Networking basics", "System administration"] },
        { title: "Git & Version Control", topics: ["Git fundamentals", "GitHub workflows", "Branching strategies", "Collaboration"] },
        { title: "CI/CD Pipelines", topics: ["Jenkins setup", "Pipeline creation", "GitHub Actions", "GitLab CI"] },
        { title: "Docker & Containers", topics: ["Containerization", "Docker compose", "Image management", "Best practices"] },
        { title: "Kubernetes", topics: ["K8s architecture", "Deployments", "Services", "EKS/AKS/GKE"] },
        { title: "Infrastructure as Code", topics: ["Terraform", "Ansible", "CloudFormation", "Configuration management"] },
        { title: "Monitoring & Logging", topics: ["Prometheus", "Grafana", "ELK Stack", "Alert management"] }
      ]
    },
    "sre": {
      title: "SRE (Site Reliability Engineering)",
      tagline: "Build Reliable Systems",
      description: "Master the art of building and maintaining reliable, scalable production systems with SRE principles.",
      duration: "10 Weeks",
      level: "Intermediate to Advanced",
      image: "https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=srgb&fm=jpg&q=85",
      color: "bg-emerald-500",
      modules: [
        { title: "SRE Fundamentals", topics: ["SLIs, SLOs, SLAs", "Error budgets", "Toil management", "SRE vs DevOps"] },
        { title: "Incident Management", topics: ["On-call practices", "Incident response", "Post-mortems", "Communication"] },
        { title: "Production Readiness", topics: ["PRR process", "Capacity planning", "Performance testing", "Launch reviews"] },
        { title: "Reliability Patterns", topics: ["Circuit breakers", "Retry logic", "Bulkheads", "Graceful degradation"] },
        { title: "Chaos Engineering", topics: ["Chaos principles", "Failure injection", "Testing in production", "GameDays"] }
      ]
    },
    "devsecops": {
      title: "DevSecOps",
      tagline: "Security at Every Stage",
      description: "Integrate security into every phase of the DevOps lifecycle with modern security tools and practices.",
      duration: "10 Weeks",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1696013910376-c56f76dd8178?crop=entropy&cs=srgb&fm=jpg&q=85",
      color: "bg-red-500",
      modules: [
        { title: "Security Fundamentals", topics: ["Security basics", "Threat modeling", "OWASP Top 10", "Security mindset"] },
        { title: "Secure CI/CD", topics: ["Pipeline security", "SAST tools", "DAST tools", "Dependency scanning"] },
        { title: "Container Security", topics: ["Image scanning", "Runtime security", "K8s security", "Policy enforcement"] },
        { title: "Secrets Management", topics: ["Vault", "Key management", "Encryption", "Secure configs"] },
        { title: "Compliance", topics: ["SOC2 basics", "ISO standards", "Audit logging", "Compliance as code"] }
      ]
    },
    "mlops": {
      title: "MLOps",
      tagline: "ML in Production",
      description: "Bridge the gap between machine learning and operations with end-to-end ML pipeline management.",
      duration: "10 Weeks",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1620829813573-7c9e1877706f?crop=entropy&cs=srgb&fm=jpg&q=85",
      color: "bg-purple-500",
      modules: [
        { title: "ML Lifecycle", topics: ["ML overview", "Data pipeline", "Feature engineering", "Model selection"] },
        { title: "Model Training", topics: ["Training at scale", "Hyperparameter tuning", "Distributed training", "GPU usage"] },
        { title: "Model Versioning", topics: ["Model registry", "Experiment tracking", "Lineage", "Reproducibility"] },
        { title: "ML Pipelines", topics: ["Pipeline orchestration", "CI/CD for ML", "Automated testing", "Deployment strategies"] },
        { title: "Model Monitoring", topics: ["Performance monitoring", "Data drift", "Model drift", "Retraining"] },
        { title: "Tools", topics: ["MLflow", "Kubeflow", "DVC", "Cloud ML platforms"] }
      ]
    },
    "aiops": {
      title: "AIOps",
      tagline: "AI-Powered Operations",
      description: "Leverage artificial intelligence to enhance IT operations, monitoring, and incident management.",
      duration: "8 Weeks",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&q=85",
      color: "bg-orange-500",
      modules: [
        { title: "AIOps Fundamentals", topics: ["AIOps overview", "Use cases", "Architecture", "Tools landscape"] },
        { title: "AI Monitoring", topics: ["Anomaly detection", "Pattern recognition", "Time series analysis", "Predictive monitoring"] },
        { title: "Log Analysis", topics: ["Log aggregation", "AI-powered search", "Root cause analysis", "Log anomalies"] },
        { title: "Incident Correlation", topics: ["Event correlation", "Alert grouping", "Noise reduction", "Smart alerting"] },
        { title: "Real-world AIOps", topics: ["Case studies", "Implementation", "Best practices", "Measuring success"] }
      ]
    },
    "cyber-security": {
      title: "Cyber Security (Cloud Focused)",
      tagline: "Secure the Cloud",
      description: "Comprehensive cybersecurity training focused on cloud infrastructure and modern threat landscapes.",
      duration: "12 Weeks",
      level: "Beginner to Advanced",
      image: "https://images.unsplash.com/photo-1710770563074-6d9cc0d3e338?crop=entropy&cs=srgb&fm=jpg&q=85",
      color: "bg-indigo-500",
      modules: [
        { title: "Security Basics", topics: ["Fundamentals", "CIA triad", "Authentication", "Authorization"] },
        { title: "Cloud Threats", topics: ["Threat models", "Attack vectors", "Common vulnerabilities", "Defense strategies"] },
        { title: "IAM & Zero Trust", topics: ["Identity management", "Zero trust architecture", "RBAC", "Policy enforcement"] },
        { title: "Network Security", topics: ["Firewalls", "VPCs", "Network monitoring", "Traffic analysis"] },
        { title: "SOC Operations", topics: ["SOC basics", "SIEM tools", "Threat hunting", "Incident response"] },
        { title: "Hands-on Labs", topics: ["CTF challenges", "Real scenarios", "Tools practice", "Defensive techniques"] }
      ]
    }
  };

  const program = programs[slug] || programs["devops"];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 hero-gradient" data-testid="program-detail-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
                {program.title}
              </h1>
              <p className="text-2xl text-blue-600 font-semibold mb-6">{program.tagline}</p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {program.description}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Clock size={18} className="text-blue-600" />
                  <span className="font-medium">{program.duration}</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Users size={18} className="text-emerald-600" />
                  <span className="font-medium">{program.level}</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Award size={18} className="text-purple-600" />
                  <span className="font-medium">Certificate</span>
                </div>
              </div>
              <Link
                to="/contact"
                className="btn-primary inline-flex items-center"
                data-testid="enroll-now-btn"
              >
                Enroll Now
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <img
                src={program.image}
                alt={program.title}
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="curriculum-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Comprehensive Curriculum
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need to master {program.title}
            </p>
          </motion.div>

          <div className="space-y-6">
            {program.modules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-2xl p-8 shadow-custom"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  {index + 1}. {module.title}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {module.topics.map((topic, topicIndex) => (
                    <div key={topicIndex} className="flex items-center space-x-2">
                      <CheckCircle size={18} className={`${program.color.replace("bg-", "text-")} flex-shrink-0`} />
                      <span className="text-slate-700">{topic}</span>
                    </div>
                  ))}
                </div>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Join hundreds of successful professionals who transformed their careers with this program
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

export default ProgramDetail;