import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, MapPin, Phone, DollarSign, UserCheck, ArrowRight } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  link?: {
    url: string;
    text: string;
  };
  timestamp: Date;
}

interface LoanData {
  name: string;
  eligibility: string;
  interestRate: string;
  amount: string;
  tenure: string;
  link: string;
}

interface CompanyData {
  name: string;
  address: string;
  phone: string;
  email: string;
  workingHours: string;
  website: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Knowledge Base
  const knowledgeBase: {
    company: CompanyData;
    loans: Record<string, LoanData>;
  } = {
    company: {
      name: "Growarth Capita Consultants LLP",
      address: "A-48, Sector 2, Noida, Uttar Pradesh, India",
      phone: "+91 92679 76023",
      email: "info@growarthcapita.com",
      workingHours: "Monday to Saturday: 9:00 AM - 6:00 PM",
      website: "https://www.growarthcapita.com"
    },
    loans: {
      personal: {
        name: "Personal Loan",
        eligibility: "Age 21-60 years, minimum monthly income ₹25,000, good credit score",
        interestRate: "10.5% - 18.5% p.a.",
        amount: "₹50,000 - ₹40,00,000",
        tenure: "1 - 7 years",
        link: "#services"
      },
      business: {
        name: "Business Loan",
        eligibility: "Business vintage 2+ years, annual turnover ₹10,00,000+, good credit history",
        interestRate: "12.0% - 20.0% p.a.",
        amount: "₹5,00,000 - ₹2,00,00,000",
        tenure: "1 - 10 years",
        link: "#services"
      },
      home: {
        name: "Home Loan",
        eligibility: "Age 21-65 years, minimum monthly income ₹30,000, stable employment",
        interestRate: "8.5% - 11.5% p.a.",
        amount: "₹10,00,000 - ₹5,00,00,000",
        tenure: "5 - 30 years",
        link: "#services"
      },
      education: {
        name: "Education Loan",
        eligibility: "Indian students, admission to recognized institution, co-applicant required",
        interestRate: "9.5% - 13.5% p.a.",
        amount: "₹1,00,000 - ₹1,50,00,000",
        tenure: "5 - 15 years",
        link: "#services"
      },
      vehicle: {
        name: "Vehicle Loan",
        eligibility: "Age 21-65 years, minimum income ₹20,000, valid driving license",
        interestRate: "9.0% - 16.0% p.a.",
        amount: "₹1,00,000 - ₹50,00,000",
        tenure: "1 - 7 years",
        link: "#services"
      },
      overdraft: {
        name: "Overdraft (OD) Facility",
        eligibility: "Existing bank relationship, good credit score, regular income",
        interestRate: "11.0% - 18.0% p.a.",
        amount: "₹50,000 - ₹50,00,000",
        tenure: "Revolving facility",
        link: "#services"
      },
      property: {
        name: "Loan Against Property",
        eligibility: "Property ownership, clear title, age 21-70 years",
        interestRate: "9.5% - 14.0% p.a.",
        amount: "₹10,00,000 - ₹5,00,00,000",
        tenure: "5 - 20 years",
        link: "#services"
      }
    }
  };

