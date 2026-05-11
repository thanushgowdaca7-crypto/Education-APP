import { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';
import './AskMitra.css';

interface Message {
  text: string;
  isBot: boolean;
}

export default function AskMitra() {
  const [messages, setMessages] = useState<Message[]>([
    { text: "Namaste! I am Mitra, your AI career guide. How can I help you today? You can ask me in English, Kannada, Hindi, or Tamil.", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { text: input, isBot: false }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const apiKey = import.meta.env.VITE_NVIDIA_API_KEY;
    
    if (!apiKey || apiKey === 'your_api_key_here') {
      setMessages(prev => [...prev, {
        text: "Please add your NVIDIA API Key in the `.env` file (VITE_NVIDIA_API_KEY=your_api_key) to talk to me!",
        isBot: true
      }]);
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/nvidia-api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "meta/llama-3.1-70b-instruct",
          messages: [
            {
              role: "system",
              content: "You are Mitra, an empathetic AI career guide for Indian students (especially from rural areas like Karnataka). Keep your answers helpful, encouraging, and concise. You can speak English, Kannada, Hindi, or Tamil based on the user's input."
            },
            {
              role: "user",
              content: input
            }
          ],
          temperature: 0.2,
          top_p: 0.7,
          max_tokens: 1024,
          stream: true
        })
      });

      if (!response.body) throw new Error("No response body");

      setIsLoading(false); // Hide thinking indicator
      setMessages(prev => [...prev, { text: "", isBot: true }]); // Add empty bot message

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let done = false;
      let buffer = "";

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || ""; // Keep incomplete line in buffer

          for (const line of lines) {
            const trimmedLine = line.trim();
            if (trimmedLine.startsWith('data: ') && !trimmedLine.includes('[DONE]')) {
              try {
                const data = JSON.parse(trimmedLine.substring(6));
                const content = data.choices[0]?.delta?.content || "";
                if (content) {
                  setMessages(prev => {
                    const newMsgs = [...prev];
                    const lastMsg = newMsgs[newMsgs.length - 1];
                    lastMsg.text += content;
                    return newMsgs;
                  });
                }
              } catch (e) {
                // Ignore incomplete JSON chunks
              }
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        text: "I'm having trouble connecting right now. Please check your internet connection or API key and try again.",
        isBot: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container ask-mitra-container animate-fade-in">
      <div className="chat-window glass-panel">
        <div className="chat-header">
          <Bot className="text-cyan" size={24} />
          <h2>Ask Mitra</h2>
        </div>
        
        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-bubble ${msg.isBot ? 'bot' : 'user'}`}>
              <div className="bubble-icon">
                {msg.isBot ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className="bubble-text">{msg.text}</div>
            </div>
          ))}
          {isLoading && (
            <div className="chat-bubble bot">
              <div className="bubble-icon"><Bot size={16} /></div>
              <div className="bubble-text">Thinking...</div>
            </div>
          )}
        </div>

        <div className="chat-input-area">
          <input 
            type="text" 
            placeholder="Type your question here..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="btn btn-primary send-btn" onClick={handleSend} disabled={isLoading}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
