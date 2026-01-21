
export type AIProvider = 'deepseek' | 'qwen' | 'doubao' | 'zhipu';

interface AIConfig {
  name: string;
  endpoint: string;
  model: string;
}

const PROVIDER_CONFIGS: Record<AIProvider, AIConfig> = {
  'deepseek': {
    name: 'DeepSeek',
    endpoint: 'https://api.deepseek.com/v1/chat/completions',
    model: 'deepseek-chat'
  },
  'qwen': {
    name: '通义千问',
    endpoint: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    model: 'qwen-plus'
  },
  'doubao': {
    name: '豆包',
    endpoint: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
    model: 'doubao-1-5-pro'
  },
  'zhipu': {
    name: '智谱清言',
    endpoint: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
    model: 'glm-4'
  }
};

export const callDomesticAI = async (
  prompt: string, 
  provider: AIProvider, 
  imageBase64?: string
) => {
  const apiKey = process.env.API_KEY || "";
  const config = PROVIDER_CONFIGS[provider];

  if (!apiKey) {
    return `[模拟模式] 亲爱的，我是使用 ${config.name} 大脑的花仙子。关于“${prompt.substring(0, 10)}...”，建议多晒太阳哦！(请在环境变量中配置 API_KEY 以激活真实 AI)`;
  }

  try {
    const response = await fetch(config.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: "system", content: "你是一位专业且温柔的'花仙子'。你精通各种植物养护知识，语气亲切，喜欢用‘亲爱的’称呼用户。" },
          { role: "user", content: prompt }
        ],
        stream: false
      })
    });

    if (!response.ok) throw new Error('API Request Failed');
    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error(`${config.name} 调用失败:`, error);
    return `仙子现在有点头晕（网络或接口故障），建议您检查 API KEY 或稍后再试。`;
  }
};
