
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
    unsupported: "તમારા Browser માં Voice Recognition ઉપલબ્ધ નથી. Google Chrome વાપરો.",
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
    medicineTitle: "દવાની યાદ અપાવનાર",
    medicineName: "દવાનું નામ",
    medicineTime: "દવાનો સમય",
    addMedicine: "Reminder ઉમેરો",
    medicineEmpty: "હજુ કોઈ દવાનું Reminder નથી.",
    familyTitle: "Family Connect",
    familyName: "પરિવારના સભ્યનું નામ",
    familyPhone: "મોબાઇલ નંબર",
    saveFamily: "પરિવારની માહિતી સેવ કરો",
    share: "Memory Diary Share કરો",
    copied: "સારાંશ Copy થઈ ગયો!",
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
    unsupported: "Voice Recognition उपलब्ध नहीं है। Google Chrome इस्तेमाल करें।",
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
    permission: "Save दबाकर आप इस बातचीत को सेव करने की अनुमति देते हैं।",
    savedCount: "सेव की गई यादें",
    playAgain: "फिर से सुनें",
    status: "Browser-based Voice Assistant · No API Key",
    medicineTitle: "दवा की याद दिलाएँ",
    medicineName: "दवा का नाम",
    medicineTime: "दवा का समय",
    addMedicine: "Reminder जोड़ें",
    medicineEmpty: "अभी कोई Reminder नहीं है।",
    familyTitle: "Family Connect",
    familyName: "परिवार के सदस्य का नाम",
    familyPhone: "मोबाइल नंबर",
    saveFamily: "परिवार की जानकारी सेव करें",
    share: "Memory Diary Share करें",
    copied: "सारांश Copy हो गया!",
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
    unsupported: "Voice Recognition is not available. Please use Google Chrome.",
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
    permission: "By pressing Save, you agree to save this conversation.",
    savedCount: "Saved memories",
    playAgain: "Play Again",
    status: "Browser-based Voice Assistant · No API Key",
    medicineTitle: "Medicine Reminder",
    medicineName: "Medicine name",
    medicineTime: "Medicine time",
    addMedicine: "Add Reminder",
    medicineEmpty: "No medicine reminders yet.",
    familyTitle: "Family Connect",
    familyName: "Family member name",
    familyPhone: "Mobile number",
    saveFamily: "Save Family Details",
    share: "Share Memory Diary",
    copied: "Summary copied!",
  },
};

