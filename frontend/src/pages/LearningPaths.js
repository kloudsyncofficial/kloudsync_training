import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Route, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const LearningPaths = () => {
  const paths = [
    {
      title: "Complete DevOps Journey",
      duration: "12 Weeks",
      level: "Beginner to Advanced",
      description: "Start from Linux basics and progress to advanced Kubernetes orchestration and cloud automation.",
      color: "bg-blue-500",
      steps: [
        { phase: "Week 1-2", topic: "Linux & Networking Fundamentals", status: "completed" },
        { phase: "Week 3-4", topic: "Git, GitHub & Version Control", status: "completed" },
        { phase: "Week 5-6", topic: "CI/CD with Jenkins & GitHub Actions", status: "in-progress" },
        { phase: "Week 7-8", topic: "Docker & Containerization", status: "upcoming" },
        { phase: "Week 9-10", topic: "Kubernetes Orchestration", status: "upcoming" },
        { phase: "Week 11-12", topic: "Terraform, Ansible & Monitoring", status: "upcoming" }
      ]
    },
    {
      title: "SRE Excellence Path",
      duration: "10 Weeks",
      level: "Intermediate to Advanced",
      description: "Master site reliability engineering principles and production-ready practices.",
      color: "bg-emerald-500",
      steps: [
        { phase: "Week 1-2", topic: "SLIs, SLOs & Error Budgets", status: "completed" },
        { phase: "Week 3-4", topic: "Incident Management & On-Call", status: "in-progress" },
        { phase: "Week 5-6", topic: "Production Readiness Reviews", status: "upcoming" },
        { phase: "Week 7-8", topic: "Chaos Engineering", status: "upcoming" },
        { phase: "Week 9-10", topic: "Reliability Patterns & Case Studies", status: "upcoming" }
      ]
    },
    {
      title: "Security Professional Track",
      duration: "12 Weeks",
      level: "Beginner to Advanced",
      description: "Comprehensive journey from security fundamentals to advanced cloud security practices.",
      color: "bg-red-500",
      steps: [
        { phase: "Week 1-3", topic: "Security Fundamentals & Threat Models", status: "completed" },
        { phase: "Week 4-6", topic: "Cloud Security & IAM", status: "in-progress" },
        { phase: "Week 7-9", topic: "Network Security & Zero Trust", status: "upcoming" },
        { phase: "Week 10-12", topic: "SOC Operations & Hands-on Labs", status: "upcoming" }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-slate-50" data-testid="learning-paths-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Structured <span className="text-gradient">Learning Paths</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Follow proven roadmaps designed to take you from beginner to expert in your chosen domain
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="paths-content">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {paths.map((path, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-2xl overflow-hidden shadow-custom"
                data-testid={`learning-path-${index}`}
              >
                <div className="grid lg:grid-cols-3">
                  <div className={`${path.color} p-8 lg:p-12 text-white`}>
                    <Route size={48} className="mb-6" />
                    <h3 className="text-3xl font-bold mb-4">{path.title}</h3>
                    <p className="mb-6 opacity-90">{path.description}</p>
                    <div className="space-y-2">
                      <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                        {path.duration}
                      </div>
                      <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium ml-2">
                        {path.level}
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-2 p-8 lg:p-12">
                    <h4 className="text-xl font-bold text-slate-900 mb-6">Learning Roadmap:</h4>
                    <div className="space-y-4">
                      {path.steps.map((step, stepIndex) => (
                        <div
                          key={stepIndex}
                          className={`flex items-start space-x-4 p-4 rounded-xl ${
                            step.status === "completed"
                              ? "bg-green-50 border border-green-200"
                              : step.status === "in-progress"
                              ? "bg-blue-50 border border-blue-200"
                              : "bg-slate-100 border border-slate-200"
                          }`}
                        >
                          <div className="flex-shrink-0 mt-1">
                            <CheckCircle
                              size={20}
                              className={`${
                                step.status === "completed"
                                  ? "text-green-600"
                                  : step.status === "in-progress"
                                  ? "text-blue-600"
                                  : "text-slate-400"
                              }`}
                            />
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-slate-900">{step.phase}</span>
                              <span
                                className={`text-xs px-2 py-1 rounded-full font-medium ${
                                  step.status === "completed"
                                    ? "bg-green-100 text-green-700"
                                    : step.status === "in-progress"
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-slate-200 text-slate-600"
                                }`}
                              >
                                {step.status === "completed"
                                  ? "Completed"
                                  : step.status === "in-progress"
                                  ? "In Progress"
                                  : "Upcoming"}
                              </span>
                            </div>
                            <p className="text-slate-600">{step.topic}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8">
                      <Link
                        to="/programs"
                        className="inline-flex items-center bg-slate-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-slate-800 transition-all"
                      >
                        Start This Path
                        <ArrowRight className="ml-2" size={20} />
                      </Link>
                    </div>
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
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Need Help Choosing Your Path?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Our career advisors can help you select the right learning path based on your goals
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center">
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

export default LearningPaths;