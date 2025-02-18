import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: 'Perfect for small teams just getting started with video interviews.',
    features: [
      'Up to 25 interviews per month',
      'Basic question templates',
      'Team collaboration (up to 3 users)',
      '720p video quality',
      '30-day video storage',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    monthlyPrice: 99,
    yearlyPrice: 79,
    description: 'Ideal for growing companies with active hiring needs.',
    features: [
      'Up to 100 interviews per month',
      'Advanced question templates',
      'Team collaboration (up to 10 users)',
      '1080p video quality',
      '90-day video storage',
      'Priority email & chat support',
      'Custom branding',
      'API access',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 249,
    yearlyPrice: 199,
    description: 'Custom solutions for large organizations with complex needs.',
    features: [
      'Unlimited interviews',
      'Custom question templates',
      'Unlimited team members',
      '4K video quality',
      'Unlimited video storage',
      '24/7 priority support',
      'Custom branding',
      'API access',
      'SSO integration',
      'Custom contracts',
    ],
  },
];

const Pricing = () => {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your hiring needs. No hidden fees.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!annual ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-600"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                  annual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm ${annual ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
              Annual (20% off)
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-white p-8 rounded-2xl ${
                tier.popular
                  ? 'ring-2 ring-primary-600 shadow-xl'
                  : 'border border-gray-200 shadow-lg'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-4 py-1 rounded-full text-sm font-semibold bg-primary-600 text-white">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <p className="text-gray-600 mb-6">{tier.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    ${annual ? tier.yearlyPrice : tier.monthlyPrice}
                  </span>
                  <span className="text-gray-600">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="w-5 h-5 text-primary-600 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                tier.popular
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}>
                Start Free Trial
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;