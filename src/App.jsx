import { useEffect, useRef, useState } from "react";
import "./App.css";

const languages = [
  { name: "ગુજરાતી", code: "gu-IN", key: "gu" },
  { name: "हिंदी", code: "hi-IN", key: "hi" },
  { name: "English", code: "en-IN", key: "en" },
];

const content = {
  gu: {
    greeting: "નમસ્તે! કેમ છો?",
    subtitle: "ચાલો, થોડી વાતો કરીએ.",
    start: "વાત શરૂ કરવા માટે માઇક દબાવો",
    listening: "હું સાંભળી રહ્યો છું...",
    thinking: "તમારી વાત સમજવાનો પ્રયત્ન કરું છું...",
    you: "તમે કહ્યું:",
    reply: "Baithak નો જવાબ:",
    error: "તમારો અવાજ સમજી શકાયો નથી. ફરી પ્રયાસ કરો.",
    unsupported: "તમારા Browser માં Voice Recognition ઉપલબ્ધ નથી. કૃપા કરીને Google Chrome વાપરો.",
    featuresTitle: "રોજિંદા જીવન માટે બનાવ્યું",
    featuresSubtitle: "જીવનને સરળ બનાવતી નાની સુવિધાઓ.",
    cards: [
      ["📖", "Memory Diary", "તમારી યાદગાર વાતો સાચવો"],
      ["💊", "Medicine Reminder", "દવા લેવાનો સમય યાદ રાખો"],
      ["👨‍👩‍👧", "Family Connect", "પરિવાર સાથે જોડાયેલા રહો"],
    ],
    save: "યાદીમાં સાચવો",
    saved: "યાદી સેવ થઈ ગઈ!",
    diary: "તમારી Memory Diary",
    empty: "હજુ કોઈ યાદી સેવ નથી.",
    delete: "Delete",
    savedAt: "સેવ કરેલી તારીખ:",
    permission: "Save દબાવીને તમે આ વાતચીત તમારી Memory Diary માં સાચવવા સંમતિ આપો છો.",
    savedCount: "સેવ થયેલી યાદો",
    playAgain: "ફરી સાંભળો",
    status: "Browser-based Voice Assistant · No API Key",
  },

  hi: {
    greeting: "नमस्ते! आप कैसे हैं?",
    subtitle: "आइए, थोड़ी बातें करते हैं।",
    start: "बात शुरू करने के लिए माइक दबाएं",
    listening: "मैं सुन रहा हूँ...",
    thinking: "मैं आपकी बात समझने की कोशिश कर रहा हूँ...",
    you: "आपने कहा:",
    reply: "Baithak का जवाब:",
    error: "आपकी आवाज़ समझ नहीं आई। फिर कोशिश करें।",
    unsupported: "आपके Browser में Voice Recognition उपलब्ध नहीं है। कृपया Google Chrome इस्तेमाल करें।",
    featuresTitle: "रोज़मर्रा की ज़िंदगी के लिए",
    featuresSubtitle: "जीवन को आसान बनाने वाली छोटी सुविधाएँ।",
    cards: [
      ["📖", "Memory Diary", "अपनी यादें सुरक्षित रखें"],
      ["💊", "Medicine Reminder", "दवा लेने का समय याद रखें"],
      ["👨‍👩‍👧", "Family Connect", "परिवार से जुड़े रहें"],
    ],
    save: "यादों में सेव करें",
    saved: "याद सेव हो गई!",
    diary: "आपकी Memory Diary",
    empty: "अभी कोई याद सेव नहीं है।",
    delete: "Delete",
    savedAt: "सेव की तारीख:",
    permission: "Save दबाकर आप इस बातचीत को अपनी Memory Diary में सेव करने की अनुमति देते हैं।",
    savedCount: "सेव की गई यादें",
    playAgain: "फिर से सुनें",
    status: "Browser-based Voice Assistant · No API Key",
  },

  en: {
    greeting: "Hello! How are you?",
    subtitle: "Let's have a little conversation.",
    start: "Tap the microphone to start talking",
    listening: "I'm listening...",
    thinking: "Let me understand what you said...",
    you: "You said:",
    reply: "Baithak replied:",
    error: "I couldn't understand your voice. Please try again.",
    unsupported: "Voice Recognition is not available in this browser. Please use Google Chrome.",
    featuresTitle: "Made for everyday life",
    featuresSubtitle: "Simple things that make life easier.",
    cards: [
      ["📖", "Memory Diary", "Save your memorable conversations"],
      ["💊", "Medicine Reminder", "Remember your medicine time"],
      ["👨‍👩‍👧", "Family Connect", "Stay connected with family"],
    ],
    save: "Save to Memory Diary",
    saved: "Memory saved!",
    diary: "Your Memory Diary",
    empty: "No memories saved yet.",
    delete: "Delete",
    savedAt: "Saved on:",
    permission: "By pressing Save, you agree to save this conversation in your Memory Diary.",
    savedCount: "Saved memories",
    playAgain: "Play Again",
    status: "Browser-based Voice Assistant · No API Key",
  },
};

