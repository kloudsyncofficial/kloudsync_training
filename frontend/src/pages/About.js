import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Target, Heart, Award, Users } from "lucide-react";

const About = () => {
  const founders = [
    {
      name: "Sathish Kumar K",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1710770563074-6d9cc0d3e338?crop=entropy&cs=srgb&fm=jpg&q=85",
      bio: "Visionary leader with 15+ years of experience in DevOps and Cloud infrastructure. Passionate about empowering the next generation of tech professionals."
    },
    {
      name: "Kaviarasan",
      role: "Co-Founder & CTO",
      image: "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&q=85",
      bio: "Technical expert specializing in Site Reliability Engineering and DevSecOps. Committed to building world-class training programs that deliver real results."
    }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from curriculum design to student support.",
      color: "bg-blue-500"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Student Success",
      description: "Your success is our mission. We're committed to helping you achieve your career goals.",
      color: "bg-red-500"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Industry Relevance",
      description: "Our programs are designed with industry leaders to ensure you learn what matters most.",
      color: "bg-emerald-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community",
      description: "Join a thriving community of learners, mentors, and industry professionals.",
      color: "bg-purple-500"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-slate-50" data-testid="about-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              About <span className="text-gradient">KLOUDSYNC</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Engineering Reliability. Building Careers.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="mission-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Mission</h2>
              <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                KLOUDSYNC is a premier DevOps & Cloud Training Institute dedicated to transforming aspiring professionals into industry-ready experts. We cover comprehensive training in DevOps, SRE, DevSecOps, MLOps, AIOps, and Cyber Security.
              </p>
              <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                Our mission is to bridge the gap between education and industry by providing enterprise-level training that prepares students for real-world challenges.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                We believe in outcome-driven learning, combining theoretical knowledge with hands-on projects, mentorship from industry veterans, and comprehensive placement support.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1645477704075-cb3d14b349ee?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="KLOUDSYNC Mission"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50" data-testid="founders-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Meet Our Founders</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Led by industry veterans with a passion for education and technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {founders.map((founder, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-custom card-hover"
                data-testid={`founder-${index}`}
              >
                <div className="h-80 overflow-hidden">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{founder.name}</h3>
                  <p className="text-blue-600 font-semibold mb-4">{founder.role}</p>
                  <p className="text-slate-600 leading-relaxed">{founder.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              The principles that guide everything we do at KLOUDSYNC
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className={`${value.color} w-20 h-20 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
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
            <h2 className="text-4xl font-bold mb-6">Join Our Journey</h2>
            <p className="text-xl text-slate-300 mb-8">
              Be part of a community that's shaping the future of technology education
            </p>
            <a
              href="/contact"
              className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition-all inline-block"
              data-testid="join-cta-btn"
            >
              Get Started Today
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;