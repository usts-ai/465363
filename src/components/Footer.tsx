import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerAnimation = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      }
    }
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const socialIcons = [
    { name: 'Facebook', path: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z' },
    { name: 'Twitter', path: 'M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84' },
    { name: 'Instagram', path: 'M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm6.5 5.5c.828 0 1.5.672 1.5 1.5s-.672 1.5-1.5 1.5-1.5-.672-1.5-1.5.672-1.5 1.5-1.5zm-6.5-2c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5 2.24-5 5-5zm0 2c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z' },
    { name: 'LinkedIn', path: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z' }
  ];

  const footerLinks = [
    { 
      title: 'À propos',
      links: [
        { name: 'Notre histoire', url: '#' },
        { name: 'Notre équipe', url: '#' },
        { name: 'Partenaires', url: '#' },
        { name: 'Presse', url: '#' }
      ]
    },
    { 
      title: 'Services',
      links: [
        { name: 'Événements', url: '#' },
        { name: 'Boutique', url: '#' },
        { name: 'Abonnements', url: '#' },
        { name: 'Support technique', url: '#' }
      ]
    },
    { 
      title: 'Support',
      links: [
        { name: 'FAQ', url: '#' },
        { name: 'Contactez-nous', url: '#' },
        { name: 'Livraison & Retours', url: '#' },
        { name: 'Protection des données', url: '#' }
      ]
    }
  ];

  return (
    <motion.footer 
      className="bg-gradient-to-r from-blue-600 to-red-600 text-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={footerAnimation}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo et description */}
          <motion.div variants={itemAnimation} className="space-y-4">
            <div className="text-2xl md:text-3xl font-bold">
              Event<span className="text-yellow-300">Shop</span>
            </div>
            <p className="text-gray-200 mt-2">
              La plateforme qui révolutionne la gestion d'événements et l'e-commerce en une seule solution complète.
            </p>
            <div className="flex space-x-4 mt-6">
              {socialIcons.map((icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="bg-white bg-opacity-20 hover:bg-opacity-40 rounded-full p-2 transition-all duration-300"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg 
                    className="w-5 h-5" 
                    fill="currentColor" 
                    viewBox="0 0 24 24" 
                    aria-hidden="true"
                  >
                    <path d={icon.path}></path>
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Liens du footer */}
          {footerLinks.map((section, index) => (
            <motion.div 
              key={index}
              variants={itemAnimation}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <motion.a
                      href={link.url}
                      className="text-gray-200 hover:text-white hover:underline transition-colors flex items-center"
                      whileHover={{ x: 5 }}
                    >
                      <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          variants={itemAnimation}
          className="border-t border-white border-opacity-20 mt-10 pt-8"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-4">Inscrivez-vous à notre newsletter</h3>
              <p className="text-gray-200">Restez informé des derniers événements et produits</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Votre adresse e-mail"
                className="flex-grow py-3 px-4 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-yellow-400 text-gray-900 font-semibold py-3 px-6 rounded-lg hover:bg-yellow-300 transition-colors"
              >
                S'abonner
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div 
          variants={itemAnimation}
          className="text-center text-sm text-gray-200 mt-10"
        >
          <p>© {new Date().getFullYear()} EventShop. Tous droits réservés.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:underline">Mentions légales</a>
            <span>•</span>
            <a href="#" className="hover:underline">Politique de confidentialité</a>
            <span>•</span>
            <a href="#" className="hover:underline">Conditions d'utilisation</a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