// User name detect કરવાનું function
function extractUserName(message, language) {
  const patterns = {
    gu: /મારું નામ\s+(.+?)(?:\s+છે|[,.!?]|$)/,
    hi: /मेरा नाम\s+(.+?)(?:\s+है|[,.!?]|$)/,
    en: /my name is\s+(.+?)(?:[,.!?]|$)/i,
  };

  const match = message.trim().match(patterns[language]);

  if (!match) return "";

  const name = match[1].trim().replace(/\s+/g, " ");

  if (!name || name.length > 40) return "";

  return name;
}

// Local conversation response
function getLocalReply(message, language, rememberedName) {
  const text = message.toLowerCase().trim();

  const includesAny = (words) =>
    words.some((word) => text.includes(word));

  // Gujarati
  if (language === "gu") {
    if (
      includesAny([
        "મારું નામ શું",
        "મારું નામ યાદ છે",
        "મને શું નામે બોલાવશો",
      ])
    ) {
      return rememberedName
        ? `તમારું નામ ${rememberedName} છે. મને યાદ છે!`
        : "તમે હજી તમારું નામ મને જણાવ્યું નથી. તમારું નામ કહેશો?";
    }

    if (includesAny(["નમસ્તે", "નમસ્કાર", "હેલો", "હાય", "કેમ છો"])) {
      return "નમસ્તે! હું મજામાં છું. તમે કેમ છો? આજે તમારો દિવસ કેવો રહ્યો?";
    }

    if (includesAny(["મજામાં", "સારું", "સરસ", "બરાબર", "ઠીક છું"])) {
      return "વાહ! આ સાંભળીને આનંદ થયો. આજે તમે શું કર્યું? મારી સાથે વાતો કરતા રહેજો.";
    }

    if (includesAny(["દુઃખી", "ઉદાસ", "એકલો", "એકલું", "એકલતા", "બોર"])) {
      return "મને દુઃખ છે કે તમે આવું અનુભવો છો. તમે એકલા નથી, હું તમારી વાત સાંભળવા અહીં છું. મનમાં જે હોય તે નિઃસંકોચ કહો.";
    }

    if (includesAny(["દવા", "મેડિસિન", "ગોળી", "ટેબ્લેટ"])) {
      return "દવા સમયસર લેવી ખૂબ જરૂરી છે. તમે તમારા ડૉક્ટરે જણાવ્યા પ્રમાણે દવા લેજો. હું અત્યારે આપમેળે Reminder મોકલી શકતો નથી.";
    }

    if (includesAny(["પરિવાર", "દીકરો", "દીકરી", "પુત્ર", "પુત્રી", "ઘરવાળા"])) {
      return "પરિવાર આપણા જીવનનો ખૂબ મહત્વનો ભાગ છે. આજે તમે તમારા પરિવાર સાથે વાત કરી? કોઈની સાથે વાત કરવાનું મન હોય તો તેમને ફોન કરી શકો છો.";
    }

    if (includesAny(["આભાર", "ધન્યવાદ", "થેન્ક્સ"])) {
      return "તમારું સ્વાગત છે! તમારી સાથે વાત કરીને મને આનંદ થયો. જ્યારે પણ વાત કરવી હોય ત્યારે હું અહીં છું.";
    }

    if (includesAny(["સમય", "કેટલા વાગ્યા", "તારીખ", "આજે કયો દિવસ"])) {
      const now = new Date();

      return `અત્યારે ${now.toLocaleTimeString("gu-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })} વાગ્યા છે અને આજે ${now.toLocaleDateString("gu-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })} છે.`;
    }

    if (includesAny(["નામ", "કોણ છો", "તમારું નામ"])) {
      return "મારું નામ Baithak છે. હું તમારો Voice Companion છું. તમારી સાથે વાત કરવા અને તમારી વાતો સાંભળવા માટે અહીં છું.";
    }

    if (includesAny(["વાર્તા", "કથા", "જોક", "મજાક"])) {
      return "એક નાની વાત કહું? જીવનમાં ખુશ રહેવા માટે હંમેશાં મોટાં કારણોની જરૂર નથી. ક્યારેક એક નાની સ્મિત પણ આખો દિવસ સુંદર બનાવી દે છે!";
    }

    if (includesAny(["ઊંઘ", "સૂવું", "સુવા", "રાત"])) {
      return "સારી ઊંઘ સ્વાસ્થ્ય માટે ખૂબ જરૂરી છે. રાત્રે શાંતિથી આરામ કરો અને સૂતા પહેલાં મોબાઇલનો ઉપયોગ ઓછો કરવાનો પ્રયત્ન કરો.";
    }

    if (includesAny(["મદદ", "શું કરી શકો", "શું કરી શકે"])) {
      return "હું તમારી સાથે વાત કરી શકું છું, તમારી વાત સાંભળી શકું છું અને તમે પસંદ કરો તો વાતચીત Memory Diary માં સાચવી શકું છું. તમે મને તમારા દિવસ વિશે કહો!";
    }

    return "હું તમારી વાત સાંભળી રહ્યો છું. થોડું વધુ કહેશો? તમારા દિવસ વિશે, પરિવાર વિશે અથવા તમને જે વાત કરવી હોય તે મારી સાથે શેર કરી શકો છો.";
  }

  // Hindi
  if (language === "hi") {
    if (
      includesAny([
        "मेरा नाम क्या",
        "मेरा नाम याद है",
        "मुझे किस नाम से",
      ])
    ) {
      return rememberedName
        ? `आपका नाम ${rememberedName} है। मुझे याद है!`
        : "आपने अभी मुझे अपना नाम नहीं बताया। अपना नाम बताएँगे?";
    }

    if (includesAny(["नमस्ते", "नमस्कार", "हेलो", "हाय", "कैसे हो"])) {
      return "नमस्ते! मैं अच्छा हूँ। आप कैसे हैं? आज आपका दिन कैसा रहा?";
    }

    if (includesAny(["अच्छा", "बढ़िया", "ठीक हूं", "ठीक हूँ", "मज़े"])) {
      return "यह सुनकर बहुत अच्छा लगा! आज आपने क्या किया? मुझसे बातें करते रहिए।";
    }

    if (includesAny(["दुखी", "उदास", "अकेला", "अकेली", "बोर"])) {
      return "मुझे दुख है कि आप ऐसा महसूस कर रहे हैं। आप अकेले नहीं हैं। मैं आपकी बात सुनने के लिए यहाँ हूँ। आप मुझसे खुलकर बात कर सकते हैं।";
    }

    if (includesAny(["दवा", "गोली", "मेडिसिन", "टैबलेट"])) {
      return "समय पर दवा लेना बहुत ज़रूरी है। डॉक्टर की सलाह के अनुसार दवा लीजिए। मैं अभी अपने आप Reminder नहीं भेज सकता।";
    }

    if (includesAny(["परिवार", "बेटा", "बेटी", "घरवाले"])) {
      return "परिवार हमारे जीवन का बहुत महत्वपूर्ण हिस्सा है। क्या आज आपने अपने परिवार से बात की? चाहें तो उन्हें फोन कर सकते हैं।";
    }

    if (includesAny(["धन्यवाद", "शुक्रिया", "थैंक्स"])) {
      return "आपका स्वागत है! आपसे बात करके अच्छा लगा। जब भी बात करनी हो, मैं यहाँ हूँ।";
    }

    if (includesAny(["समय", "कितने बजे", "तारीख", "आज कौन सा दिन"])) {
      const now = new Date();

      return `अभी ${now.toLocaleTimeString("hi-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })} बजे हैं और आज ${now.toLocaleDateString("hi-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })} है।`;
    }

    if (includesAny(["नाम", "कौन हो", "तुम कौन"])) {
      return "मेरा नाम Baithak है। मैं आपका Voice Companion हूँ। मैं आपसे बातें करने और आपकी बात सुनने के लिए यहाँ हूँ।";
    }

    if (includesAny(["कहानी", "चुटकुला", "मजाक"])) {
      return "एक छोटी सी बात सुनिए। खुश रहने के लिए हमेशा बड़े कारणों की ज़रूरत नहीं होती। कभी-कभी एक छोटी सी मुस्कान भी दिन अच्छा बना देती है!";
    }

    if (includesAny(["मदद", "क्या कर सकते"])) {
      return "मैं आपसे बात कर सकता हूँ, आपकी बात सुन सकता हूँ और आपकी अनुमति से बातचीत Memory Diary में सेव कर सकता हूँ। आप अपने दिन के बारे में बताइए!";
    }

    return "मैं आपकी बात सुन रहा हूँ। थोड़ा और बताएँ? आप अपने दिन, परिवार या किसी भी ऐसी बात के बारे में मुझसे बात कर सकते हैं जो आपके मन में हो।";
  }

  // English
  if (
    includesAny([
      "what is my name",
      "do you remember my name",
      "what's my name",
    ])
  ) {
    return rememberedName
      ? `Your name is ${rememberedName}. I remember!`
      : "You haven't told me your name yet. What should I call you?";
  }

  if (includesAny(["hello", "hi", "good morning", "good evening", "how are you"])) {
    return "Hello! I'm happy to talk with you. How are you feeling today?";
  }

  if (includesAny(["good", "great", "fine", "happy", "doing well"])) {
    return "That's lovely to hear! What made your day special? I'd love to hear more.";
  }

  if (includesAny(["sad", "lonely", "alone", "bored", "upset"])) {
    return "I'm sorry you're feeling this way. I'm here to listen. Would you like to tell me what's on your mind?";
  }

  if (includesAny(["medicine", "tablet", "pill", "doctor", "medication"])) {
    return "Taking your medicine on time is important. Please follow your doctor's instructions. I cannot send automatic reminders yet.";
  }

  if (includesAny(["family", "son", "daughter", "grandson", "granddaughter"])) {
    return "Family is precious. Have you spoken to your family today? You could give someone you love a call.";
  }

  if (includesAny(["thank you", "thanks"])) {
    return "You're very welcome! I enjoy talking with you. I'm here whenever you'd like a conversation.";
  }

  if (includesAny(["time", "date", "day is it", "what day"])) {
    const now = new Date();

    return `It is ${now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    })}. Today is ${now.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })}.`;
  }

  if (includesAny(["your name", "who are you", "what are you"])) {
    return "I'm Baithak, your voice companion. I'm here to listen, talk and keep you company.";
  }

  if (includesAny(["story", "joke", "funny"])) {
    return "Here's a little thought: You don't need a perfect day to be happy. Sometimes one small smile can make the whole day better!";
  }

  if (includesAny(["help", "what can you do"])) {
    return "I can have simple conversations with you, listen to your voice and save conversations to your Memory Diary when you choose. Tell me about your day!";
  }

  return "I'm listening. Would you like to tell me a little more? You can talk to me about your day, your family, your memories or anything on your mind.";
}

