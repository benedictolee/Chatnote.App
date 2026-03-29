import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import './App.css';

// 1. 데이터 구조 변경: 이제 '메시지 한 줄'이 아니라 '질문-답변 세트'입니다.
interface ChatSet {
  id: string;
  question: string;
  answer: string;
}

function App() {
  const [chatSets, setChatSets] = useState<ChatSet[]>([]);
  const [input, setInput] = useState('');
  const [activeTab, setActiveTab] = useState('chat');

  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // 2. 질문을 먼저 화면에 띄우고 빈 답변 틀을 만듭니다.
    const setId = Date.now().toString(); // 고유 ID 생성
    const newSet: ChatSet = { id: setId, question: input, answer: '✨ 답변을 생성하고 있습니다...' };
    
    setChatSets((prev) => [...prev, newSet]);
    setInput('');

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(input);
      const response = await result.response;
      
      // 3. 제미나이 답변이 오면 해당 세트의 답변 내용을 업데이트합니다.
      setChatSets((prev) => 
        prev.map((set) => 
          set.id === setId ? { ...set, answer: response.text() } : set
        )
      );
    } catch (error) {
      console.error("Gemini API 에러:", error);
      setChatSets((prev) => 
        prev.map((set) => 
          set.id === setId ? { ...set, answer: '오류가 발생했습니다. 다시 시도해주세요.' } : set
        )
      );
    }
  };

  // 4. 나중에 구현할 버튼 기능들 (지금은 껍데기만 둡니다)
  const handleEdit = (id: string) => {
    alert(`편집 모드로 전환합니다! (ID: ${id}) \n여기에 캔버스(그리기) 기능이 들어갈 예정입니다.`);
  };

  const handleSendChat = (id: string) => {
    alert(`노트로 전송합니다! (ID: ${id}) \n여기에 Firebase DB 저장 로직이 들어갈 예정입니다.`);
  };

  return (
    <div className="app-container">
      <header>
        <button 
          className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          Chat Note
        </button>
        <button 
          className={`tab-btn ${activeTab === 'note' ? 'active' : ''}`}
          onClick={() => setActiveTab('note')}
        >
          Go Note ✍️
        </button>
      </header>
      
      <main className="chat-box">
        {chatSets.map((set) => (
          // 세트(Set) 단위로 묶는 박스
          <div key={set.id} className="chat-set-container">
            <div className="message user">
              {set.question}
            </div>
            
            <div className="message ai">
              <div className="ai-header">✨ Gemini</div>
              {set.answer}
            </div>

            {/* 기획안에 있던 하단 버튼 영역 */}
            <div className="set-actions">
              <button className="action-btn edit" onClick={() => handleEdit(set.id)}>Edit</button>
              <button className="action-btn send" onClick={() => handleSendChat(set.id)}>Send chat</button>
            </div>
          </div>
        ))}
      </main>

      <footer>
        <div className="input-area">
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="무엇이든 물어보세요..."
          />
          <button className="send-btn" onClick={sendMessage}>전송</button>
        </div>
      </footer>
    </div>
  );
}

export default App;
