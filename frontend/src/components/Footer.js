import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Programs", path: "/programs" },
    { name: "Contact", path: "/contact" },
  ];

  const programs = [
    { name: "DevOps (A-Z)", path: "/programs/devops" },
    { name: "SRE", path: "/programs/sre" },
    { name: "DevSecOps", path: "/programs/devsecops" },
    { name: "MLOps", path: "/programs/mlops" },
    { name: "AIOps", path: "/programs/aiops" },
    { name: "Cyber Security", path: "/programs/cyber-security" },
  ];

  const resources = [
    { name: "Blog", path: "/blog" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "FAQs", path: "/faqs" },
    { name: "Learning Paths", path: "/learning-paths" },
  ];

  return (
    <footer className="bg-slate-900 text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-slate-900 font-bold text-2xl">K</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">KLOUDSYNC</h3>
                <p className="text-slate-400 text-sm">Engineering Reliability. Building Careers.</p>
              </div>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Premier DevOps & Cloud Training Institute covering DevOps, SRE, DevSecOps, MLOps, AIOps, and Cyber Security with enterprise-level training.
            </p>
            <div className="space-y-3">
              <div className="flex items-start space-x-3" data-testid="footer-email">
                <Mail size={18} className="text-blue-400 mt-1" />
                <a href="mailto:kloudsyncofficial@gmail.com" className="text-slate-300 hover:text-white transition-colors">
                  kloudsyncofficial@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-3" data-testid="footer-phone">
                <Phone size={18} className="text-blue-400 mt-1" />
                <a href="tel:+919384763917" className="text-slate-300 hover:text-white transition-colors">
                  +91 9384763917
                </a>
              </div>
              <div className="flex items-start space-x-3" data-testid="footer-address">
                <MapPin size={18} className="text-blue-400 mt-1" />
                <address className="text-slate-300 not-italic">
                  No: 29, Anna Nedumbadhai Choolaimedu,<br />
                  Kannagi Street Corner,<br />
                  Chennai, Tamil Nadu – 600094
                </address>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Programs</h4>
            <ul className="space-y-2">
              {programs.map((program) => (
                <li key={program.path}>
                  <Link
                    to={program.path}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {program.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-2">
              {resources.map((resource) => (
                <li key={resource.path}>
                  <Link
                    to={resource.path}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {resource.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm">
              © {currentYear} KLOUDSYNC, Inc. All rights reserved.
            </p>
            <div className="flex items-center space-x-6" data-testid="social-links">
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};