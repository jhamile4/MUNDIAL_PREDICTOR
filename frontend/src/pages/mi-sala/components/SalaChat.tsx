import { useState, useRef, useEffect } from 'react'

interface ChatMessage {
  id: string
  userId: string
  username: string
  avatar: string
  text: string
  timestamp: string
}

const MY_USER_ID = 'm1'

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: 'c1', userId: 'm2', username: '@maria_gol', avatar: '🇲🇽', text: '¿Ya vieron el partido de México? ¡Qué golazo!', timestamp: '12:45' },
  { id: 'c2', userId: 'm3', username: '@lucas_10', avatar: '🇺🇾', text: 'Sí, increíble. Yo predije 2-0, ojalá se me dé 🤞', timestamp: '12:46' },
  { id: 'c3', userId: 'm1', username: 'Tú', avatar: '🇵🇪', text: 'Vamos bien en la sala, somos los que más puntos tenemos 💪', timestamp: '12:48' },
  { id: 'c4', userId: 'm4', username: '@sofia_a', avatar: '🇫🇷', text: 'No se confíen, que todavía quedan muchos partidos 😏', timestamp: '12:50' },
  { id: 'c5', userId: 'm2', username: '@maria_gol', avatar: '🇲🇽', text: 'Argentina-Brasil va a estar épico. ¿Qué predicen?', timestamp: '12:52' },
  { id: 'c6', userId: 'm1', username: 'Tú', avatar: '🇵🇪', text: 'Yo digo 2-1 Argentina 🔥', timestamp: '12:54' },
]

const AUTO_REPLIES = [
  { userId: 'm2', username: '@maria_gol', avatar: '🇲🇽', texts: ['🔥', 'jaja dale', '¿seguro? 😂'] },
  { userId: 'm3', username: '@lucas_10', avatar: '🇺🇾', texts: ['yo confío', 'vamos!!!', '3-1 Argentina ✍️'] },
  { userId: 'm4', username: '@sofia_a', avatar: '🇫🇷', texts: ['Vamos que se puede 💪', '😏', 'Brasil viene fuerte'] },
  { userId: 'm5', username: '@diego_r', avatar: '🇪🇸', texts: ['Estoy último pero remonto 😤', '🤣', 'watch me'] },
]

export default function SalaChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)]
        const text = reply.texts[Math.floor(Math.random() * reply.texts.length)]
        const now = new Date()
        const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
        setTyping(reply.username)
        setTimeout(() => {
          setTyping(null)
          setMessages(prev => [...prev, {
            id: `auto-${Date.now()}`,
            userId: reply.userId,
            username: reply.username,
            avatar: reply.avatar,
            text, timestamp: time,
          }])
        }, 1500 + Math.random() * 1500)
      }
    }, 7000)
    return () => clearInterval(interval)
  }, [])

  const handleSend = () => {
    const text = input.trim()
    if (!text) return
    const now = new Date()
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    setMessages(prev => [...prev, {
      id: `my-${Date.now()}`,
      userId: MY_USER_ID,
      username: 'Tú',
      avatar: '🇵🇪',
      text, timestamp: time,
    }])
    setInput('')
  }

  return (
    <div className="glass-card overflow-hidden flex flex-col h-[500px]">
      {/* Header */}
      <div className="px-5 py-4 flex items-center gap-3 border-b border-white/[0.06]">
        <i className="ri-chat-3-line text-white/40"></i>
        <h3 className="font-display text-xl text-white">CHAT DE LA SALA</h3>
        <div className="ml-auto flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="font-mono text-[10px] text-green-400 uppercase tracking-wider">En vivo</span>
        </div>
      </div>

      {/* Mensajes */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map(msg => {
          const isMine = msg.userId === MY_USER_ID
          return (
            <div key={msg.id} className={`flex gap-2.5 animate-fade-in ${isMine ? 'flex-row-reverse' : ''}`}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-white/5 border border-white/10 text-lg mt-1">
                {msg.avatar}
              </div>
              <div className={`max-w-[75%] ${isMine ? 'items-end' : 'items-start'} flex flex-col`}>
                {!isMine && (
                  <span className="font-mono text-[10px] text-white/40 ml-1 mb-1">{msg.username}</span>
                )}
                <div className={`px-3.5 py-2.5 rounded-2xl text-sm font-body leading-relaxed ${
                  isMine
                    ? 'bg-primary-500 text-white rounded-br-md'
                    : 'bg-white/[0.06] text-white/90 rounded-bl-md'
                }`}>
                  {msg.text}
                </div>
                <span className={`font-mono text-[9px] text-white/30 mt-1 ${isMine ? 'text-right mr-1' : 'ml-1'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          )
        })}

        {/* Typing indicator */}
        {typing && (
          <div className="flex gap-2.5 animate-fade-in">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-lg mt-1">
              {AUTO_REPLIES.find(r => r.username === typing)?.avatar}
            </div>
            <div>
              <span className="font-mono text-[10px] text-white/40 ml-1 mb-1 block">{typing}</span>
              <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-white/[0.06] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-2">
          <input
            type="text" value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
            placeholder="Escribe un mensaje..."
            className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-full px-4 py-2.5 text-sm font-body text-white placeholder:text-white/30 outline-none focus:border-primary-500/40 transition-colors"
          />
          <button onClick={handleSend} disabled={!input.trim()}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              input.trim()
                ? 'bg-primary-500 text-white hover:bg-primary-600'
                : 'bg-white/[0.06] text-white/30 cursor-not-allowed'
            }`}>
            <i className="ri-send-plane-fill text-sm"></i>
          </button>
        </div>
      </div>
    </div>
  )
}