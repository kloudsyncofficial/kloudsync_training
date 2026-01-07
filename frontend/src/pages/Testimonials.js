import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "DevOps Engineer at Amazon",
      image: "https://images.unsplash.com/photo-1710770563074-6d9cc0d3e338?crop=entropy&cs=srgb&fm=jpg&q=85",
      rating: 5,
      text: "KLOUDSYNC transformed my career! The hands-on approach and industry-relevant curriculum helped me land my dream job at Amazon. The mentors are exceptional and truly care about your success.",
      course: "DevOps (A-Z)"
    },
    {
      name: "Priya Sharma",
      role: "SRE at Google",
      image: "https://images.unsplash.com/photo-1620829813573-7c9e1877706f?crop=entropy&cs=srgb&fm=jpg&q=85",
      rating: 5,
      text: "The SRE program at KLOUDSYNC gave me the confidence and skills needed to excel in production environments. The real-world projects and incident management training were invaluable.",
      course: "SRE"
    },
    {
      name: "Arjun Patel",
      role: "Security Engineer at Microsoft",
      image: "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&q=85",
      rating: 5,
      text: "Best investment in my career! The DevSecOps program covered everything from secure pipelines to compliance. The placement support team helped me secure multiple offers.",
      course: "DevSecOps"
    },
    {
      name: "Sneha Reddy",
      role: "MLOps Engineer at Netflix",
      image: "https://images.unsplash.com/photo-1696013910376-c56f76dd8178?crop=entropy&cs=srgb&fm=jpg&q=85",
      rating: 5,
      text: "KLOUDSYNC's MLOps program is top-notch. The instructors have real industry experience, and the curriculum is constantly updated with the latest tools and practices.",
      course: "MLOps"
    },
    {
      name: "Vikram Singh",
      role: "Cloud Security Specialist at AWS",
      image: "https://images.unsplash.com/photo-1645477704075-cb3d14b349ee?crop=entropy&cs=srgb&fm=jpg&q=85",
      rating: 5,
      text: "The cyber security program exceeded my expectations. Hands-on labs, real threat scenarios, and expert guidance prepared me perfectly for the industry challenges.",
      course: "Cyber Security"
    },
    {
      name: "Aisha Khan",
      role: "AIOps Engineer at IBM",
      image: "https://images.unsplash.com/photo-1741699427706-7bfb38c716d8?crop=entropy&cs=srgb&fm=jpg&q=85",
      rating: 5,
      text: "Transitioning to AIOps seemed daunting, but KLOUDSYNC made it seamless. The program structure and mentorship helped me build strong foundations in AI-driven operations.",
      course: "AIOps"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-slate-50" data-testid="testimonials-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Student <span className="text-gradient">Success Stories</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Hear from our alumni who have transformed their careers with KLOUDSYNC
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="testimonials-list">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-2xl p-8 shadow-custom card-hover relative"
                data-testid={`testimonial-${index}`}
              >
                <div className="absolute top-8 right-8 text-blue-200">
                  <Quote size={48} />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h3 className="font-bold text-slate-900">{testimonial.name}</h3>
                      <p className="text-sm text-slate-600">{testimonial.role}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  
                  <p className="text-slate-700 mb-4 leading-relaxed">{testimonial.text}</p>
                  
                  <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    {testimonial.course}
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
              Ready to Write Your Success Story?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Join hundreds of successful professionals who transformed their careers with KLOUDSYNC
            </p>
            <a
              href="/programs"
              className="btn-primary inline-block"
              data-testid="explore-programs-cta"
            >
              Explore Programs
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;