function App() {
  const [language, setLanguage] = useState("gu");
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [spokenText, setSpokenText] = useState("");
  const [reply, setReply] = useState("");

  // Name browser માં યાદ રાખશે
  const [rememberedName, setRememberedName] = useState(
    () => localStorage.getItem("baithak_user_name") || ""
  );

  const [memories, setMemories] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("baithak_memories") || "[]");
    } catch {
      return [];
    }
  });

  const [saveMessage, setSaveMessage] = useState("");
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef(null);

  const current = content[language];

  const selectedLanguage = languages.find(
    (item) => item.key === language
  );

  // Memory Diary save
  useEffect(() => {
    localStorage.setItem("baithak_memories", JSON.stringify(memories));
  }, [memories]);

  // User name save
  useEffect(() => {
    if (rememberedName) {
      localStorage.setItem("baithak_user_name", rememberedName);
    } else {
      localStorage.removeItem("baithak_user_name");
    }
  }, [rememberedName]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort?.();
      window.speechSynthesis?.cancel();
    };
  }, []);

  // Voice reply
  const speak = (text) => {
    if (!("speechSynthesis" in window)) {
      setVoiceError("Speech playback is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLanguage.code;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
  };

  // Start voice recognition
  const startListening = () => {
    if (listening) {
      recognitionRef.current?.stop?.();
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(current.unsupported);
      return;
    }

    setVoiceError("");
    window.speechSynthesis?.cancel();

    const recognition = new SpeechRecognition();

    recognitionRef.current = recognition;
    recognition.lang = selectedLanguage.code;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setThinking(false);
      setSpokenText("");
      setReply("");
      setSaveMessage("");
      setVoiceError("");
    };

    recognition.onresult = (event) => {
      const transcript =
        event.results?.[0]?.[0]?.transcript?.trim();

      if (!transcript) {
        setReply(current.error);
        return;
      }

      setSpokenText(transcript);
      setThinking(true);

      // User પોતાનું નામ કહે તો યાદ રાખશે
      const newName = extractUserName(transcript, language);

      let answer;

      if (newName) {
        setRememberedName(newName);

        answer =
          language === "gu"
            ? `વાહ ${newName}! તમારું નામ યાદ રાખીશ. હવે કહો, કેમ છો?`
            : language === "hi"
            ? `बहुत अच्छा ${newName}! मैं आपका नाम याद रखूँगा। बताइए, आप कैसे हैं?`
            : `Lovely to meet you, ${newName}! I'll remember your name. How are you today?`;
      } else {
        // Local JavaScript response. No external AI API.
        answer = getLocalReply(
          transcript,
          language,
          rememberedName
        );
      }

      setReply(answer);
      setThinking(false);
      speak(answer);
    };

    recognition.onerror = (event) => {
      setListening(false);
      setThinking(false);

      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        setVoiceError(
          language === "gu"
            ? "માઇક્રોફોનની પરવાનગી આપો અને ફરી પ્રયાસ કરો."
            : language === "hi"
            ? "माइक्रोफोन की अनुमति दें और फिर कोशिश करें।"
            : "Please allow microphone access and try again."
        );
      } else if (event.error === "no-speech") {
        setVoiceError(current.error);
      } else {
        setVoiceError(current.error);
      }
    };

    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };

    try {
      recognition.start();
    } catch {
      setListening(false);
      setVoiceError(current.error);
    }
  };

  // Save conversation
  const saveMemory = () => {
    if (!spokenText || !reply) return;

    const newMemory = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      question: spokenText,
      answer: reply,
      language,
      date: new Date().toISOString(),
    };

    setMemories((previous) => [newMemory, ...previous]);
    setSaveMessage(current.saved);
  };

  // Delete memory
  const deleteMemory = (id) => {
    setMemories((previous) =>
      previous.filter((memory) => memory.id !== id)
    );
  };

  // Change language
  const changeLanguage = (key) => {
    recognitionRef.current?.abort?.();
    window.speechSynthesis?.cancel();

    setLanguage(key);
    setSpokenText("");
    setReply("");
    setSaveMessage("");
    setVoiceError("");
    setListening(false);
    setThinking(false);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">B</div>
          <span>Baithak</span>
        </div>

        <div className="language-switch">
          {languages.map((item) => (
            <button
              key={item.key}
              className={language === item.key ? "active" : ""}
              onClick={() => changeLanguage(item.key)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-card">
          <div className="avatar">
            <div
              className={`voice-logo ${
                listening ? "voice-active" : ""
              }`}
            >
              {Array.from({ length: 7 }).map((_, index) => (
                <span key={index}></span>
              ))}
            </div>
          </div>

          <p className="small-label">YOUR VOICE COMPANION</p>

          <h1>{current.greeting}</h1>

          <p className="subtitle">{current.subtitle}</p>

          <button
            className={`mic-button ${
              listening ? "listening" : ""
            }`}
            onClick={startListening}
            aria-label={
              listening
                ? "Stop listening"
                : "Start voice conversation"
            }
          >
            <span className="mic-icon">
              {listening ? "■" : "🎙"}
            </span>
          </button>

          <p className="mic-status">
            {listening
              ? current.listening
              : thinking
              ? current.thinking
              : current.start}
          </p>

          {voiceError && (
            <p className="voice-error">{voiceError}</p>
          )}

          {spokenText && (
            <div className="conversation-box">
              <p className="conversation-label">{current.you}</p>
              <p>{spokenText}</p>
            </div>
          )}

          {reply && (
            <div className="conversation-box reply-box">
              <p className="conversation-label">{current.reply}</p>

              <p>{reply}</p>

              <button
                className="replay-button"
                onClick={() => speak(reply)}
              >
                🔊 {current.playAgain}
              </button>

              {spokenText && (
                <div className="save-area">
                  <p className="save-note">{current.permission}</p>

                  <button
                    className="save-button"
                    onClick={saveMemory}
                  >
                    <span>📖</span> {current.save}
                  </button>

                  {saveMessage && (
                    <p className="save-success">
                      ✓ {saveMessage}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </section>

        <section className="features-section">
          <div className="section-heading">
            <h2>{current.featuresTitle}</h2>
            <p>{current.featuresSubtitle}</p>
          </div>

          <div className="feature-grid">
            {current.cards.map((card) => (
              <div className="feature-card" key={card[1]}>
                <div className="feature-icon">{card[0]}</div>

                <div>
                  <h3>{card[1]}</h3>
                  <p>{card[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="diary-section">
          <div className="diary-heading">
            <div>
              <p className="small-label">
                YOUR PERSONAL COLLECTION
              </p>

              <h2>{current.diary}</h2>
            </div>

            <div className="memory-count">
              <strong>{memories.length}</strong>
              <span>{current.savedCount}</span>
            </div>
          </div>

          {memories.length === 0 ? (
            <div className="empty-diary">
              <div className="empty-icon">📖</div>
              <p>{current.empty}</p>
            </div>
          ) : (
            <div className="memory-list">
              {memories.map((memory) => {
                const memoryLanguage =
                  content[memory.language] || content.en;

                return (
                  <article
                    className="memory-card"
                    key={memory.id}
                  >
                    <div className="memory-top">
                      <span className="memory-date">
                        {current.savedAt}{" "}
                        {new Date(memory.date).toLocaleString()}
                      </span>

                      <button
                        className="delete-button"
                        onClick={() => deleteMemory(memory.id)}
                      >
                        {current.delete}
                      </button>
                    </div>

                    <p className="conversation-label">
                      {memoryLanguage.you}
                    </p>

                    <p className="memory-text">
                      {memory.question}
                    </p>

                    <p className="conversation-label memory-answer-label">
                      {memoryLanguage.reply}
                    </p>

                    <p className="memory-text">
                      {memory.answer}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>Made with care ♥ Baithak</p>
        <p className="footer-tech">{current.status}</p>
      </footer>
    </div>
  );
}

export default App;