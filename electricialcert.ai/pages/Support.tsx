import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  {
    category: 'Getting Started',
    question: 'How do I create my first certificate?',
    answer: 'Click the "New Certificate" button on the dashboard, select your certificate type (e.g., EICR, EIC, Minor Works), fill in the client details, and follow the guided form. Our AI assistant can help populate fields from photos or voice commands.'
  },
  {
    category: 'Getting Started',
    question: 'What certificate types are available?',
    answer: 'We support all major UK electrical certificates including EICR (Electrical Installation Condition Report), EIC (Electrical Installation Certificate), Minor Works, PAT Testing, Emergency Lighting, Fire Alarm certificates, and more.'
  },
  {
    category: 'AI Features',
    question: 'How does the AI assistant work?',
    answer: 'Our AI assistant, Sparky, uses voice commands and image recognition to help fill certificates. Simply click the microphone icon and speak naturally, or upload photos of electrical boards for automatic circuit detection and data extraction.'
  },
  {
    category: 'AI Features',
    question: 'Can I use voice commands to fill certificates?',
    answer: 'Yes! Enable voice commands in settings, then click the microphone icon. You can say things like "Client name is John Smith" or "Zs reading is 0.35 ohms" and the AI will populate the correct fields.'
  },
  {
    category: 'Technical',
    question: 'How do I upload photos for circuit detection?',
    answer: 'In the inspection section, click "Upload Photo" or use the camera icon. Take a clear photo of the consumer unit, and our AI will automatically detect and list all circuits with their ratings.'
  },
  {
    category: 'Technical',
    question: 'Are my certificates BS7671 compliant?',
    answer: 'Yes, all certificates are designed to meet BS7671 requirements. The system includes built-in validation for test values and will alert you if any readings exceed regulatory limits.'
  },
  {
    category: 'Billing',
    question: 'How do credits work?',
    answer: 'Each certificate generation uses 1 credit. Credits never expire and can be purchased in bulk for discounts. You can buy credits from the dashboard or when prompted.'
  },
  {
    category: 'Billing',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit and debit cards through our secure Stripe payment system. For enterprise accounts, we also offer invoicing options.'
  },
  {
    category: 'Account',
    question: 'Can I add my company logo to certificates?',
    answer: 'Yes! Go to My Account > Company Details and upload your logo. It will automatically appear on all generated certificates.'
  },
  {
    category: 'Account',
    question: 'How do I add my digital signature?',
    answer: 'Navigate to My Account > Signature tab. You can draw your signature using mouse or touch, or upload an image of your signature.'
  }
];

export const Support: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'faq' | 'contact' | 'guides'>('faq');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [contactForm, setContactForm] = useState({
    subject: 'Technical Support',
    message: ''
  });
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const categories = ['all', ...Array.from(new Set(faqData.map(item => item.category)))];
  const filteredFAQ = selectedCategory === 'all' 
    ? faqData 
    : faqData.filter(item => item.category === selectedCategory);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the message
    alert('Thank you for your message. We\'ll respond within 24 hours.');
    setContactForm({ subject: 'Technical Support', message: '' });
  };

  return (
    <div className="support-page max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Support Center</h1>
      
      <div className="support-tabs flex space-x-1 mb-6 border-b">
        <button
          className={`px-4 py-2 font-medium transition-colors ${
            activeSection === 'faq' 
              ? 'border-b-2 border-brand-primary text-brand-primary' 
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveSection('faq')}
        >
          FAQ
        </button>
        <button
          className={`px-4 py-2 font-medium transition-colors ${
            activeSection === 'contact' 
              ? 'border-b-2 border-brand-primary text-brand-primary' 
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveSection('contact')}
        >
          Contact Us
        </button>
        <button
          className={`px-4 py-2 font-medium transition-colors ${
            activeSection === 'guides' 
              ? 'border-b-2 border-brand-primary text-brand-primary' 
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveSection('guides')}
        >
          User Guides
        </button>
      </div>
      
      {activeSection === 'faq' && (
        <div className="faq-section">
          <div className="mb-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <div className="space-y-4">
            {filteredFAQ.map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                >
                  <span className="font-medium">{item.question}</span>
                  <svg
                    className={`w-5 h-5 transform transition-transform ${
                      expandedFAQ === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedFAQ === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {activeSection === 'contact' && (
        <div className="contact-section bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have a question that wasn't answered in the FAQ? Send us a message and we'll get back to you within 24 hours.
          </p>
          
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <select
                value={contactForm.subject}
                onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                <option>Technical Support</option>
                <option>Billing Question</option>
                <option>Feature Request</option>
                <option>Bug Report</option>
                <option>Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                rows={6}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
                placeholder="Describe your issue or question..."
              />
            </div>
            
            <button
              type="submit"
              className="px-6 py-2 bg-brand-primary text-white rounded hover:bg-brand-primary-dark transition-colors"
            >
              Send Message
            </button>
          </form>
          
          <div className="mt-8 pt-8 border-t">
            <h3 className="font-semibold mb-2">Other Ways to Reach Us</h3>
            <p className="text-gray-600">
              Email: support@electricalcertai.com<br />
              Phone: 0800 123 4567 (Mon-Fri, 9am-5pm GMT)
            </p>
          </div>
        </div>
      )}
      
      {activeSection === 'guides' && (
        <div className="guides-section grid gap-4 md:grid-cols-2">
          <GuideCard
            title="Getting Started Guide"
            description="Learn the basics of creating your first electrical certificate"
            topics={['Account setup', 'Creating certificates', 'Basic navigation']}
          />
          <GuideCard
            title="Using Voice Commands"
            description="Master the AI assistant voice features for faster data entry"
            topics={['Voice setup', 'Common commands', 'Tips & tricks']}
          />
          <GuideCard
            title="Photo Analysis Guide"
            description="Learn how to use photo uploads for automatic circuit detection"
            topics={['Taking good photos', 'Circuit detection', 'Troubleshooting']}
          />
          <GuideCard
            title="Advanced Features"
            description="Explore advanced features for power users"
            topics={['Bulk operations', 'Custom templates', 'API access']}
          />
          <GuideCard
            title="BS7671 Compliance"
            description="Understanding regulatory compliance and validation"
            topics={['Test limits', 'Validation rules', 'Common issues']}
          />
          <GuideCard
            title="Billing & Credits"
            description="Everything about credits, pricing, and billing"
            topics={['Credit system', 'Bulk discounts', 'Invoice management']}
          />
        </div>
      )}
    </div>
  );
};

// Guide Card Component
const GuideCard: React.FC<{
  title: string;
  description: string;
  topics: string[];
}> = ({ title, description, topics }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="space-y-1">
        <p className="text-sm font-medium text-gray-700">Topics covered:</p>
        <ul className="text-sm text-gray-600 list-disc list-inside">
          {topics.map((topic, index) => (
            <li key={index}>{topic}</li>
          ))}
        </ul>
      </div>
      <button className="mt-4 text-brand-primary hover:text-brand-primary-dark font-medium text-sm">
        Read Guide →
      </button>
    </div>
  );
};