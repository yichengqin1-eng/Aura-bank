import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported as analyticsSupported } from 'firebase/analytics';
import { addDoc, collection, getDocs, getFirestore, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { fallbackTransactions } from '../data/appData';

const firebaseConfig = {
  apiKey: 'AIzaSyDW2_asIvGkydvgSFMbRb_13fbiB2rEslI',
  authDomain: 'aura-bank-41b2a.firebaseapp.com',
  projectId: 'aura-bank-41b2a',
  storageBucket: 'aura-bank-41b2a.firebasestorage.app',
  messagingSenderId: '355615326618',
  appId: '1:355615326618:web:da8306182bc17a6c8eba23',
  measurementId: 'G-80Y6JCQ5TL',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

analyticsSupported().then((supported) => {
  if (supported) getAnalytics(app);
});

const aiEndpoint = import.meta.env.VITE_DEEPSEEK_API_URL || 'https://api.deepseek.com/v1/chat/completions';
const aiModel = import.meta.env.VITE_DEEPSEEK_MODEL || 'deepseek-chat';
const aiApiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

export async function fetchTransactions() {
  try {
    const snapshot = await getDocs(query(collection(db, 'transactions'), orderBy('timestamp', 'desc')));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return fallbackTransactions;
  }
}

export async function createTransaction(payload) {
  return addDoc(collection(db, 'transactions'), {
    ...payload,
    timestamp: serverTimestamp(),
  });
}

export async function sendMessageToAI(userInput) {
  if (!aiApiKey) {
    return 'AI assistant is not configured. Please set VITE_DEEPSEEK_API_KEY in your local .env file.';
  }

  try {
    const response = await fetch(aiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${aiApiKey}`,
      },
      body: JSON.stringify({
        model: aiModel,
        messages: [
          {
            role: 'system',
            content:
              'You are a private banking wealth management AI assistant. Answer investment and wealth questions in a professional, concise, and client-friendly tone.',
          },
          { role: 'user', content: userInput },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP status: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No valid AI response was returned. Please try again later.';
  } catch (error) {
    console.error('AI response error:', error);
    return `AI request failed: ${error.message}`;
  }
}

export { db };
