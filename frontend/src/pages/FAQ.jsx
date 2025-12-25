/**
 * FAQ Page
 * 
 * Frequently Asked Questions
 */

import React from 'react';
import { HelpCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const FAQ = () => {
  const faqs = [
    {
      question: 'Is my feedback anonymous?',
      answer: 'Your feedback is not completely anonymous as we collect your name and email to follow up if needed. However, your contact details are kept confidential and are not shared publicly on the View Feedback page. Only our admin team has access to your complete information.'
    },
    {
      question: 'How long does it take to get a response?',
      answer: 'We typically respond to feedback within 24-48 hours during business days. If you\'ve checked the "I would like a response" option, our team will reach out to you via email. Urgent issues are prioritized and addressed even faster.'
    },
    {
      question: 'How does AI analyze my feedback?',
      answer: 'Our AI system analyzes your feedback text to automatically detect sentiment (positive, neutral, or negative) and suggests relevant categories. This helps our team prioritize issues and identify patterns across thousands of feedback entries. The AI uses natural language processing to understand the context and intent of your message.'
    },
    {
      question: 'Can I edit or delete my feedback after submission?',
      answer: 'Currently, feedback cannot be edited or deleted directly by customers after submission. However, if you need to make changes or remove your feedback, please contact our support team at support@reliancefashionworld.com with your feedback details, and we\'ll assist you.'
    },
    {
      question: 'What happens after I submit feedback?',
      answer: 'After submission, your feedback goes through these steps: (1) AI analyzes it for sentiment and category, (2) It appears on the public feedback page, (3) Our admin team reviews it and updates the status (New → In Review → Resolved), (4) If you requested a response, our team will reach out to you via email.'
    },
    {
      question: 'Do you really act on customer feedback?',
      answer: 'Absolutely! Customer feedback directly influences our decisions. We use feedback data to improve product quality, train our staff, optimize store layouts, enhance our online experience, and update policies. Many of our recent improvements, including this feedback portal itself, were inspired by customer suggestions.'
    },
    {
      question: 'Can I provide feedback about online orders?',
      answer: 'Yes! When filling the feedback form, simply select "Online Website" or "Mobile App" as your visit type, and choose "Online" as the location. You can then share your experience about delivery, packaging, product quality, or any aspect of your online shopping experience.'
    },
    {
      question: 'What should I include in my feedback?',
      answer: 'For faster resolution, please include: (1) Date and time of your visit/order, (2) Specific store location or order number, (3) Details about what happened, (4) Any staff names if applicable, (5) Photos if relevant. The more specific you are, the better we can address your concerns.'
    },
    {
      question: 'Is this portal secure?',
      answer: 'Yes, we take data security seriously. All feedback submissions are encrypted and stored securely. Your personal information (email, phone) is only accessible to our admin team and is never shared with third parties or displayed publicly.'
    },
    {
      question: 'Can I give positive feedback too?',
      answer: 'Absolutely! We love hearing about positive experiences. When our team members provide exceptional service or when you have a great shopping experience, please let us know. Positive feedback helps us recognize and reward our best performers and understand what we\'re doing right.'
    },
    {
      question: 'What if I have a complaint about a product defect?',
      answer: 'For product defects, please provide feedback with details and photos if possible. Select "Product Quality" as the category and check the box to request a response. Our team will reach out to arrange a replacement or refund according to our return policy. For immediate assistance, you can also call our customer care at 1800-123-4567.'
    },
    {
      question: 'How can I view my submitted feedback?',
      answer: 'After submission, you can visit the "View Feedback" page to see all public feedback entries. Your feedback will be listed there (without showing your email/phone publicly). You can also check if the admin team has added any response to your feedback.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F7F7FA] to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-[#FF7A00]/10 rounded-full flex items-center justify-center">
              <HelpCircle className="text-[#FF7A00]" size={32} />
            </div>
          </div>
          <h1 
            className="text-3xl sm:text-4xl font-bold text-[#222222] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our feedback portal
          </p>
        </div>

        {/* FAQ Accordion */}
        <Card>
          <CardContent className="pt-6">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    <span className="font-semibold text-[#222222]">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Still Have Questions */}
        <Card className="mt-8 bg-gradient-to-r from-[#003399] to-[#0044bb] text-white">
          <CardHeader>
            <CardTitle>Still Have Questions?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              Can't find the answer you're looking for? Our AI chatbot is available 24/7 to help you, 
              or you can reach out to our support team.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="/contact"
                className="px-6 py-3 bg-[#FF7A00] hover:bg-[#e66d00] text-white rounded-full text-center font-medium transition-colors"
              >
                Contact Support
              </a>
              <a
                href="/submit-feedback"
                className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-full text-center font-medium transition-colors"
              >
                Submit Feedback
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FAQ;
