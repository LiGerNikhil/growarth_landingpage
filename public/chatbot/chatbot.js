// ===== Chatbot Knowledge Base =====
const knowledgeBase = {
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
            link: "/loans/personal-loan.html"
        },
        business: {
            name: "Business Loan",
            eligibility: "Business vintage 2+ years, annual turnover ₹10,00,000+, good credit history",
            interestRate: "12.0% - 20.0% p.a.",
            amount: "₹5,00,000 - ₹2,00,00,000",
            tenure: "1 - 10 years",
            link: "/loans/business-loan.html"
        },
        home: {
            name: "Home Loan",
            eligibility: "Age 21-65 years, minimum monthly income ₹30,000, stable employment",
            interestRate: "8.5% - 11.5% p.a.",
            amount: "₹10,00,000 - ₹5,00,00,000",
            tenure: "5 - 30 years",
            link: "/loans/home-loan.html"
        },
        education: {
            name: "Education Loan",
            eligibility: "Indian students, admission to recognized institution, co-applicant required",
            interestRate: "9.5% - 13.5% p.a.",
            amount: "₹1,00,000 - ₹1,50,00,000",
            tenure: "5 - 15 years",
            link: "/loans/education-loan.html"
        },
        vehicle: {
            name: "Vehicle Loan",
            eligibility: "Age 21-65 years, minimum income ₹20,000, valid driving license",
            interestRate: "9.0% - 16.0% p.a.",
            amount: "₹1,00,000 - ₹50,00,000",
            tenure: "1 - 7 years",
            link: "/loans/vehicle-loan.html"
        },
        overdraft: {
            name: "Overdraft (OD) Facility",
            eligibility: "Existing bank relationship, good credit score, regular income",
            interestRate: "11.0% - 18.0% p.a.",
            amount: "₹50,000 - ₹50,00,000",
            tenure: "Revolving facility",
            link: "/loans/overdraft.html"
        },
        property: {
            name: "Loan Against Property",
            eligibility: "Property ownership, clear title, age 21-70 years",
            interestRate: "9.5% - 14.0% p.a.",
            amount: "₹10,00,000 - ₹5,00,00,000",
            tenure: "5 - 20 years",
            link: "/loans/loan-against-property.html"
        }
    }
};

// ===== Chatbot State Management =====
class Chatbot {
    constructor() {
        this.isOpen = false;
        this.messageHistory = [];
        this.isTyping = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCharCount();
    }

    setupEventListeners() {
        // Chat toggle
        const chatToggle = document.getElementById('chat-toggle');
        const closeChat = document.getElementById('close-chat');
        const chatWindow = document.getElementById('chat-window');

        chatToggle.addEventListener('click', () => this.toggleChat());
        closeChat.addEventListener('click', () => this.closeChat());

        // Send message
        const sendBtn = document.getElementById('send-btn');
        const chatInput = document.getElementById('chat-input');

        sendBtn.addEventListener('click', () => this.sendMessage());
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Character count
        chatInput.addEventListener('input', () => this.updateCharCount());

        // Quick actions
        const quickActionBtns = document.querySelectorAll('.quick-action-btn');
        quickActionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const query = btn.getAttribute('data-query');
                chatInput.value = query;
                this.sendMessage();
            });
        });

        // Close chat when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isOpen && 
                !chatWindow.contains(e.target) && 
                !chatToggle.contains(e.target)) {
                // Optional: Uncomment to close on outside click
                // this.closeChat();
            }
        });
    }

    toggleChat() {
        const chatWindow = document.getElementById('chat-window');
        const chatToggle = document.getElementById('chat-toggle');
        
        this.isOpen = !this.isOpen;
        
        if (this.isOpen) {
            chatWindow.classList.add('active');
            chatToggle.style.display = 'none';
            document.getElementById('chat-input').focus();
        } else {
            chatWindow.classList.remove('active');
            chatToggle.style.display = 'flex';
        }
    }

    closeChat() {
        const chatWindow = document.getElementById('chat-window');
        const chatToggle = document.getElementById('chat-toggle');
        
        this.isOpen = false;
        chatWindow.classList.remove('active');
        chatToggle.style.display = 'flex';
    }

    sendMessage() {
        const chatInput = document.getElementById('chat-input');
        const message = chatInput.value.trim();
        
        if (!message || this.isTyping) return;
        
        // Add user message
        this.addMessage(message, 'user');
        chatInput.value = '';
        this.updateCharCount();
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Process and respond
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response.text, 'bot', response.link);
        }, 1000 + Math.random() * 1000);
    }

    addMessage(text, sender, link = null) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        // Convert text to HTML with proper formatting
        const formattedText = this.formatMessage(text);
        content.innerHTML = formattedText;
        
        // Add link if provided
        if (link) {
            const linkElement = document.createElement('a');
            linkElement.href = link.url;
            linkElement.className = 'message-link';
            linkElement.target = '_blank';
            linkElement.innerHTML = `<i class="fas fa-arrow-right"></i> ${link.text}`;
            content.appendChild(linkElement);
        }
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        messagesContainer.appendChild(messageDiv);
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Add to history
        this.messageHistory.push({ text, sender, timestamp: new Date() });
    }

    formatMessage(text) {
        // Convert newlines to <br>
        let formatted = text.replace(/\n/g, '<br>');
        
        // Convert bullet points
        formatted = formatted.replace(/^• (.+)$/gm, '<li>$1</li>');
        formatted = formatted.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
        
        // Convert numbered lists
        formatted = formatted.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
        
        // Bold text between ** **
        formatted = formatted.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        
        return formatted;
    }

    showTypingIndicator() {
        this.isTyping = true;
        const messagesContainer = document.getElementById('chat-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-message';
        typingDiv.id = 'typing-indicator';
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = '<i class="fas fa-robot"></i>';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        
        typingDiv.appendChild(avatar);
        typingDiv.appendChild(content);
        messagesContainer.appendChild(typingDiv);
        
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTypingIndicator() {
        this.isTyping = false;
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Check for loan-related queries
        if (message.includes('loan') || message.includes('loan types') || message.includes('what loans')) {
            return this.getLoanTypesResponse();
        }
        
        // Check for specific loan types
        for (const [loanType, loanData] of Object.entries(knowledgeBase.loans)) {
            if (message.includes(loanType)) {
                return this.getSpecificLoanResponse(loanType, loanData, message);
            }
        }
        
        // Check for company information
        if (message.includes('address') || message.includes('location') || message.includes('office')) {
            return this.getCompanyInfoResponse('address');
        }
        
        if (message.includes('contact') || message.includes('phone') || message.includes('email') || message.includes('call')) {
            return this.getCompanyInfoResponse('contact');
        }
        
        if (message.includes('hours') || message.includes('timing') || message.includes('working')) {
            return this.getCompanyInfoResponse('hours');
        }
        
        if (message.includes('about') || message.includes('company')) {
            return this.getCompanyInfoResponse('about');
        }
        
        // Check for interest rates
        if (message.includes('interest') || message.includes('rate')) {
            return this.getInterestRateResponse(message);
        }
        
        // Check for eligibility
        if (message.includes('eligibility') || message.includes('eligible') || message.includes('qualify')) {
            return this.getEligibilityResponse(message);
        }
        
        // Check for application process
        if (message.includes('apply') || message.includes('application') || message.includes('process')) {
            return this.getApplicationResponse();
        }
        
        // Default response
        return this.getDefaultResponse();
    }

    getLoanTypesResponse() {
        const loanTypes = Object.values(knowledgeBase.loans).map(loan => loan.name).join(', ');
        return {
            text: `We offer the following loan types:\n\n• ${loanTypes}\n\nEach loan has different eligibility criteria, interest rates, and benefits. Would you like to know more about any specific loan type?`,
            link: {
                url: '/loans/all-loans.html',
                text: 'View All Loans'
            }
        };
    }

    getSpecificLoanResponse(loanType, loanData, message) {
        let responseText = `**${loanData.name}**\n\n`;
        
        if (message.includes('interest') || message.includes('rate')) {
            responseText += `Interest Rate: ${loanData.interestRate}\n\n`;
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
        
        // If no specific info requested, provide general info
        if (!message.includes('interest') && !message.includes('eligibility') && 
            !message.includes('amount') && !message.includes('tenure')) {
            responseText += `Interest Rate: ${loanData.interestRate}\n`;
            responseText += `Loan Amount: ${loanData.amount}\n`;
            responseText += `Tenure: ${loanData.tenure}\n`;
            responseText += `Eligibility: ${loanData.eligibility}`;
        }
        
        return {
            text: responseText,
            link: {
                url: loanData.link,
                text: `View ${loanData.name} Details`
            }
        };
    }

    getCompanyInfoResponse(type) {
        const company = knowledgeBase.company;
        
        switch(type) {
            case 'address':
                return {
                    text: `Our office is located at:\n\n📍 ${company.address}\n\nWe're open ${company.workingHours}. Would you like directions?`,
                    link: {
                        url: 'https://maps.google.com/?q=' + encodeURIComponent(company.address),
                        text: 'Get Directions'
                    }
                };
                
            case 'contact':
                return {
                    text: `You can reach us through:\n\n📞 Phone: ${company.phone}\n📧 Email: ${company.email}\n🌐 Website: ${company.website}\n\nWe're available ${company.workingHours}`,
                    link: {
                        url: `tel:${company.phone}`,
                        text: 'Call Now'
                    }
                };
                
            case 'hours':
                return {
                    text: `Our working hours are:\n\n🕐 ${company.workingHours}\n\nFeel free to contact us during these hours for immediate assistance.`,
                    link: {
                        url: `mailto:${company.email}`,
                        text: 'Send Email'
                    }
                };
                
            case 'about':
                return {
                    text: `**${company.name}**\n\nWe are a leading financial consultancy firm specializing in loan services and financial solutions. Our mission is to help individuals and businesses achieve their financial goals with the best loan products available in the market.\n\nWith years of experience and partnerships with multiple banks and NBFCs, we provide personalized loan solutions tailored to your needs.`,
                    link: {
                        url: '/about-us.html',
                        text: 'Learn More About Us'
                    }
                };
                
            default:
                return this.getDefaultResponse();
        }
    }

    getInterestRateResponse(message) {
        // Check if asking about specific loan
        for (const [loanType, loanData] of Object.entries(knowledgeBase.loans)) {
            if (message.includes(loanType)) {
                return {
                    text: `**${loanData.name} Interest Rate**\n\n${loanData.interestRate}\n\nInterest rates vary based on your credit profile, loan amount, and tenure. Contact us for a personalized quote.`,
                    link: {
                        url: loanData.link,
                        text: `Check ${loanData.name} Rates`
                    }
                };
            }
        }
        
        return {
            text: `Our current interest rates are:\n\n• Personal Loan: 10.5% - 18.5% p.a.\n• Business Loan: 12.0% - 20.0% p.a.\n• Home Loan: 8.5% - 11.5% p.a.\n• Education Loan: 9.5% - 13.5% p.a.\n• Vehicle Loan: 9.0% - 16.0% p.a.\n• Overdraft: 11.0% - 18.0% p.a.\n• Loan Against Property: 9.5% - 14.0% p.a.\n\nRates vary based on your profile. Which loan are you interested in?`,
            link: {
                url: '/loans/interest-rates.html',
                text: 'View All Rates'
            }
        };
    }

    getEligibilityResponse(message) {
        // Check if asking about specific loan
        for (const [loanType, loanData] of Object.entries(knowledgeBase.loans)) {
            if (message.includes(loanType)) {
                return {
                    text: `**${loanData.name} Eligibility Criteria**\n\n${loanData.eligibility}\n\nMeeting these criteria increases your chances of approval. Contact us for a detailed eligibility check.`,
                    link: {
                        url: loanData.link,
                        text: 'Check Eligibility'
                    }
                };
            }
        }
        
        return {
            text: `Eligibility criteria vary by loan type. Here are the general requirements:\n\n• Age: 21-65 years (varies by loan)\n• Good credit score (650+)\n• Stable income source\n• Valid identity and address proof\n• Bank account statements\n\nWhich loan type are you interested in? I can provide specific eligibility details.`,
            link: {
                url: '/loans/eligibility-check.html',
                text: 'Check Your Eligibility'
            }
        };
    }

    getApplicationResponse() {
        return {
            text: `**Loan Application Process**\n\n1. **Document Submission**: Submit required documents\n2. **Eligibility Check**: We verify your eligibility\n3. **Loan Approval**: Get approval from suitable lenders\n4. **Disbursement**: Loan amount disbursed to your account\n\nOur team assists you throughout the process. Required documents typically include:\n• Identity proof (Aadhaar, PAN)\n• Address proof\n• Income proof\n• Bank statements\n• Property documents (if applicable)`,
            link: {
                url: '/apply-now.html',
                text: 'Start Application'
            }
        };
    }

    getDefaultResponse() {
        return {
            text: `I'm here to help you with loan information and company details. You can ask me about:\n\n• Available loan types\n• Interest rates and eligibility\n• Company information\n• Application process\n• Contact details\n\nTry asking "What loans do you offer?" or "What is your office address?"`,
            link: {
                url: '/help.html',
                text: 'View Help Topics'
            }
        };
    }

    updateCharCount() {
        const chatInput = document.getElementById('chat-input');
        const charCount = document.querySelector('.char-count');
        const currentLength = chatInput.value.length;
        charCount.textContent = `${currentLength} / 500`;
        
        if (currentLength > 450) {
            charCount.style.color = '#ef4444';
        } else {
            charCount.style.color = '#94a3b8';
        }
    }
}

// ===== Initialize Chatbot =====
document.addEventListener('DOMContentLoaded', () => {
    window.chatbot = new Chatbot();
    
    // Optional: Auto-open chat after delay
    setTimeout(() => {
        const badge = document.querySelector('.chat-badge');
        if (badge) {
            badge.style.display = 'block';
        }
    }, 3000);
});

// ===== Utility Functions =====
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[+]?[\d\s\-()]{10,}$/;
    return re.test(phone);
}

// ===== Export for external use =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Chatbot, knowledgeBase };
}
