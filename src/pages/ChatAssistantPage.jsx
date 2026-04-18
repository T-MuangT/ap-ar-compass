import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { assistantService } from '../api/services';

export default function ChatAssistantPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello, I can help explain invoice status and AP/AR actions.' },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const currentInput = input;
    setMessages((prev) => [...prev, { role: 'user', content: currentInput }]);
    setInput('');
    setLoading(true);

    try {
      // The payload key 'user_msg' matches ChatRequest in main.py
      const response = await assistantService.chat({ 
        user_msg: currentInput,
        user_id: "default_user" // Explicitly adding this to match the backend expectation
      });

      // Check if the backend returned an error object instead of the message
      if (response.data.error) {
        setMessages((prev) => [...prev, { role: 'assistant', content: `Agent Error: ${response.data.error}` }]);
      } else {
        const content = response?.data?.ai_message || "No response content received.";
        setMessages((prev) => [...prev, { role: 'assistant', content }]);
      }
    } catch (err) {
      // Log the actual error to the console so you can see it in DevTools
      console.error("Chat API Error:", err);
    
      const errorMessage = err.response?.data?.detail || "Network error: Is the Python backend running on port 8000?";
      setMessages((prev) => [...prev, { role: 'assistant', content: errorMessage }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader title="AI Chat Assistant" subtitle="Simple UI to connect React with Claude/DeepSeek workflow." />
      <div className="chat-shell card">
        <div className="chat-messages">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`chat-bubble ${message.role}`}>
              <strong>{message.role === 'user' ? 'You' : 'Assistant'}</strong>
              <p>{message.content}</p>
            </div>
          ))}
        </div>
        <div className="chat-input-row">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Claude about an invoice, payment, or audit result..."
            rows={3}
          />
          <button onClick={handleSend} disabled={loading}>{loading ? 'Sending...' : 'Send'}</button>
        </div>
      </div>
    </>
  );
}
