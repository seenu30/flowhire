import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Video, Users, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Create Your Account',
    description: 'Sign up in minutes and customize your interview templates.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Video,
    title: 'Set Up Questions',
    description: 'Create your video questions and customize time limits.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: Users,
    title: 'Invite Candidates',
    description: 'Send automated invitations to your candidates.',
    color: 'bg-pink-100 text-pink-600',
  },
  {
    icon: CheckCircle,
    title: 'Review & Decide',
    description: 'Evaluate responses and make informed hiring decisions.',
    color: 'bg-green-100 text-green-600',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How FlowHire Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started with one-way video interviews in four simple steps.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-white p-8 rounded-2xl shadow-lg"
              >
                <div className={`w-12 h-12 ${step.color} rounded-full flex items-center justify-center mb-6`}>
                  <step.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-semibold">
                  {index + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-16"
        >
          <button className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors">
            Start Your Free Trial
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;