function getLocalReply(message, language) {
  const text = message.toLowerCase().trim();
  const includesAny = (words) => words.some((word) => text.includes(word));

  if (language === "gu") {
    if (includesAny(["નમસ્તે", "નમસ્કાર", "હેલો", "હાય", "કેમ છો"])) {
      return "નમસ્તે! હું મજામાં છું. તમે કેમ છો? આજે તમારો દિવસ કેવો રહ્યો?";
    }

    if (includesAny(["મજામાં", "સારું", "સરસ", "બરાબર", "ઠીક છું"])) {
      return "વાહ! આ સાંભળીને આનંદ થયો. આજે તમે શું કર્યું?";
    }

    if (includesAny(["દુઃખી", "ઉદાસ", "એકલો", "એકલું", "એકલતા", "બોર"])) {
      return "મને દુઃખ છે કે તમે આવું અનુભવો છો. હું તમારી વાત સાંભળવા અહીં છું. મનમાં જે હોય તે કહો.";
    }

    if (includesAny(["દવા", "મેડિસિન", "ગોળી", "ટેબ્લેટ"])) {
      return "દવા સમયસર લેવી જરૂરી છે. ડૉક્ટરે જણાવ્યા પ્રમાણે દવા લેજો. તમે ઉપર Medicine Reminder પણ સેટ કરી શકો છો.";
    }

    if (includesAny(["પરિવાર", "દીકરો", "દીકરી", "પુત્ર", "પુત્રી", "ઘરવાળા"])) {
      return "પરિવાર આપણા જીવનનો મહત્વનો ભાગ છે. આજે તમે તમારા પરિવાર સાથે વાત કરી?";
    }

    if (includesAny(["આભાર", "ધન્યવાદ", "થેન્ક્સ"])) {
      return "તમારું સ્વાગત છે! તમારી સાથે વાત કરીને મને આનંદ થયો.";
    }

    if (includesAny(["સમય", "કેટલા વાગ્યા", "તારીખ", "આજે કયો દિવસ"])) {
      const now = new Date();
      return `અત્યારે ${now.toLocaleTimeString("gu-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })} વાગ્યા છે. આજે ${now.toLocaleDateString("gu-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })} છે.`;
    }

    if (includesAny(["નામ", "કોણ છો", "તમારું નામ"])) {
      return "મારું નામ Baithak છે. હું તમારો Voice Companion છું.";
    }

    if (includesAny(["વાર્તા", "કથા", "જોક", "મજાક"])) {
      return "જીવનમાં ખુશ રહેવા માટે હંમેશાં મોટાં કારણોની જરૂર નથી. ક્યારેક એક નાની સ્મિત પણ આખો દિવસ સુંદર બનાવી દે છે!";
    }

    return "હું તમારી વાત સાંભળી રહ્યો છું. થોડું વધુ કહેશો? તમારા દિવસ વિશે અથવા તમને જે વાત કરવી હોય તે મારી સાથે શેર કરો.";
  }

  if (language === "hi") {
    if (includesAny(["नमस्ते", "नमस्कार", "हेलो", "हाय", "कैसे हो"])) {
      return "नमस्ते! मैं अच्छा हूँ। आप कैसे हैं? आज आपका दिन कैसा रहा?";
    }

    if (includesAny(["दुखी", "उदास", "अकेला", "अकेली", "बोर"])) {
      return "मुझे दुख है कि आप ऐसा महसूस कर रहे हैं। मैं आपकी बात सुनने के लिए यहाँ हूँ।";
    }

    if (includesAny(["दवा", "गोली", "मेडिसिन", "टैबलेट"])) {
      return "समय पर दवा लेना ज़रूरी है। डॉक्टर की सलाह के अनुसार दवा लीजिए। आप Medicine Reminder भी सेट कर सकते हैं।";
    }

    if (includesAny(["परिवार", "बेटा", "बेटी", "घरवाले"])) {
      return "परिवार हमारे जीवन का महत्वपूर्ण हिस्सा है। क्या आज आपने अपने परिवार से बात की?";
    }

    if (includesAny(["धन्यवाद", "शुक्रिया", "थैंक्स"])) {
      return "आपका स्वागत है! आपसे बात करके अच्छा लगा।";
    }

    if (includesAny(["नाम", "कौन हो"])) {
      return "मेरा नाम Baithak है। मैं आपका Voice Companion हूँ।";
    }

    return "मैं आपकी बात सुन रहा हूँ। थोड़ा और बताएँ? आप अपने दिन या परिवार के बारे में बात कर सकते हैं।";
  }

  if (includesAny(["hello", "hi", "good morning", "good evening", "how are you"])) {
    return "Hello! I'm happy to talk with you. How are you feeling today?";
  }

  if (includesAny(["sad", "lonely", "alone", "bored", "upset"])) {
    return "I'm sorry you're feeling this way. I'm here to listen. Would you like to tell me what's on your mind?";
  }

  if (includesAny(["medicine", "tablet", "pill", "doctor", "medication"])) {
    return "Taking your medicine on time is important. Please follow your doctor's instructions. You can set a Medicine Reminder above.";
  }

  if (includesAny(["family", "son", "daughter", "grandson", "granddaughter"])) {
    return "Family is precious. Have you spoken to your family today?";
  }

  if (includesAny(["thank you", "thanks"])) {
    return "You're very welcome! I'm here whenever you'd like a conversation.";
  }

  if (includesAny(["your name", "who are you"])) {
    return "I'm Baithak, your voice companion. I'm here to listen and talk with you.";
  }

  return "I'm listening. Would you like to tell me a little more about your day or anything on your mind?";
}

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function App() {
  const [language, setLanguage] = useState("gu");
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [spokenText, setSpokenText] = useState("");
  const [reply, setReply] = useState("");

  const [memories, setMemories] = useState(() =>
    readStorage("baithak_memories", [])
  );

  const [saveMessage, setSaveMessage] = useState("");
  const [voiceError, setVoiceError] = useState("");

  const [medicineName, setMedicineName] = useState("");
  const [medicineTime, setMedicineTime] = useState("");

  const [medicines, setMedicines] = useState(() =>
    readStorage("baithak_medicines", [])
  );

  const [familyName, setFamilyName] = useState(
    () => localStorage.getItem("baithak_family_name") || ""
  );

  const [familyPhone, setFamilyPhone] = useState(
    () => localStorage.getItem("baithak_family_phone") || ""
  );

  const [familyMessage, setFamilyMessage] = useState("");
  const [activeFeature, setActiveFeature] = useState(null);

  const recognitionRef = useRef(null);
  const alertedRef = useRef({});

  const current = content[language];
  const selectedLanguage = languages.find((item) => item.key === language);

  useEffect(() => {
    localStorage.setItem("baithak_memories", JSON.stringify(memories));
  }, [memories]);

  useEffect(() => {
    localStorage.setItem("baithak_medicines", JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort?.();
      window.speechSynthesis?.cancel();
    };
  }, []);

  // Medicine reminder checks while the page is open.
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const today = now.toLocaleDateString("en-CA");

      const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}`;

      medicines.forEach((medicine) => {
        const alertKey = `${medicine.id}-${today}`;

        if (
          medicine.time === currentTime &&
          !alertedRef.current[alertKey]
        ) {
          alertedRef.current[alertKey] = true;

          const message =
            language === "gu"
              ? `દવાનો સમય થયો છે. ${medicine.name} લેવાનું યાદ રાખો.`
              : language === "hi"
              ? `दवा लेने का समय हो गया है। ${medicine.name} लेना याद रखें।`
              : `It's time to take your medicine: ${medicine.name}.`;

          if (
            "Notification" in window &&
            Notification.permission === "granted"
          ) {
            new Notification("Baithak Medicine Reminder", {
              body: message,
            });
          }

          if ("speechSynthesis" in window) {
            const utterance = new SpeechSynthesisUtterance(message);
            utterance.lang = selectedLanguage.code;
            window.speechSynthesis.speak(utterance);
          }
        }
      });
    };

    checkReminders();

    const timer = setInterval(checkReminders, 15000);

    return () => clearInterval(timer);
  }, [medicines, language, selectedLanguage.code]);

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
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();

      if (!transcript) {
        setReply(current.error);
        return;
      }

      setSpokenText(transcript);
      setThinking(true);

      const answer = getLocalReply(transcript, language);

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

  const deleteMemory = (id) => {
    setMemories((previous) =>
      previous.filter((memory) => memory.id !== id)
    );
  };

  const addMedicine = async (event) => {
    event.preventDefault();

    if (!medicineName.trim() || !medicineTime) return;

    if (
      "Notification" in window &&
      Notification.permission === "default"
    ) {
      try {
        await Notification.requestPermission();
      } catch {
        // Voice alert still works while the page is open.
      }
    }

    const newMedicine = {
      id: `${Date.now()}`,
      name: medicineName.trim(),
      time: medicineTime,
    };

    setMedicines((previous) => [...previous, newMedicine]);

    setMedicineName("");
    setMedicineTime("");
  };

  const deleteMedicine = (id) => {
    setMedicines((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const saveFamily = (event) => {
    event.preventDefault();

    localStorage.setItem("baithak_family_name", familyName);
    localStorage.setItem("baithak_family_phone", familyPhone);

    setFamilyMessage(
      language === "gu"
        ? "પરિવારની માહિતી સેવ થઈ ગઈ!"
        : language === "hi"
        ? "परिवार की जानकारी सेव हो गई!"
        : "Family details saved!"
    );
  };

  const shareDiary = async () => {
    const summary = memories.length
      ? memories
          .map(
            (item, index) =>
              `${index + 1}. ${item.question}\nBaithak: ${item.answer}`
          )
          .join("\n\n")
      : language === "gu"
      ? "હજુ Memory Diary માં કોઈ યાદ સેવ નથી."
      : language === "hi"
      ? "Memory Diary में अभी कोई याद सेव नहीं है।"
      : "No memories saved in the Memory Diary yet.";

    const shareText = `Baithak Memory Diary\n${
      familyName ? `For: ${familyName}\n` : ""
    }\n${summary}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Baithak Memory Diary",
          text: shareText,
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        setFamilyMessage(current.copied);
      } else {
        window.prompt("Copy your Memory Diary summary:", shareText);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setFamilyMessage("Unable to share right now. Please try again.");
      }
    }
  };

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

  // Close popup with Escape key.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveFeature(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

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
              type="button"
            >
              {item.name}
            </button>
          ))}
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-card">
          <div className="avatar">
            <div className={`voice-logo ${listening ? "voice-active" : ""}`}>
              {Array.from({ length: 7 }).map((_, index) => (
                <span key={index}></span>
              ))}
            </div>
          </div>

          <p className="small-label">YOUR VOICE COMPANION</p>
          <h1>{current.greeting}</h1>
          <p className="subtitle">{current.subtitle}</p>

          <button
            className={`mic-button ${listening ? "listening" : ""}`}
            onClick={startListening}
            aria-label="Start voice conversation"
            type="button"
          >
            <span className="mic-icon">{listening ? "■" : "🎙"}</span>
          </button>

          <p className="mic-status">
            {listening
              ? current.listening
              : thinking
              ? current.thinking
              : current.start}
          </p>

          {voiceError && <p className="voice-error">{voiceError}</p>}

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
                type="button"
              >
                🔊 {current.playAgain}
              </button>

              {spokenText && (
                <div className="save-area">
                  <p className="save-note">{current.permission}</p>

                  <button
                    className="save-button"
                    onClick={saveMemory}
                    type="button"
                  >
                    📖 {current.save}
                  </button>

                  {saveMessage && (
                    <p className="save-success">✓ {saveMessage}</p>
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
            {current.cards.map((card, index) => (
              <button
                className="feature-card"
                key={card[1]}
                onClick={() => setActiveFeature(index)}
                type="button"
              >
                <div className="feature-icon">{card[0]}</div>

                <div>
                  <h3>{card[1]}</h3>
                  <p>{card[2]}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* FEATURE POPUPS */}

        {activeFeature !== null && (
          <div
            className="popup-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setActiveFeature(null);
              }
            }}
          >
            <div
              className="popup-box"
              role="dialog"
              aria-modal="true"
              aria-labelledby="popup-heading"
            >
              <div className="popup-header">
                <div className="popup-title">
                  <span>{current.cards[activeFeature][0]}</span>
                  <h2 id="popup-heading">
                    {current.cards[activeFeature][1]}
                  </h2>
                </div>

                <button
                  className="popup-close"
                  onClick={() => setActiveFeature(null)}
                  aria-label="Close popup"
                  type="button"
                >
                  ×
                </button>
              </div>

              <div className="popup-content">
                {/* MEMORY DIARY */}

                {activeFeature === 0 && (
                  <>
                    <div className="diary-heading">
                      <div>
                        <p className="small-label">YOUR PERSONAL COLLECTION</p>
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
                            <article className="memory-card" key={memory.id}>
                              <div className="memory-top">
                                <span className="memory-date">
                                  {current.savedAt}{" "}
                                  {new Date(memory.date).toLocaleString()}
                                </span>

                                <button
                                  className="delete-button"
                                  onClick={() => deleteMemory(memory.id)}
                                  type="button"
                                >
                                  {current.delete}
                                </button>
                              </div>

                              <p className="conversation-label">
                                {memoryLanguage.you}
                              </p>

                              <p className="memory-text">{memory.question}</p>

                              <p className="conversation-label memory-answer-label">
                                {memoryLanguage.reply}
                              </p>

                              <p className="memory-text">{memory.answer}</p>
                            </article>
                          );
                        })}
                      </div>
                    )}

                    <button
                      className="save-button"
                      onClick={shareDiary}
                      type="button"
                    >
                      📤 {current.share}
                    </button>
                  </>
                )}

                {/* MEDICINE REMINDER */}

                {activeFeature === 1 && (
                  <>
                    <p className="save-note">
                      {language === "gu"
                        ? "દવાનો સમય ભૂલશો નહીં. Reminder માટે આ પેજ ખુલ્લું રાખો."
                        : language === "hi"
                        ? "दवा का समय याद रखें। Reminder के लिए पेज खुला रखें।"
                        : "Remember your medicine time. Keep this page open for reminders."}
                    </p>

                    <form className="tool-card" onSubmit={addMedicine}>
                      <label>{current.medicineName}</label>

                      <input
                        value={medicineName}
                        onChange={(event) =>
                          setMedicineName(event.target.value)
                        }
                        placeholder={current.medicineName}
                        required
                      />

                      <label>{current.medicineTime}</label>

                      <input
                        type="time"
                        value={medicineTime}
                        onChange={(event) =>
                          setMedicineTime(event.target.value)
                        }
                        required
                      />

                      <button className="save-button" type="submit">
                        {current.addMedicine}
                      </button>
                    </form>

                    {medicines.length === 0 ? (
                      <div className="empty-diary">
                        <p>{current.medicineEmpty}</p>
                      </div>
                    ) : (
                      <div className="memory-list">
                        {medicines.map((medicine) => (
                          <div
                            className="memory-card medicine-item"
                            key={medicine.id}
                          >
                            <div>
                              <strong>💊 {medicine.name}</strong>
                              <p className="memory-date">{medicine.time}</p>
                            </div>

                            <button
                              className="delete-button"
                              onClick={() => deleteMedicine(medicine.id)}
                              type="button"
                            >
                              {current.delete}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {/* FAMILY CONNECT */}

                {activeFeature === 2 && (
                  <>
                    <p className="save-note">
                      {language === "gu"
                        ? "પરિવારની માહિતી સાચવો અને Memory Diary શેર કરો."
                        : language === "hi"
                        ? "परिवार की जानकारी सेव करें और Memory Diary शेयर करें।"
                        : "Save family details and share your Memory Diary."}
                    </p>

                    <form className="tool-card" onSubmit={saveFamily}>
                      <label>{current.familyName}</label>

                      <input
                        value={familyName}
                        onChange={(event) =>
                          setFamilyName(event.target.value)
                        }
                        placeholder={current.familyName}
                      />

                      <label>{current.familyPhone}</label>

                      <input
                        type="tel"
                        value={familyPhone}
                        onChange={(event) =>
                          setFamilyPhone(event.target.value)
                        }
                        placeholder="+91"
                      />

                      <button className="save-button" type="submit">
                        {current.saveFamily}
                      </button>

                      {familyMessage && (
                        <p className="save-success">{familyMessage}</p>
                      )}
                    </form>

                    <div className="tool-card share-card">
                      <p className="save-note">
                        {language === "gu"
                          ? "તમારી Memory Diary નો સારાંશ પરિવાર સાથે Share કરો."
                          : language === "hi"
                          ? "अपनी Memory Diary का सारांश परिवार के साथ Share करें।"
                          : "Share a summary of your Memory Diary with your family."}
                      </p>

                      <button
                        className="save-button"
                        onClick={shareDiary}
                        type="button"
                      >
                        📤 {current.share}
                      </button>

                      {familyPhone && (
                        <a
                          className="family-whatsapp"
                          href={`https://wa.me/${familyPhone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          WhatsApp ખોલો
                        </a>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Made with care ♥ Baithak</p>
        <p className="footer-tech">{current.status}</p>
      </footer>
    </div>
  );
}

export default App;
