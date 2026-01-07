import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      title: "Getting Started with Kubernetes: A Beginner's Guide",
      excerpt: "Learn the fundamentals of Kubernetes orchestration and how to deploy your first containerized application.",
      category: "DevOps",
      date: "Dec 15, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1645477704075-cb3d14b349ee?crop=entropy&cs=srgb&fm=jpg&q=85",
      author: "Sathish Kumar K"
    },
    {
      title: "SRE Best Practices: Building Reliable Systems",
      excerpt: "Explore key SRE principles and how to implement SLIs, SLOs, and error budgets in production environments.",
      category: "SRE",
      date: "Dec 12, 2024",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=srgb&fm=jpg&q=85",
      author: "Kaviarasan"
    },
    {
      title: "Securing Your CI/CD Pipeline: DevSecOps Essentials",
      excerpt: "Discover how to integrate security testing and vulnerability scanning into your continuous integration workflows.",
      category: "DevSecOps",
      date: "Dec 10, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1696013910376-c56f76dd8178?crop=entropy&cs=srgb&fm=jpg&q=85",
      author: "Sathish Kumar K"
    },
    {
      title: "MLOps Pipeline: From Model Training to Production",
      excerpt: "A comprehensive guide to building end-to-end ML pipelines with versioning, monitoring, and automated deployment.",
      category: "MLOps",
      date: "Dec 8, 2024",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1620829813573-7c9e1877706f?crop=entropy&cs=srgb&fm=jpg&q=85",
      author: "Kaviarasan"
    },
    {
      title: "AIOps: The Future of IT Operations",
      excerpt: "How artificial intelligence is transforming incident management, monitoring, and operational efficiency.",
      category: "AIOps",
      date: "Dec 5, 2024",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&q=85",
      author: "Sathish Kumar K"
    },
    {
      title: "Cloud Security Fundamentals: Protecting Your Infrastructure",
      excerpt: "Essential security practices for cloud environments including IAM, network security, and compliance.",
      category: "Cyber Security",
      date: "Dec 3, 2024",
      readTime: "11 min read",
      image: "https://images.unsplash.com/photo-1710770563074-6d9cc0d3e338?crop=entropy&cs=srgb&fm=jpg&q=85",
      author: "Kaviarasan"
    }
  ];

  const categories = ["All", "DevOps", "SRE", "DevSecOps", "MLOps", "AIOps", "Cyber Security"];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-slate-50" data-testid="blog-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Knowledge <span className="text-gradient">Hub</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Insights, tutorials, and best practices from industry experts
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="blog-content">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  index === 0
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
                data-testid={`category-${category.toLowerCase().replace(" ", "-")}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-custom card-hover"
                data-testid={`blog-post-${index}`}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                    {post.category}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        {post.date}
                      </span>
                      <span className="flex items-center">
                        <Clock size={14} className="mr-1" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">By {post.author}</span>
                    <button className="text-blue-600 font-semibold flex items-center hover:text-blue-700 transition-colors">
                      Read More
                      <ArrowRight size={16} className="ml-1" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;