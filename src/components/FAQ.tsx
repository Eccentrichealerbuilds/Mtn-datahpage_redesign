import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  toggleOpen: () => void;
  index: number;
}
const FAQItem = ({
  question,
  answer,
  isOpen,
  toggleOpen,
  index
}: FAQItemProps) => {
  return <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md" data-aos="fade-up" data-aos-delay={index * 100}>
      <button className={`w-full flex justify-between items-center p-5 text-left ${isOpen ? 'bg-yellow-50 dark:bg-yellow-900/20' : 'bg-white dark:bg-slate-800'} hover:bg-yellow-50 dark:hover:bg-yellow-900/10 transition`} onClick={toggleOpen}>
        <span className="font-medium text-slate-800 dark:text-slate-200">
          {question}
        </span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'text-yellow-500 rotate-180' : 'text-slate-500 dark:text-slate-400'}`} />
      </button>
      <div className="overflow-hidden transition-all duration-300" style={{
      maxHeight: isOpen ? '200px' : '0',
      opacity: isOpen ? 1 : 0
    }}>
        <div className="p-5 bg-yellow-50/50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400">{answer}</p>
        </div>
      </div>
    </div>;
};
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const faqs = [{
    question: 'How do I check my data balance?',
    answer: 'Dial *131*4# or send "2" to 131 via SMS to check your data balance. You can also check your balance through our mobile app or web portal.'
  }, {
    question: 'How long does it take for my data to be activated?',
    answer: "Our next-generation data bundles are activated immediately after successful payment. You'll receive a confirmation message within seconds."
  }, {
    question: 'Can I share my data with others?',
    answer: 'Yes, you can share your data with up to 5 friends and family members using our Data Share feature. Simply dial *131*2# or use our app to manage your data sharing.'
  }, {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major debit/credit cards, bank transfers, USSD payments, mobile money, and cryptocurrency payments for maximum convenience.'
  }, {
    question: 'Is 5G coverage available in my area?',
    answer: 'Our 5G network is rapidly expanding. Check our coverage map in the app or website to see if 5G is available in your area. All our data plans are automatically 5G-ready when coverage is available.'
  }];
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const filteredFaqs = faqs.filter(faq => faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || faq.answer.toLowerCase().includes(searchQuery.toLowerCase()));
  return <section className="mb-16" data-aos="fade-up">
      <div className="text-center mb-10">
        <div className="inline-block p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full mb-4">
          <HelpCircle size={28} className="text-yellow-600 dark:text-yellow-400" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-200 mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Got questions about our next-gen data plans? We've got answers. If you
          can't find what you're looking for, reach out to our support team.
        </p>
      </div>
      <div className="max-w-3xl mx-auto mb-8">
        <div className="relative">
          <input type="text" placeholder="Search FAQs..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full p-3 pl-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 text-slate-800 dark:text-slate-200" />
          <HelpCircle size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
      </div>
      <div className="max-w-3xl mx-auto space-y-4">
        {filteredFaqs.length > 0 ? filteredFaqs.map((faq, index) => <FAQItem key={index} question={faq.question} answer={faq.answer} isOpen={openIndex === index} toggleOpen={() => toggleFAQ(index)} index={index} />) : <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <p className="text-slate-600 dark:text-slate-400">
              No FAQs match your search. Try different keywords or{' '}
              <a href="#" className="text-yellow-500 hover:text-yellow-600">
                contact support
              </a>
              .
            </p>
          </div>}
      </div>
    </section>;
};
export default FAQ;