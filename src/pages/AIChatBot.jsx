// import React, { useState, useRef, useEffect } from 'react';
// // 1. Import the Google Gen AI SDK
// import { GoogleGenAI } from '@google/genai'; 

// // --- Configuration ---
// // Initialize the Google Gen AI client (using environment variable for the key)
// // NOTE: For production, this should be done securely on a backend server.
// // Using import.meta.env.* is common in Vite/Next/etc., but adjust for your bundler.
// const ai = new GoogleGenAI(import.meta.env.VITE_GEMINI_API_KEY);
// const MODEL_NAME = "gemini-2.5-flash"; 

// const BOT_NAME = "Ainetic AI Assistant";
// const INITIAL_MESSAGE = {
//   id: 1,
//   text: `Hello! I'm the ${BOT_NAME}. I can answer common questions about Ainetic Labs, our services, and our technology stack using generative AI. Ask me anything!`,
//   sender: 'bot',
//   timestamp: new Date(),
// };
// // ---------------------

// const AiChatBot = () => {
//   const [messages, setMessages] = useState([INITIAL_MESSAGE]);
//   const [input, setInput] = useState('');
//   const [isTyping, setIsTyping] = useState(false); // State to show 'bot is typing...'
//   const messagesEndRef = useRef(null);

//   // Scrolls to the bottom of the message list whenever messages update
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, isTyping]);


//   // 🚀 CORE CHANGE: Function to call the Gemini API
//   const getGeminiResponse = async (userMessage) => {
//     // 2. Add an instruction for the model to give contextually relevant answers
//     const prompt = `
//       You are the ${BOT_NAME} for Ainetic Labs, a software development agency. 
//       Answer the user's question concisely. When relevant, incorporate these facts about the company:
//       - Services: Full-Stack Development (React/Node), Mobile Apps (Flutter/React Native), AI/ML Solutions, Cloud/DevOps, UI/UX Design.
//       - Contact: The team can be reached at aineticlabs@gmail.com.
//       - General: The company focuses on building innovative, scalable software solutions.
      
//       User Question: "${userMessage}"
//     `;
    
//     try {
//       // The generateContent method is used for simple, single-turn prompts
//       const response = await ai.models.generateContent({
//         model: MODEL_NAME,
//         contents: prompt,
//       });

//       return response.text;
//     } catch (error) {
//       console.error("Gemini API Error:", error);
//       // This is the fallback message if the API key is invalid or there's a network issue
//       return "Sorry, I ran into an error connecting to the AI. Please try again or contact the human team!";
//     }
//   };


//   // 🔄 Update the response handler to use the API
//   const handleBotResponse = async (userMessage) => {
//     setIsTyping(true);
    
//     const responseText = await getGeminiResponse(userMessage);

//     const newBotMessage = {
//       id: Date.now() + 1,
//       text: responseText,
//       sender: 'bot',
//       timestamp: new Date(),
//     };

//     setIsTyping(false);
//     setMessages((prev) => [...prev, newBotMessage]);
//   };


//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (input.trim() === '' || isTyping) return;

//     const newUserMessage = {
//       id: Date.now(),
//       text: input.trim(),
//       sender: 'user',
//       timestamp: new Date(),
//     };

//     setMessages((prev) => [...prev, newUserMessage]);
//     handleBotResponse(input.trim());
//     setInput('');
//   };

//   // Helper component for a single message bubble
//   const MessageBubble = ({ message }) => {
//     const isUser = message.sender === 'user';
//     const bubbleClass = isUser
//       ? 'bg-blue-600 text-white rounded-br-none ml-auto'
//       : 'bg-gray-700 text-gray-100 rounded-tl-none mr-auto';
//     const alignmentClass = isUser ? 'justify-end' : 'justify-start';

//     const formattedTime = message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

//     return (
//       <div className={`flex w-full ${alignmentClass} mb-4`}>
//         <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-xl shadow-lg ${bubbleClass}`}>
//           <p className="text-sm">{message.text}</p>
//           <span className={`block text-xs mt-1 ${isUser ? 'text-blue-200' : 'text-gray-400'} text-right`}>
//             {formattedTime}
//           </span>
//         </div>
//       </div>
//     );
//   };
  
//   // New: Typing Indicator Component
//   const TypingIndicator = () => (
//     <div className="flex w-full justify-start mb-4">
//       <div className="bg-gray-700 text-gray-100 p-3 rounded-xl rounded-tl-none shadow-lg">
//         <div className="flex space-x-1">
//           <span className="animate-pulse w-2 h-2 bg-gray-400 rounded-full"></span>
//           <span className="animate-pulse w-2 h-2 bg-gray-400 rounded-full animation-delay-200"></span>
//           <span className="animate-pulse w-2 h-2 bg-gray-400 rounded-full animation-delay-400"></span>
//         </div>
//       </div>
//     </div>
//   );


//   return (
//     <section id="ai-chatbot" className="py-20 bg-gray-900 dark:bg-gray-950 min-h-screen">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         <div className="text-center mb-10">
//           <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
//             AI <span className="text-blue-600 dark:text-blue-400">Consultant</span>
//           </h2>
//           <p className="text-lg text-gray-400">
//             Chat with our intelligent assistant to learn more about Ainetic Labs.
//           </p>
//         </div>

//         {/* Chat Window Container */}
//         <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden flex flex-col h-[70vh] max-h-[800px]">
          
//           <div className="p-4 bg-gray-700 flex items-center border-b border-gray-600">
//             <div className="w-3 h-3 rounded-full bg-green-500 mr-3"></div>
//             <h3 className="text-lg font-semibold text-white">{BOT_NAME}</h3>
//           </div>

//           {/* Messages Area */}
//           <div className="flex-1 overflow-y-auto p-4 space-y-4">
//             {messages.map((message) => (
//               <MessageBubble key={message.id} message={message} />
//             ))}
//             {isTyping && <TypingIndicator />} {/* Display typing indicator */}
//             <div ref={messagesEndRef} />
//           </div>

//           {/* Input Area */}
//           <form onSubmit={handleSubmit} className="p-4 bg-gray-700 border-t border-gray-600 flex">
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder={isTyping ? "Assistant is typing..." : "Ask me a question about our services..."}
//               className="flex-1 p-3 mr-3 bg-gray-600 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none placeholder-gray-400"
//               disabled={isTyping}
//             />
//             <button
//               type="submit"
//               className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 disabled:bg-gray-500"
//               aria-label="Send message"
//               disabled={isTyping || input.trim() === ''}
//             >
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AiChatBot;