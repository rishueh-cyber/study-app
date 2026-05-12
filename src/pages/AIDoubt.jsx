import { useState, useRef } from 'react';
import { Send, Bot, User, Image, Mic, Loader, Sparkles } from 'lucide-react';
import './Pages.css';

export default function AIDoubt() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', text: "Hi! I'm your AI Doubt Solver. Ask me any question about Quant, Reasoning, English, or General Awareness. I can solve problems step-by-step, explain concepts, and help you understand shortcuts! 🧠" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);

  const quickPrompts = [
    'Explain Compound Interest formula',
    'Solve: If A can do work in 12 days...',
    'Tricks for Seating Arrangement',
    'Grammar rules for Subject-Verb Agreement',
  ];

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { id: Date.now(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Simulated AI response
    setTimeout(() => {
      const aiResponse = generateResponse(input);
      setMessages(prev => [...prev, { id: Date.now(), role: 'ai', text: aiResponse }]);
      setLoading(false);
    }, 1500);
  };

  const generateResponse = (query) => {
    const q = query.toLowerCase();
    if (q.includes('compound interest') || q.includes('ci')) {
      return `📐 **Compound Interest Formula:**\n\n**A = P(1 + R/100)ⁿ**\n\nWhere:\n- A = Amount\n- P = Principal\n- R = Rate of interest\n- n = Time in years\n\n**CI = A - P**\n\n💡 **Shortcut:** For 2 years CI:\nCI = P × [(1 + R/100)² - 1]\n\n⚡ **Quick Trick:** If rate = 10%, then:\n- 1 year: 1.1×\n- 2 years: 1.21×\n- 3 years: 1.331×`;
    }
    if (q.includes('seating') || q.includes('arrangement')) {
      return `🧩 **Seating Arrangement Tips:**\n\n1. **Linear vs Circular:** Identify the type first\n2. **Start with definite info:** Fix positions that are explicitly stated\n3. **Use symbols:** → for faces, X for gaps\n4. **Eliminate:** Cross out impossible positions\n\n💡 **Key Rules:**\n- "Immediate left" = directly next to\n- "Second to the right" = skip one seat\n- In circular, left = clockwise, right = anti-clockwise\n\n⚡ Practice 10 questions daily for 2 weeks to master this topic!`;
    }
    if (q.includes('work') || q.includes('days')) {
      return `📐 **Time & Work Solution:**\n\nLet's solve step by step:\n\n1. A's rate = 1/12 work per day\n2. B's rate = 1/15 work per day\n3. Combined rate = 1/12 + 1/15 = 9/60 = 3/20\n4. Together they finish in 20/3 = **6⅔ days**\n\n💡 **LCM Method (Faster):**\n- LCM of 12 and 15 = 60 units\n- A's efficiency = 5 units/day\n- B's efficiency = 4 units/day\n- Together = 9 units/day\n- Time = 60/9 = **6⅔ days**`;
    }
    return `Great question! Let me break this down:\n\n**Concept:** ${query}\n\n📝 **Key Points:**\n1. This is a fundamental concept in competitive exams\n2. Practice is key — aim for 20 questions daily\n3. Focus on understanding the logic, not memorizing\n\n💡 **Tip:** Try solving PYQs from SSC CGL 2023-24 on this topic.\n\nWould you like me to generate practice questions on this? 🎯`;
  };

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>🧠 AI Doubt Solver</h1>
        <p>Ask any question — get step-by-step solutions instantly</p>
      </div>
      <div className="chat-container card">
        <div className="chat-messages" ref={chatRef}>
          {messages.map(msg => (
            <div key={msg.id} className={`chat-msg ${msg.role}`}>
              <div className="msg-avatar">{msg.role === 'ai' ? <Bot size={18} /> : <User size={18} />}</div>
              <div className="msg-content">
                <pre className="msg-text">{msg.text}</pre>
              </div>
            </div>
          ))}
          {loading && (
            <div className="chat-msg ai">
              <div className="msg-avatar"><Bot size={18} /></div>
              <div className="msg-content typing">
                <span className="typing-dot"></span><span className="typing-dot"></span><span className="typing-dot"></span>
              </div>
            </div>
          )}
        </div>

        {messages.length <= 1 && (
          <div className="quick-prompts">
            <p><Sparkles size={14} /> Try asking:</p>
            <div className="prompt-chips">
              {quickPrompts.map((p, i) => (
                <button key={i} className="chip" onClick={() => { setInput(p); }}>{p}</button>
              ))}
            </div>
          </div>
        )}

        <div className="chat-input-bar">
          <button className="btn btn-icon btn-ghost"><Image size={18} /></button>
          <button className="btn btn-icon btn-ghost"><Mic size={18} /></button>
          <input type="text" className="input-field chat-input" placeholder="Type your doubt here..." value={input}
            onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} />
          <button className="btn btn-primary btn-icon" onClick={handleSend} disabled={loading}>
            {loading ? <Loader size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
