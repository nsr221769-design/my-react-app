import { useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 7;

  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi! I'm PathFinder AI. To help you find the perfect career, I'd love to learn about you. First, what activities make you lose track of time?",
    },
  ]);
  // ==========================================
  // العقل المدبر: دالة إرسال الرسالة
  // ==========================================
  const handleSendMessage = () => {
    // 1. إذا كان حقل النص فارغاً، لا تفعل شيئاً (تجنب إرسال رسائل فارغة)
    if (inputText.trim() === "") return;

    // 2. أضف رسالة المستخدم الجديدة إلى قائمة الرسائل السابقة
    const newMessages = [...messages, { sender: "user", text: inputText }];
    setMessages(newMessages);

    // 3. إفراغ حقل النص ليكون جاهزاً للرسالة القادمة
    setInputText("");

    // 4. تحريك شريط التقدم: إذا لم نصل للنهاية، زد العداد 1
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }

    // 5. محاكاة رد الذكاء الاصطناعي (بعد ثانية واحدة)
    setTimeout(() => {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          sender: "ai",
          text: "That is fascinating! Tell me more about why you enjoy doing that?",
        },
      ]);
    }, 1000);
  };
  // ==========================================
  return (
    <>
      <div className={isDarkMode ? "dark-theme" : "light-theme"}>
        {/* الشريط العلوي - تم تعديل الألوان لتناسب الخلفية الداكنة */}
        <Navbar expand="lg" className="py-3" variant="dark">
          <Container>
            {/* الشعار */}
            <Navbar.Brand href="#home" className="fw-bold fs-4 brand-logo">
              PathFinder
            </Navbar.Brand>

            {/* زر القائمة للهواتف */}
            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            {/* الروابط والأزرار */}
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="mx-auto">
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#solutions">Solutions</Nav.Link>
                <Nav.Link href="#resources">Resources</Nav.Link>
                <Nav.Link href="#pricing">Pricing</Nav.Link>
              </Nav>

              <div className="d-flex gap-2">
                <Button
                  className="me-3 border-0 bg-transparent p-0 d-flex align-items-center justify-content-center"
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  style={{
                    boxShadow: "none",
                    color: isDarkMode
                      ? "#94a3b8"
                      : "#475569" /* لون رمادي أنيق يتغير مع الخلفية */,
                    transition: "color 0.3s ease",
                  }}
                >
                  {isDarkMode ? (
                    /* رسم أيقونة الشمس المفرغة (تظهر في الوضع الداكن) */
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="5"></circle>
                      <line x1="12" y1="1" x2="12" y2="3"></line>
                      <line x1="12" y1="21" x2="12" y2="23"></line>
                      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                      <line x1="1" y1="12" x2="3" y2="12"></line>
                      <line x1="21" y1="12" x2="23" y2="12"></line>
                      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                    </svg>
                  ) : (
                    /* رسم أيقونة القمر المفرغة (تظهر في الوضع الفاتح) */
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                  )}
                </Button>
                <Button
                  variant="link"
                  className=" text-decoration-none sign-in-btn"
                >
                  Sign in
                </Button>
                <Button
                  variant="light"
                  className="rounded-pill px-4 text-dark fw-bold"
                >
                  Get Started
                </Button>
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <Container
          className="text-center mx-auto px-2"
          style={{
            maxWidth: "550px",
            marginTop: "113px",
            marginBottom: "50px",
          }}
        >
          {/* الأيقونة المتدرجة (Logo) */}
          <div
            className="mx-auto mb-4 d-flex justify-content-center align-items-center"
            style={{
              width: "68px",
              height: "68px",
              background:
                "linear-gradient(135deg, #a855f7, #3b82f6)" /* التدرج من البنفسجي للأزرق */,
              borderRadius: "18px" /* لجعل الحواف دائرية ناعمة جداً */,
              boxShadow:
                "0 10px 25px rgba(168, 85, 247, 0.4)" /* ظل خفيف وجميل تحت الأيقونة */,
            }}
          >
            {/* كود رسم أيقونة المحادثة باللون الأبيض */}
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>
          <h1
            className="font-bold"
            style={{
              fontSize: "32px",
              lineHight: "1.2",
              letterSpacing: "-1px",
              fontWeight: "650",
            }}
          >
            AI Career Interview
          </h1>
          <p
            className={isDarkMode ? "text-light-gray" : "text-muted"}
            style={{
              fontSize: "16px",
              maxWidth: "800px",
              letterSpacing: "0.3px",
              width: "100%",
            }}
          >
            Let's have a conversation to discover your perfect career path
          </p>
        </Container>
        <Container
          className="mx-auto px-3"
          style={{ maxWidth: "900px", marginBottom: "25px" }}
        >
          <div className="custom-box rounded-4 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span
                className={isDarkMode ? "text-light-gray" : "text-muted"}
                style={{ fontSize: "15px", fontWeight: "500" }}
              >
                progress
              </span>
              <span
                style={{
                  color: "#3b82f6",
                  fontSize: "16px",
                  fontWeight: "600",
                }}
              >
                {currentStep} of {totalSteps} questions
              </span>
            </div>
            <div
              className="progress-track rounded-pill"
              style={{
                height: "8px",
                width: "100%",
                backgroundColor: isDarkMode ? "#334155" : "#e2e8f0",
              }}
            >
              <div
                className="rounded-pill overflow-hidden"
                style={{
                  height: "100%",
                  width: `${(currentStep / totalSteps) * 100}%`,
                  background: "linear-gradient(90deg, #a855f7, #3b82f6)",
                  transition: "width 0.4s ease-in-out",
                }}
              ></div>
            </div>
          </div>
        </Container>
        {/* ========================================= */}
        {/* قسم صندوق المحادثة (Chat Box Section) */}
        <Container
          className="mx-auto px-3"
          style={{ maxWidth: "900px", marginBottom: "25px" }}
        >
          <div
            className="custom-box rounded-4 p-4 d-flex flex-column"
            style={{ minHeight: "650px" }}
          >
            {/* 1. مساحة عرض الرسائل (سجل المحادثة) */}
            {/* أعطيناها overflowY: auto لكي يظهر شريط تمرير (Scroll) إذا كثرت الرسائل */}
            <div
              className="flex-grow-1 mb-4 pe-2 hide-scrollbar"
              style={{ overflowY: "auto", maxHeight: "350px" }}
            >
              {/* هنا يبدأ السحر: نمر على كل رسالة في الذاكرة ونرسمها */}
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`d-flex mb-3 ${msg.sender === "user" ? "justify-content-end" : "justify-content-start"}`}
                >
                  <div
                    className={`p-3 rounded-4 ${msg.sender === "user" ? "user-bubble" : "ai-bubble"}`}
                    style={{
                      maxWidth: "80%",
                      fontSize: "15px",
                      lineHeight: "1.6",
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* 2. حقل الإدخال وزر الإرسال */}
            <div className="d-flex gap-3 mt-auto">
              {/* حقل النص المربوط بذاكرة inputText */}
              <input
                type="text"
                className="flex-grow-1 rounded-3 px-3 py-2"
                placeholder="Type your answer..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                style={{
                  /* هنا السحر: نغير اللون بناءً على الوضع المظلم أو الفاتح */
                  backgroundColor: isDarkMode ? "#0f172a" : "#f8f9fa",
                  color: isDarkMode ? "#ffffff" : "#0f172a",
                  border: isDarkMode
                    ? "1px solid #334155"
                    : "1px solid #cbd5e1",
                  outline: "none",
                  transition: "all 0.3s ease" /* حركة ناعمة عند تبديل اللون */,
                }}
              />

              {/* زر الإرسال المربوط بدالة handleSendMessage */}
              <Button
                onClick={handleSendMessage}
                style={{
                  background: "linear-gradient(135deg, #a855f7, #3b82f6)",
                  border: "none",
                  width: "50px",
                  borderRadius: "12px",
                }}
                className="d-flex justify-content-center align-items-center"
              >
                {/* كود أيقونة الإرسال (السهم الورقي) */}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </Button>
            </div>
          </div>
        </Container>
        {/* ========================================= */}
        {/* قسم النصائح (Tips Section) */}
        <Container
          className="mx-auto px-3"
          style={{ maxWidth: "900px", marginBottom: "50px" }}
        >
          {/* استخدمنا d-flex gap-3 لوضع الأيقونة بجانب النصوص بمسافة مرتبة */}
          <div className="tips-box rounded-4 p-4 d-flex gap-3">
            {/* 1. أيقونة المعلومات (Info Icon) زرقاء اللون */}
            <div style={{ color: "#3b82f6", marginTop: "0px" }}>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
            </div>

            {/* 2. العنوان وقائمة النصائح */}
            <div>
              <h6
                className={`fw-bold mb-3 ${isDarkMode ? "text-white" : "text-dark"}`}
                style={{ fontSize: "16px" }}
              >
                Tips for better results
              </h6>

              {/* القائمة غير المرتبة (ul) */}
              <ul
                className={isDarkMode ? "text-light-gray" : "text-muted"}
                style={{
                  paddingLeft: "18px",
                  marginBottom: "0",
                  fontSize: "15px",
                  lineHeight: "2",
                }} /* lineHeight: 2 تعطي مساحة تنفس بين السطور */
              >
                <li>Be honest and authentic about your interests and goals</li>
                <li>Take your time to think about each question</li>
                <li>Provide detailed answers when possible</li>
                <li>
                  There are no wrong answers—this is about discovering what's
                  right for you
                </li>
              </ul>
            </div>
          </div>
        </Container>
        {/* ========================================= */}
      </div>
    </>
  );
}

export default App;
