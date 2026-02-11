import { useState, useRef, useEffect } from 'react';
import { FiMessageCircle, FiX, FiSend, FiChevronRight } from 'react-icons/fi';

const faqData = [
  {
    question: 'How do I track my order?',
    answer: 'You can track your order by going to your Profile > Orders tab. Each order shows its current status (Pending, Processing, Shipped, Delivered). Once shipped, you\'ll see the updated status reflected there.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy on all products. Items must be in their original condition with packaging. To start a return, please contact us at support@mobiego.com with your order number.',
  },
  {
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 3-7 business days within Turkey. International shipping takes 7-14 business days depending on the destination. We offer free shipping on orders over $50.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept Credit Cards, Debit Cards, and Cash on Delivery. All online payments are processed securely with 256-bit SSL encryption.',
  },
  {
    question: 'How do I change my shipping address?',
    answer: 'Go to your Profile > Addresses tab. There you can add multiple addresses, edit existing ones, and set a default address for checkout.',
  },
  {
    question: 'Can I cancel my order?',
    answer: 'You can request cancellation for orders that are still in "Pending" status. Once an order moves to "Processing" or "Shipped", cancellation may not be possible. Contact us at support@mobiego.com for assistance.',
  },
  {
    question: 'Do you offer warranty on products?',
    answer: 'Yes! All smartphones come with a 1-year manufacturer warranty. Accessories have a 6-month warranty. The warranty covers manufacturing defects but not physical damage.',
  },
  {
    question: 'How do I reset my password?',
    answer: 'Go to your Profile > Security tab. Enter your current password and your new password. Click "Change Password" to update it.',
  },
  {
    question: 'Is my payment information secure?',
    answer: 'Absolutely. We use industry-standard SSL encryption for all transactions. We never store your full credit card details on our servers.',
  },
  {
    question: 'How do I contact customer support?',
    answer: 'You can reach us via email at support@mobiego.com, by phone at +90 (216) 400-2222, or through this chat. Our support team is available 24/7.',
  },
];

const HelpChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hi there! 👋 Welcome to MobieGO support. How can I help you today? Choose a question below or type your own.',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showFaq, setShowFaq] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleFaqClick = (faq) => {
    setMessages((prev) => [
      ...prev,
      { type: 'user', text: faq.question },
      { type: 'bot', text: faq.answer },
    ]);
    setShowFaq(false);
  };

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { type: 'user', text: trimmed }]);
    setInputValue('');
    setShowFaq(false);

    // Try to find matching FAQ
    const lower = trimmed.toLowerCase();
    const match = faqData.find(
      (faq) =>
        faq.question.toLowerCase().includes(lower) ||
        lower.includes(faq.question.toLowerCase().split(' ').slice(0, 3).join(' '))
    );

    // Also do keyword matching
    const keywordMatch = faqData.find((faq) => {
      const keywords = lower.split(' ').filter((w) => w.length > 3);
      return keywords.some(
        (kw) =>
          faq.question.toLowerCase().includes(kw) ||
          faq.answer.toLowerCase().includes(kw)
      );
    });

    setTimeout(() => {
      if (match) {
        setMessages((prev) => [...prev, { type: 'bot', text: match.answer }]);
      } else if (keywordMatch) {
        setMessages((prev) => [...prev, { type: 'bot', text: keywordMatch.answer }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            type: 'bot',
            text: "I'm not sure about that. You can reach our support team at support@mobiego.com or call +90 (216) 400-2222 for personalized help. Would you like to see our FAQ topics?",
          },
        ]);
        setShowFaq(true);
      }
    }, 600);
  };

  const handleShowFaq = () => {
    setShowFaq(true);
    setMessages((prev) => [
      ...prev,
      { type: 'bot', text: 'Here are some common questions I can help with:' },
    ]);
  };

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[360px] max-w-[400px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ height: 'min(500px, calc(100vh - 8rem))' }}>
          {/* Header */}
          <div className="bg-[#3B82F6] px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <FiMessageCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">MobieGO Support</p>
                <p className="text-blue-100 text-xs">We typically reply instantly</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white p-1">
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.type === 'user'
                      ? 'bg-[#3B82F6] text-white rounded-br-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* FAQ Suggestions */}
            {showFaq && (
              <div className="space-y-1.5 pt-1">
                {faqData.slice(0, 5).map((faq, index) => (
                  <button
                    key={index}
                    onClick={() => handleFaqClick(faq)}
                    className="w-full text-left px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-[#3B82F6] dark:text-blue-400 rounded-lg text-xs font-medium hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors flex items-center justify-between group"
                  >
                    <span>{faq.question}</span>
                    <FiChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </button>
                ))}
                {!showFaq || messages.length <= 1 ? null : (
                  <button
                    onClick={() => {
                      setShowFaq(true);
                      setMessages((prev) => [
                        ...prev,
                        { type: 'bot', text: 'Here are more questions:' },
                      ]);
                    }}
                    className="text-xs text-gray-400 hover:text-[#3B82F6] transition-colors"
                  >
                    Show more topics...
                  </button>
                )}
              </div>
            )}

            {!showFaq && messages.length > 2 && (
              <button
                onClick={handleShowFaq}
                className="text-xs text-[#3B82F6] hover:underline"
              >
                Show suggested questions
              </button>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-3 flex-shrink-0">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
              />
              <button
                onClick={handleSend}
                className="bg-[#3B82F6] hover:bg-[#2563EB] text-white p-2.5 rounded-full transition-colors flex-shrink-0"
              >
                <FiSend className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center ${
            isOpen ? 'p-3' : 'p-4 flex-col space-y-0.5'
          }`}
        >
          {isOpen ? (
            <FiX className="w-6 h-6" />
          ) : (
            <>
              <FiMessageCircle className="w-6 h-6" />
              <span className="text-xs font-medium">Need help?</span>
            </>
          )}
        </button>
      </div>
    </>
  );
};

export default HelpChat;
