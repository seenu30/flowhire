import React from 'react';
import { motion } from 'framer-motion';
import { Video, Clock, Users, Brain, Shield, BarChart } from 'lucide-react';

const features = [
  {
    icon: Video,
    title: 'One-Way Video Interviews',
    description: 'Record once, review anytime. Streamline your screening process with asynchronous video interviews.',
  },
  {
    icon: Clock,
    title: 'Time-Saving Automation',
    description: 'Automate candidate scheduling and follow-ups. Save up to 80% of your screening time.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Share candidate responses with your team and collect structured feedback in one place.',
  },
  {
    icon: Brain,
    title: 'AI-Powered Insights',
    description: 'Get intelligent candidate assessments and personality insights through advanced AI analysis.',
  },
  {
    icon: Shield,
    title: 'Bias Reduction',
    description: 'Standardize your interview process and reduce unconscious bias with structured evaluations.',
  },
  {
    icon: BarChart,
    title: 'Analytics Dashboard',
    description: 'Track hiring metrics and optimize your recruitment process with detailed analytics.',
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Hire Better
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful features that transform your hiring process from start to finish.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover-lift border border-gray-100"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;