  useEffect(() => {
    // Show badge after 3 seconds
    const timer = setTimeout(() => {
      setShowBadge(true);
    }, 3000);

    // Add welcome message
    const welcomeMessage: Message = {
      id: '1',
      text: "👋 Hello! I'm your loan assistant at Growarth Capita. I can help you with:\n\n• Loan information and eligibility\n• Interest rates and tenure\n• Company details and contact info\n• Application process\n\nHow can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateResponse = (userMessage: string): { text: string; link?: { url: string; text: string } } => {
    const message = userMessage.toLowerCase();

    // Check for loan-related queries
    if (message.includes('loan') || message.includes('loan types') || message.includes('what loans')) {
      const loanTypes = Object.values(knowledgeBase.loans).map(loan => loan.name).join(', ');
      return {
        text: `We offer the following loan types:\n\n• ${loanTypes}\n\nEach loan has different eligibility criteria, interest rates, and benefits. Would you like to know more about any specific loan type?`,
        link: {
          url: '#services',
          text: 'View All Loans'
        }
      };
    }

    // Check for specific loan types
    for (const [loanType, loanData] of Object.entries(knowledgeBase.loans)) {
      if (message.includes(loanType)) {
        let responseText = `**${loanData.name}**\n\n`;
        
        if (message.includes('interest') || message.includes('rate')) {
          responseText += `Interest Rate: ${loanData.interestRate}\n\n`;
          // Add calculation example
          if (loanType === 'personal') {
            responseText += `💰 *Example Calculation:*\nFor ₹10,00,000 at 12% for 5 years:\n• Monthly EMI: ~₹22,244\n• Total Interest: ~₹3,34,640\n• Total Payment: ~₹13,34,640\n\n`;
          } else if (loanType === 'home') {
            responseText += `💰 *Example Calculation:*\nFor ₹50,00,000 at 9% for 20 years:\n• Monthly EMI: ~₹44,986\n• Total Interest: ~₹57,96,640\n• Total Payment: ~₹1,07,96,640\n\n`;
          }
        }
        
        if (message.includes('eligibility') || message.includes('eligible')) {
          responseText += `Eligibility: ${loanData.eligibility}\n\n`;
        }
        
        if (message.includes('amount')) {
          responseText += `Loan Amount: ${loanData.amount}\n\n`;
        }
        
        if (message.includes('tenure') || message.includes('duration')) {
          responseText += `Tenure: ${loanData.tenure}\n\n`;
        }
        
        if (message.includes('emi') || message.includes('calculate') || message.includes('calculation')) {
          responseText += `💰 *Quick EMI Calculation:*\nFor ${loanData.amount.split(' - ')[1]} at ${loanData.interestRate.split(' - ')[0]}:\n• Personal Loan (5 yrs): EMI starts from ~₹2,144/month\n• Home Loan (20 yrs): EMI starts from ~₹8,988/month\n• Business Loan (5 yrs): EMI starts from ~₹11,122/month\n\n`;
        }
        
        // If no specific info requested, provide general info
        if (!message.includes('interest') && !message.includes('eligibility') && 
            !message.includes('amount') && !message.includes('tenure') && !message.includes('emi')) {
          responseText += `Interest Rate: ${loanData.interestRate}\n`;
          responseText += `Loan Amount: ${loanData.amount}\n`;
          responseText += `Tenure: ${loanData.tenure}\n`;
          responseText += `Eligibility: ${loanData.eligibility}\n\n`;
          responseText += `💰 *Ask me "calculate ${loanData.name} EMI" for examples!`;
        }
        
        return {
          text: responseText,
          link: {
            url: '#services',
            text: `Apply for ${loanData.name}`
          }
        };
      }
    }

    // Check for EMI calculations
    if (message.includes('emi') || message.includes('calculate') || message.includes('calculation')) {
      return {
        text: `💰 **EMI Calculation Examples**\n\n**Personal Loan (₹10,00,000 @ 12% for 5 years):**\n• Monthly EMI: ~₹22,244\n• Total Interest: ~₹3,34,640\n\n**Home Loan (₹50,00,000 @ 9% for 20 years):**\n• Monthly EMI: ~₹44,986\n• Total Interest: ~₹57,96,640\n\n**Business Loan (₹25,00,000 @ 14% for 5 years):**\n• Monthly EMI: ~₹58,306\n• Total Interest: ~₹9,98,360\n\nWant to calculate for a specific amount? Ask me "calculate personal loan for ₹15,00,000"`,
        link: {
          url: '#contact',
          text: 'Get Exact Calculation'
        }
      };
    }

    // Check for company information
    if (message.includes('address') || message.includes('location') || message.includes('office')) {
      return {
        text: `Our office is located at:\n\n📍 ${knowledgeBase.company.address}\n\nWe're open ${knowledgeBase.company.workingHours}. Would you like directions?`,
        link: {
          url: 'https://maps.app.goo.gl/HdT8eiP87GsDm2r69',
          text: 'Get Directions'
        }
      };
    }

    if (message.includes('contact') || message.includes('phone') || message.includes('email') || message.includes('call')) {
      return {
        text: `You can reach us through:\n\n📞 Phone: ${knowledgeBase.company.phone}\n📧 Email: ${knowledgeBase.company.email}\n🌐 Website: ${knowledgeBase.company.website}\n\nWe're available ${knowledgeBase.company.workingHours}`,
        link: {
          url: '#contact',
          text: 'Contact Form'
        }
      };
    }

    if (message.includes('hours') || message.includes('timing') || message.includes('working')) {
      return {
        text: `Our working hours are:\n\n🕐 ${knowledgeBase.company.workingHours}\n\nFeel free to contact us during these hours for immediate assistance.`,
        link: {
          url: '#contact',
          text: 'Send Message'
        }
      };
    }

    // Check for interest rates
    if (message.includes('interest') || message.includes('rate')) {
      return {
        text: `Our current interest rates are:\n\n• Personal Loan: 10.5% - 18.5% p.a.\n• Business Loan: 12.0% - 20.0% p.a.\n• Home Loan: 8.5% - 11.5% p.a.\n• Education Loan: 9.5% - 13.5% p.a.\n• Vehicle Loan: 9.0% - 16.0% p.a.\n• Overdraft: 11.0% - 18.0% p.a.\n• Loan Against Property: 9.5% - 14.0% p.a.\n\n💰 Ask me "calculate EMI" for payment examples!`,
        link: {
          url: '#services',
          text: 'Compare All Rates'
        }
      };
    }

    // Check for eligibility
    if (message.includes('eligibility') || message.includes('eligible') || message.includes('qualify')) {
      return {
        text: `Eligibility criteria vary by loan type. Here are the general requirements:\n\n• Age: 21-65 years (varies by loan)\n• Good credit score (650+)\n• Stable income source\n• Valid identity and address proof\n• Bank account statements\n\n**Quick Check:**\n• Personal Loan: ₹25,000+ monthly income\n• Home Loan: ₹30,000+ monthly income\n• Business Loan: 2+ years in business\n\nWhich loan type are you interested in?`,
        link: {
          url: '#contact',
          text: 'Check Your Eligibility'
        }
      };
    }

    // Check for application process
    if (message.includes('apply') || message.includes('application') || message.includes('process')) {
      return {
        text: `**Loan Application Process**\n\n1. **Document Submission**: Submit required documents\n2. **Eligibility Check**: We verify your eligibility\n3. **Loan Approval**: Get approval from suitable lenders\n4. **Disbursement**: Loan amount disbursed to your account\n\n**Required Documents:**\n• Identity proof (Aadhaar, PAN)\n• Address proof\n• Income proof (salary slips, ITR)\n• Bank statements (6 months)\n• Property documents (if applicable)\n\nProcess takes 3-7 working days!`,
        link: {
          url: '#contact',
          text: 'Start Application'
        }
      };
    }

    // Default response
    return {
      text: `I'm here to help you with loan information and company details. You can ask me about:\n\n• Available loan types\n• Interest rates and EMI calculations\n• Company information\n• Application process\n• Contact details\n\nTry asking:\n• "What loans do you offer?"\n• "Calculate personal loan EMI"\n• "What is your office address?"`,
      link: {
        url: '#services',
        text: 'View Our Services'
      }
    };
  };

  const sendMessage = () => {
    if (!inputText.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const response = generateResponse(inputText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'bot',
        link: response.link,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickAction = (query: string) => {
    setInputText(query);
    setTimeout(() => sendMessage(), 100);
  };

  const formatMessage = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('• ')) {
        return <li key={index} className="ml-4">{line.substring(2)}</li>;
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return <strong key={index} className="text-blue-600">{line.slice(2, -2)}</strong>;
      }
      return line ? <p key={index} className="mb-2">{line}</p> : <br key={index} />;
    });
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative bg-gradient-to-r from-green-400 to-blue-600 text-white p-3 sm:p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
          {showBadge && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center animate-pulse">
              1
            </span>
          )}
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl w-[calc(100vw-2rem)] sm:w-96 h-[70vh] sm:h-[600px] max-w-md flex flex-col animate-in slide-in-from-bottom-5 duration-300 fixed bottom-20 right-4 left-4 sm:left-auto sm:bottom-24 sm:right-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-400 to-blue-600 text-white p-3 sm:p-4 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">Loan Assistant</h3>
                  <p className="text-xs opacity-90 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full animate-pulse"></span>
                    <span className="hidden sm:inline">Online - Ready to help</span>
                    <span className="sm:hidden">Online</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors p-1"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 sm:gap-3 mb-3 sm:mb-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.sender === 'bot' && (
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-green-400 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] sm:max-w-[70%] p-2 sm:p-3 rounded-2xl text-xs sm:text-sm ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-green-400 to-blue-600 text-white rounded-br-sm'
                      : 'bg-white text-gray-800 rounded-bl-sm shadow-sm'
                  }`}
                >
                  <div>
                    {formatMessage(message.text)}
                  </div>
                  {message.link && (
                    <button
                      onClick={() => {
                        // Close chat and navigate to section
                        setIsOpen(false);
                        if (message.link?.url.startsWith('#')) {
                          const targetId = message.link.url.replace('#', '');
                          const element = document.getElementById(targetId);
                          if (element) {
                            const headerHeight = 80;
                            const elementPosition = element.getBoundingClientRect().top;
                            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                            window.scrollTo({
                              top: offsetPosition,
                              behavior: 'smooth'
                            });
                          }
                        } else if (message.link?.url?.startsWith('http')) {
                          window.open(message.link.url, '_blank');
                        }
                      }}
                      className={`inline-flex items-center gap-1 mt-2 text-xs font-medium ${
                        message.sender === 'user'
                          ? 'text-white/90 hover:text-white'
                          : 'text-blue-600 hover:text-blue-700'
                      } transition-colors`}
                    >
                      {message.link.text}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
                {message.sender === 'user' && (
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" />
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-2 sm:gap-3 mb-3 sm:mb-4 justify-start">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-green-400 to-blue-600 rounded-full flex items-center justify-center">
                  <Bot className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                </div>
                <div className="bg-white p-2 sm:p-3 rounded-2xl rounded-bl-sm shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="p-2 sm:p-3 bg-white border-t border-gray-200">
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mb-2 sm:mb-3">
              <button
                onClick={() => handleQuickAction('What loans do you offer?')}
                className="flex flex-col items-center justify-center gap-1 p-2 sm:p-2 bg-gray-50 hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 rounded-lg transition-colors text-xs text-gray-600 hover:text-blue-600 min-h-[60px] sm:min-h-[70px]"
              >
                <DollarSign className="w-4 h-4 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="text-center font-medium">Loans</span>
              </button>
              <button
                onClick={() => handleQuickAction('What is your office address?')}
                className="flex flex-col items-center justify-center gap-1 p-2 sm:p-2 bg-gray-50 hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 rounded-lg transition-colors text-xs text-gray-600 hover:text-blue-600 min-h-[60px] sm:min-h-[70px]"
              >
                <MapPin className="w-4 h-4 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="text-center font-medium">Office</span>
              </button>
              <button
                onClick={() => handleQuickAction('How can I contact you?')}
                className="flex flex-col items-center justify-center gap-1 p-2 sm:p-2 bg-gray-50 hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 rounded-lg transition-colors text-xs text-gray-600 hover:text-blue-600 min-h-[60px] sm:min-h-[70px]"
              >
                <Phone className="w-4 h-4 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="text-center font-medium">Contact</span>
              </button>
              <button
                onClick={() => handleQuickAction('personal loan eligibility')}
                className="flex flex-col items-center justify-center gap-1 p-2 sm:p-2 bg-gray-50 hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 rounded-lg transition-colors text-xs text-gray-600 hover:text-blue-600 min-h-[60px] sm:min-h-[70px]"
              >
                <UserCheck className="w-4 h-4 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="text-center font-medium">Eligibility</span>
              </button>
            </div>

            {/* Input */}
            <div className="flex gap-1.5 sm:gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type your message..."
                maxLength={500}
                className="flex-1 px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
              />
              <button
                onClick={sendMessage}
                disabled={!inputText.trim() || isTyping}
                className="bg-gradient-to-r from-green-400 to-blue-600 text-white p-1.5 sm:p-2 rounded-full hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span className="text-xs text-gray-500">{inputText.length} / 500</span>
              <span className="text-xs text-gray-500 hidden sm:inline">Powered by AI</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
