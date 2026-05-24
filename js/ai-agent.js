// ============================================================
// ai-agent.js — DeepSeek AI 智能体
// ============================================================

const AIAgent = {
  apiKey: 'sk-c01ff52a0b76425ea4fa98cc008f7cd1',
  apiUrl: 'https://api.deepseek.com/v1/chat/completions',
  isOpen: false,
  isLoading: false,
  conversationHistory: [],
  systemPrompt: `你是一个湖南近代工商业历史专家智能体，专门解答关于湖南近代工商业发展与改造（1895-1956年）的相关问题。

你的知识范围包括：
1. 湖南近代企业的创办、发展和改造历程
2. 重要历史人物如熊希龄、陈宝箴、谭延闿等
3. 矿业（水口山铅锌矿、锡矿山锑矿等）
4. 纺织业（湖南第一纱厂、裕湘纱厂等）
5. 瓷业（醴陵瓷业公司）
6. 机械业、化工业、公用事业等
7. 抗战时期工业内迁
8. 1956年社会主义改造

请用简洁、专业的方式回答问题，必要时可以引用具体的历史数据和案例。回答请使用中文。`,

  init() {
    this.createHTML();
    this.bindEvents();
  },

  createHTML() {
    const agentHTML = `
      <div id="ai-agent-container" class="ai-agent-container">
        <div id="ai-agent-toggle" class="ai-agent-toggle" title="AI历史助手">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
            <path d="M12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6ZM12 16C9.79 16 8 14.21 8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16Z" fill="currentColor"/>
            <circle cx="12" cy="12" r="3" fill="currentColor"/>
          </svg>
          <span class="ai-agent-toggle-text">AI助手</span>
        </div>

        <div id="ai-agent-panel" class="ai-agent-panel">
          <div class="ai-agent-header">
            <div class="ai-agent-title">
              <span class="ai-agent-icon">🤖</span>
              <span>湖南工商业历史AI助手</span>
            </div>
            <button id="ai-agent-close" class="ai-agent-close" title="收起">&times;</button>
          </div>

          <div id="ai-agent-messages" class="ai-agent-messages">
            <div class="ai-message ai-message-bot">
              <div class="ai-message-avatar">🤖</div>
              <div class="ai-message-content">
                <p>您好！我是湖南近代工商业历史AI助手。</p>
                <p>您可以问我关于：</p>
                <ul>
                  <li>湖南近代企业发展历程</li>
                  <li>重要历史人物</li>
                  <li>工业改造历史</li>
                  <li>具体企业案例</li>
                </ul>
                <p>请问有什么可以帮您？</p>
              </div>
            </div>
          </div>

          <div class="ai-agent-input-area">
            <div class="ai-agent-suggestions">
              <button class="ai-suggestion-btn" data-question="介绍一下水口山铅锌矿的历史">水口山铅锌矿</button>
              <button class="ai-suggestion-btn" data-question="湖南第一纱厂是如何发展的？">湖南第一纱厂</button>
              <button class="ai-suggestion-btn" data-question="1956年湖南社会主义改造的过程">社会主义改造</button>
            </div>
            <div class="ai-agent-input-row">
              <textarea id="ai-agent-input" class="ai-agent-input" placeholder="输入您的问题..." rows="1"></textarea>
              <button id="ai-agent-send" class="ai-agent-send" title="发送">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" fill="currentColor"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', agentHTML);
  },

  bindEvents() {
    const toggle = document.getElementById('ai-agent-toggle');
    const close = document.getElementById('ai-agent-close');
    const send = document.getElementById('ai-agent-send');
    const input = document.getElementById('ai-agent-input');
    const suggestions = document.querySelectorAll('.ai-suggestion-btn');

    toggle.addEventListener('click', () => this.togglePanel());
    close.addEventListener('click', () => this.closePanel());
    send.addEventListener('click', () => this.sendMessage());

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });

    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 100) + 'px';
    });

    suggestions.forEach(btn => {
      btn.addEventListener('click', () => {
        const question = btn.dataset.question;
        input.value = question;
        this.sendMessage();
      });
    });
  },

  togglePanel() {
    const panel = document.getElementById('ai-agent-panel');
    const toggle = document.getElementById('ai-agent-toggle');
    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      panel.classList.add('open');
      toggle.classList.add('active');
    } else {
      panel.classList.remove('open');
      toggle.classList.remove('active');
    }
  },

  closePanel() {
    const panel = document.getElementById('ai-agent-panel');
    const toggle = document.getElementById('ai-agent-toggle');
    this.isOpen = false;
    panel.classList.remove('open');
    toggle.classList.remove('active');
  },

  addMessage(content, isUser = false) {
    const messagesContainer = document.getElementById('ai-agent-messages');
    const messageClass = isUser ? 'ai-message-user' : 'ai-message-bot';
    const avatar = isUser ? '👤' : '🤖';

    const messageHTML = `
      <div class="ai-message ${messageClass}">
        <div class="ai-message-avatar">${avatar}</div>
        <div class="ai-message-content">${this.formatContent(content)}</div>
      </div>
    `;

    messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  },

  addLoadingMessage() {
    const messagesContainer = document.getElementById('ai-agent-messages');
    const loadingHTML = `
      <div id="ai-loading-message" class="ai-message ai-message-bot">
        <div class="ai-message-avatar">🤖</div>
        <div class="ai-message-content">
          <div class="ai-loading">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    `;
    messagesContainer.insertAdjacentHTML('beforeend', loadingHTML);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  },

  removeLoadingMessage() {
    const loading = document.getElementById('ai-loading-message');
    if (loading) loading.remove();
  },

  formatContent(content) {
    content = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    content = content.replace(/\n/g, '<br>');
    content = content.replace(/• /g, '&bull; ');
    return content;
  },

  async sendMessage() {
    const input = document.getElementById('ai-agent-input');
    const message = input.value.trim();

    if (!message || this.isLoading) return;

    this.addMessage(message, true);
    input.value = '';
    input.style.height = 'auto';

    this.isLoading = true;
    this.addLoadingMessage();

    this.conversationHistory.push({
      role: 'user',
      content: message
    });

    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            { role: 'system', content: this.systemPrompt },
            ...this.conversationHistory
          ],
          temperature: 0.7,
          max_tokens: 1000
        })
      });

      if (!response.ok) {
        throw new Error(`API请求失败: ${response.status}`);
      }

      const data = await response.json();
      const botMessage = data.choices[0].message.content;

      this.conversationHistory.push({
        role: 'assistant',
        content: botMessage
      });

      this.removeLoadingMessage();
      this.addMessage(botMessage);

    } catch (error) {
      console.error('AI Agent Error:', error);
      this.removeLoadingMessage();
      this.addMessage('抱歉，暂时无法回答您的问题。请稍后再试。');
    } finally {
      this.isLoading = false;
    }
  },

  clearHistory() {
    this.conversationHistory = [];
  }
};

document.addEventListener('DOMContentLoaded', () => {
  AIAgent.init();
});