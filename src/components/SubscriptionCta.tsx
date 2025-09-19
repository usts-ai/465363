import React from 'react';
import { motion } from 'framer-motion';

const SubscriptionCta: React.FC = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-red-800 opacity-90 z-0"></div>
      
      {/* Animated shapes */}
      <div className="absolute inset-0 z-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white bg-opacity-10"
            style={{
              width: `${Math.random() * 300 + 50}px`,
              height: `${Math.random() * 300 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
              scale: [1, 1.1, 1],
              rotate: [0, Math.random() * 30 - 15],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-3xl mx-auto text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Abonnez-vous pour des avantages exclusifs</h2>
            <p className="text-xl text-gray-200 mb-8">
              Rejoignez notre programme d'abonnement pour obtenir des réductions sur les événements, 
              un accès prioritaire aux billets et des offres spéciales sur notre boutique.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-6 mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {[
              {
                name: "Découverte",
                price: "9,99€",
                period: "par mois",
                features: [
                  "Réduction de 5% sur les événements",
                  "Accès 24h en avance aux billets",
                  "Réduction de 5% sur la boutique",
                  "Newsletter exclusive"
                ],
                recommended: false
              },
              {
                name: "Premium",
                price: "19,99€",
                period: "par mois",
                features: [
                  "Réduction de 15% sur les événements",
                  "Accès 72h en avance aux billets",
                  "Réduction de 10% sur la boutique",
                  "Newsletter exclusive",
                  "Événements VIP mensuels"
                ],
                recommended: true
              },
              {
                name: "Business",
                price: "49,99€",
                period: "par mois",
                features: [
                  "Réduction de 25% sur les événements",
                  "Accès 1 semaine en avance aux billets",
                  "Réduction de 20% sur la boutique",
                  "Newsletter exclusive",
                  "Événements VIP mensuels",
                  "Service client prioritaire"
                ],
                recommended: false
              }
            ].map((plan, index) => (
              <motion.div 
                key={index}
                className={`bg-white rounded-2xl overflow-hidden shadow-xl relative ${
                  plan.recommended ? "transform md:-translate-y-4 scale-105" : ""
                }`}
                whileHover={{ scale: plan.recommended ? 1.05 : 1.03 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                {plan.recommended && (
                  <div className="absolute top-0 inset-x-0 bg-yellow-400 text-gray-900 text-center text-sm font-semibold py-1">
                    Le plus populaire
                  </div>
                )}
                <div className={`p-6 ${plan.recommended ? "pt-8" : ""}`}>
                  <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline">
                    <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-1">{plan.period}</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="h-5 w-5 text-green-500 shrink-0 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <motion.button
                      className={`w-full py-3 px-4 rounded-lg font-semibold ${
                        plan.recommended
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "bg-gray-100 hover:bg-gray-200 text-gray-900"
                      }`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      S'abonner
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <p className="text-gray-300">
              Tous les abonnements sont sans engagement et peuvent être annulés à tout moment.
              <br />
              <a href="#" className="underline hover:text-white">Voir toutes les conditions</a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionCta;
