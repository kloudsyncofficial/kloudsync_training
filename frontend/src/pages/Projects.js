import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Code, Server, Shield, Database, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Projects = () => {
  const projects = [
    {
      title: "Enterprise CI/CD Pipeline",
      category: "DevOps",
      description: "Build a complete CI/CD pipeline with Jenkins, Docker, and Kubernetes for automated deployment to cloud infrastructure.",
      icon: <Server className="w-8 h-8" />,
      color: "bg-blue-500",
      skills: ["Jenkins", "Docker", "Kubernetes", "AWS", "Terraform"],
      image: "https://images.unsplash.com/photo-1645477704075-cb3d14b349ee?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      title: "Production Monitoring System",
      category: "SRE",
      description: "Design and implement a comprehensive monitoring solution using Prometheus, Grafana, and alerting systems.",
      icon: <Database className="w-8 h-8" />,
      color: "bg-emerald-500",
      skills: ["Prometheus", "Grafana", "ELK Stack", "Alert Manager", "SLOs"],
      image: "https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      title: "Secure DevOps Pipeline",
      category: "DevSecOps",
      description: "Implement security scanning, vulnerability assessment, and compliance checks in your CI/CD workflow.",
      icon: <Shield className="w-8 h-8" />,
      color: "bg-red-500",
      skills: ["SAST", "DAST", "Container Security", "Secrets Management", "Compliance"],
      image: "https://images.unsplash.com/photo-1696013910376-c56f76dd8178?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      title: "ML Model Deployment Platform",
      category: "MLOps",
      description: "Create an end-to-end MLOps platform for model training, versioning, deployment, and monitoring.",
      icon: <Code className="w-8 h-8" />,
      color: "bg-purple-500",
      skills: ["MLflow", "Kubeflow", "Model Registry", "CI/CD for ML", "Monitoring"],
      image: "https://images.unsplash.com/photo-1620829813573-7c9e1877706f?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      title: "AI-Powered Monitoring",
      category: "AIOps",
      description: "Build an intelligent monitoring system that uses AI for anomaly detection and predictive alerting.",
      icon: <Database className="w-8 h-8" />,
      color: "bg-orange-500",
      skills: ["Anomaly Detection", "Log Analysis", "AI/ML", "Predictive Alerts", "Incident Correlation"],
      image: "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      title: "Cloud Security Infrastructure",
      category: "Cyber Security",
      description: "Design and implement a secure cloud infrastructure with IAM, network security, and zero trust architecture.",
      icon: <Shield className="w-8 h-8" />,
      color: "bg-indigo-500",
      skills: ["IAM", "Zero Trust", "Network Security", "Threat Detection", "Compliance"],
      image: "https://images.unsplash.com/photo-1710770563074-6d9cc0d3e338?crop=entropy&cs=srgb&fm=jpg&q=85"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-slate-50" data-testid="projects-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Real-World <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Build production-grade projects that showcase your expertise to potential employers
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="projects-content">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-custom card-hover"
                data-testid={`project-${index}`}
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute top-4 right-4 ${project.color} w-16 h-16 rounded-xl flex items-center justify-center text-white shadow-lg`}>
                    {project.icon}
                  </div>
                </div>
                <div className="p-6">
                  <div className="inline-block bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Key Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-12 shadow-custom text-center"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Portfolio-Ready Projects
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Every project you build at KLOUDSYNC is designed to be resume-worthy and showcase-ready. You'll gain hands-on experience with production-grade architectures and industry best practices.
            </p>
            <Link
              to="/programs"
              className="btn-primary inline-flex items-center"
              data-testid="start-building-cta"
            >
              Start Building
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;