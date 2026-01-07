import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ChevronDown } from "lucide-react";

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What is KLOUDSYNC?",
          a: "KLOUDSYNC is a premier DevOps & Cloud Training Institute that offers comprehensive training in DevOps, SRE, DevSecOps, MLOps, AIOps, and Cyber Security. We focus on practical, hands-on learning with industry-relevant curriculum designed by experts."
        },
        {
          q: "Who can join KLOUDSYNC programs?",
          a: "Our programs are designed for students, working professionals looking to transition into DevOps/Cloud roles, and companies seeking corporate training. We offer courses for all levels from beginner to advanced."
        },
        {
          q: "What makes KLOUDSYNC different from other training institutes?",
          a: "We offer enterprise-level training with real-world projects, mentorship from industry veterans, comprehensive placement support, and partnerships with leading tech companies. Our curriculum is constantly updated to match industry demands."
        }
      ]
    },
    {
      category: "Programs",
      questions: [
        {
          q: "How long are the training programs?",
          a: "Program durations vary: DevOps (12 weeks), SRE (10 weeks), DevSecOps (10 weeks), MLOps (10 weeks), AIOps (8 weeks), and Cyber Security (12 weeks). All programs include hands-on projects and real-world scenarios."
        },
        {
          q: "Are the programs online or offline?",
          a: "We offer both online and offline training options to suit your schedule and learning preferences. Our online programs are interactive with live sessions, while offline programs provide in-person mentorship."
        },
        {
          q: "What is the curriculum structure?",
          a: "Each program covers fundamentals to advanced topics with A-Z coverage. The curriculum includes theoretical concepts, hands-on labs, real-world projects, case studies, and industry best practices."
        },
        {
          q: "Do you provide certifications?",
          a: "Yes, upon successful completion of the program, you receive a KLOUDSYNC certificate. We also help you prepare for industry-recognized certifications like AWS, Azure, Kubernetes, and more."
        }
      ]
    },
    {
      category: "Placement Support",
      questions: [
        {
          q: "What placement support do you offer?",
          a: "We provide comprehensive placement support including resume building, mock interviews, interview preparation, job referrals, and direct connections with our 50+ corporate partners. Our placement rate is 95%."
        },
        {
          q: "Which companies hire from KLOUDSYNC?",
          a: "Our alumni have been placed in leading companies including Amazon, Google, Microsoft, Netflix, IBM, AWS, and many other product and service companies across the globe."
        },
        {
          q: "Is placement guaranteed?",
          a: "While we cannot guarantee placement, we provide extensive support to help you succeed. Our 95% placement rate speaks to the effectiveness of our training and placement assistance."
        }
      ]
    },
    {
      category: "Fees & Payment",
      questions: [
        {
          q: "What are the program fees?",
          a: "Program fees vary by course. Please contact us at kloudsyncofficial@gmail.com or call +91 9384763917 for detailed fee structure and available payment plans."
        },
        {
          q: "Do you offer EMI options?",
          a: "Yes, we offer flexible EMI options to make our programs accessible. Contact our admissions team for more details on payment plans."
        },
        {
          q: "Are there any scholarships available?",
          a: "We offer merit-based scholarships and special discounts for early enrollments. Contact us to learn about current scholarship opportunities."
        }
      ]
    },
    {
      category: "Technical Requirements",
      questions: [
        {
          q: "What are the prerequisites for joining?",
          a: "Prerequisites vary by program. Beginner programs like DevOps A-Z require basic computer knowledge, while advanced programs like AIOps require some technical background. We'll assess your level during consultation."
        },
        {
          q: "Do I need to have programming knowledge?",
          a: "Basic programming knowledge is helpful but not mandatory for most programs. We cover necessary scripting as part of the curriculum. For MLOps and AIOps, some programming experience is recommended."
        },
        {
          q: "What tools and technologies will I learn?",
          a: "You'll learn industry-standard tools including Linux, Git, Docker, Kubernetes, Jenkins, Terraform, Ansible, AWS/Azure/GCP, Prometheus, Grafana, and many more depending on your program."
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const index = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-slate-50" data-testid="faqs-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Find answers to common questions about KLOUDSYNC programs, admissions, and more
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="faqs-content">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-6">{category.category}</h2>
              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const index = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openIndex === index;
                  
                  return (
                    <div
                      key={questionIndex}
                      className="bg-slate-50 rounded-xl overflow-hidden"
                      data-testid={`faq-${categoryIndex}-${questionIndex}`}
                    >
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-slate-100 transition-colors"
                        data-testid={`faq-toggle-${categoryIndex}-${questionIndex}`}
                      >
                        <span className="font-semibold text-slate-900 pr-4">{faq.q}</span>
                        <ChevronDown
                          className={`flex-shrink-0 text-slate-600 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          size={20}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5">
                          <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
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
              Still Have Questions?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Our team is here to help you with any questions about our programs
            </p>
            <a
              href="/contact"
              className="btn-primary inline-block"
              data-testid="contact-us-cta"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQs;