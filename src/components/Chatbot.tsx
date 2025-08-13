import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import '../styles/Chatbot.css';
import { initialMessages } from '../data/chatMessages';
import axios from 'axios';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const autoResponses: { [key: string]: string } = {
    'hello': 'Hi there! How can I help you today?',
    'hi': 'Hello! What can I do for you?',
    'help': 'I can tell you about my experience, skills, or current projects. What would you like to know?',
    'experience': 'I have 5+ years of experience in software development, working with various technologies and frameworks.',
    'skills': 'My core skills include React, TypeScript, Node.js, and SQL. I\'m also familiar with cloud platforms like AWS.',
    'contact': 'You can reach me at shivkasht2001@gmail.com or connect with me on LinkedIn.',
    'project': 'I\'m currently working on several projects including a personal portfolio website and a task management application.',
    'thanks': 'You\'re welcome! Feel free to ask if you have any other questions.',
    'thank you': 'You\'re welcome! Is there anything else you\'d like to know?',
    'bye': 'Goodbye! Have a great day!',
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSend = () => {
    if (inputValue.trim() === '') return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      (async () => {
        let responseText = '';
        // const lowercaseInput = inputValue.toLowerCase();
        // let matched = false;
    
        // for (const [keyword, response] of Object.entries(autoResponses)) {
        //   if (lowercaseInput.includes(keyword)) {
        //     responseText = response;
        //     matched = true;
        //     break;
        //   }
        // }
        try {
          const backendResponse = await axios.post('http://localhost:3000/getResponse', {
            prompt: inputValue
          });
          responseText = backendResponse.data.answer;
          console.log(responseText);
        } catch (error) {
          responseText = "Sorry, something went wrong contacting the server.";
        }
    
    
        const botMessage: Message = {
          id: Date.now() + 1,
          text: responseText,
          sender: 'bot',
          timestamp: new Date(),
        };
    
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
      })();
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button 
        className="chat-toggle-button"
        onClick={toggleChat}
        aria-label="Toggle chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {isOpen && (
        <div className="chatbot-container">
          <div className="chat-header">
            <div className="chat-status">
              <span className="status-indicator online"></span>
              <span>Online</span>
            </div>
            <button 
              className="close-button"
              onClick={toggleChat}
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>
          
          <div className="chat-messages">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
              >
                <div className="message-content">
                  <p>{message.text}</p>
                  <span className="message-time">{formatTime(message.timestamp)}</span>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="message bot-message">
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          <div className="chat-input">
            <input
              type="text"
              placeholder="Type a message..."
              value={inputValue}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
            />
            <button 
              className="send-button"
              onClick={handleSend}
              disabled={inputValue.trim() === ''}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;