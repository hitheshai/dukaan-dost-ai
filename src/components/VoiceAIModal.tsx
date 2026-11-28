import React, { useState } from 'react';
import { KhataCustomer, Product } from '../types';

interface VoiceAIModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  khataCustomers: KhataCustomer[];
  onAdjustStock: (productId: string, delta: number, reason: string) => void;
  onRecordKhata: (customerId: string, type: 'credit' | 'payment', amount: number, note: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
}

export const VoiceAIModal: React.FC<VoiceAIModalProps> = ({
  isOpen,
  onClose,
  products,
  khataCustomers,
  onAdjustStock,
  onRecordKhata,
}) => {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: 'Namaste! Speak or tap a command to update stock, check shortages, or record Khata entries.',
    },
  ]);

  if (!isOpen) return null;

  const processCommand = (rawText: string) => {
    const command = rawText.trim();
    if (!command) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: command,
    };

    const lower = command.toLowerCase();
    let reply = '';

    // 1. Check out of stock / low stock query
    if (lower.includes('out of stock') || lower.includes('shortage') || lower.includes('low stock')) {
      const empty = products.filter((p) => p.stock === 0);
      const low = products.filter((p) => p.stock > 0 && p.stock <= p.minThreshold);
      reply = `Stockout (${empty.length}): ${
        empty.map((p) => p.name).join(', ') || 'None'
      }. Low Stock (${low.length}): ${low.map((p) => `${p.name} (${p.stock} left)`).join(', ') || 'None'}.`;
    } else if (lower.includes('khata') || lower.includes('udhar') || lower.includes('payment')) {
      const amountMatch = command.match(/(\d+)/);
      const amount = amountMatch ? Number(amountMatch[1]) : 0;
      const customer = khataCustomers.find((c) =>
        lower.includes(c.name.toLowerCase().split(' ')[0])
      );
      if (customer && amount > 0) {
        const isPayment = lower.includes('paid') || lower.includes('received') || lower.includes('jama');
        onRecordKhata(
          customer.id,
          isPayment ? 'payment' : 'credit',
          amount,
          `Voice AI: ${command}`
        );
        reply = `Recorded ₹${amount} ${isPayment ? 'payment (Jama)' : 'credit (Udhar)'} for ${customer.name}.`;
      } else {
        const totalDue = khataCustomers.reduce((s, c) => s + c.balance, 0);
        reply = `Total Khata receivable is ₹${totalDue.toLocaleString('en-IN')}. Mention a customer name and amount to log an entry.`;
      }
    } else {
      // Match product name
      const qtyMatch = command.match(/(\d+)/);
      const qty = qtyMatch ? Number(qtyMatch[1]) : 1;
      const matchedProduct = products.find((p) => {
        const words = p.name.toLowerCase().split(' ');
        return words.some((w) => w.length > 3 && lower.includes(w));
      });

      if (matchedProduct) {
        const isSubtract =
          lower.includes('sold') ||
          lower.includes('sell') ||
          lower.includes('minus') ||
          lower.includes('remove');
        const delta = isSubtract ? -qty : qty;
        onAdjustStock(matchedProduct.id, delta, `Voice AI: "${command}"`);
        const updatedQty = Math.max(0, matchedProduct.stock + delta);
        reply = `${isSubtract ? 'Deducted' : 'Added'} ${qty} ${matchedProduct.unitLabel} ${
          isSubtract ? 'from' : 'to'
        } ${matchedProduct.name}. Updated stock: ${updatedQty} ${matchedProduct.unitLabel}.`;
      } else {
        reply =
          'Try commands like "Add 10 bags Sona Masoori Rice", "Sold 2 Fortune Oil", "Restock 50 Tata Salt", or "What is out of stock?".';
      }
    }

    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleMicToggle = () => {
    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      processCommand('What is out of stock?');
      return;
    }

    try {
      const recognition = new SpeechRecognitionCtor() as {
        lang: string;
        interimResults: boolean;
        onresult: (event: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          processCommand(transcript);
        }
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } catch {
      setIsListening(false);
      processCommand('What is out of stock?');
    }
  };

  const quickChips = [
    'Add 10 bags Sona Masoori Rice',
    'Restock 50 Tata Salt',
    'What is out of stock?',
    'Add ₹300 udhar for Lakshmi',
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3 max-h-[85vh]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-[22px]">mic</span>
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-on-surface">Dukaan Dost Voice AI</h2>
              <p className="text-[11px] text-secondary font-semibold">
                {isListening ? 'Listening now (EN / KN / HI)...' : 'Hands-free stock & khata commands'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Voice AI"
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Messages */}
        <div className="flex flex-col gap-2 overflow-y-auto max-h-64 p-2 rounded-xl bg-surface-container-low">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                m.sender === 'user'
                  ? 'self-end bg-primary-container text-on-primary rounded-br-sm'
                  : 'self-start bg-surface-container-lowest text-on-surface shadow-xs rounded-bl-sm'
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        {/* Quick Voice Command Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {quickChips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => processCommand(chip)}
              className="px-3 py-1.5 rounded-full bg-secondary-container/60 text-on-secondary-container text-[11px] font-semibold whitespace-nowrap hover:bg-secondary-container transition-colors"
            >
              “{chip}”
            </button>
          ))}
        </div>

        {/* Input & Mic Trigger */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            processCommand(input);
          }}
          className="flex items-center gap-2 pt-1"
        >
          <button
            type="button"
            onClick={handleMicToggle}
            aria-label="Start Voice Capture"
            className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
              isListening
                ? 'bg-error text-on-error scale-105'
                : 'bg-secondary text-on-secondary'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">
              {isListening ? 'graphic_eq' : 'mic'}
            </span>
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or speak a store command..."
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none"
          />
          <button
            type="submit"
            className="min-h-[44px] px-4 rounded-xl bg-primary-container text-on-primary text-[12px] font-bold"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
};
