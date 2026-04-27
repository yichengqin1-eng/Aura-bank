import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDW2_asIvGkydvgSFMbRb_13fbiB2rEslI",
  authDomain: "aura-bank-41b2a.firebaseapp.com",
  projectId: "aura-bank-41b2a",
  storageBucket: "aura-bank-41b2a.firebasestorage.app",
  messagingSenderId: "355615326618",
  appId: "1:355615326618:web:da8306182bc17a6c8eba23",
  measurementId: "G-80Y6JCQ5TL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// 封装调用函数，供前端 UI 使用 (使用 DeepSeek API)
export async function sendMessageToAI(userInput) {
  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer sk-e4840db04723456da3d3eec58875082d'
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: "你是一个专业的私人银行财富管理AI顾问。请用专业但亲切的语气回答用户关于投资理财的功能需求。" },
          { role: "user", content: userInput }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP status: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error("AI 响应出错:", error);
    return "连接 AI 失败：" + error.message;
  }
}

export { app, analytics, db };
