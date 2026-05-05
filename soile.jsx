import React, { useState } from "react";
import { BookOpen, Headphones, Star, Trophy, Home, User, BarChart3, Mic, Play, Bell, Menu, ChevronLeft, CheckCircle, Flame, Settings, Plane, Users, Utensils, Hand, Award } from "lucide-react";

export default function KazLearnApp() {
  const [screen, setScreen] = useState("welcome");
  const [selectedAnswer, setSelectedAnswer] = useState("B");

  const words = [
    { word: "Sälem", translation: "Hello / Hi" },
    { word: "Raqmet", translation: "Thank you" },
    { word: "Qalai syń?", translation: "How are you?" },
    { word: "Jaqsymyn", translation: "I am fine" },
  ];

  const categories = [
    { title: "Greetings", lessons: "12 lessons", icon: <Hand size={26} />, color: "bg-emerald-100" },
    { title: "Family", lessons: "10 lessons", icon: <Users size={26} />, color: "bg-purple-100" },
    { title: "Food", lessons: "12 lessons", icon: <Utensils size={26} />, color: "bg-amber-100" },
    { title: "Travel", lessons: "12 lessons", icon: <Plane size={26} />, color: "bg-sky-100" },
  ];

  function Logo({ small = false }) {
    return (
      <div className={`${small ? "w-16 h-16" : "w-24 h-24"} rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-700 flex items-center justify-center shadow-lg relative overflow-hidden`}>
        <div className="absolute top-3 w-9 h-9 bg-yellow-300 rounded-full" />
        <div className="absolute bottom-5 left-3 w-14 h-14 bg-white rotate-45 rounded-sm" />
        <div className="absolute bottom-6 right-4 w-12 h-12 bg-blue-100 rotate-45 rounded-sm" />
        <div className="absolute bottom-0 w-full h-5 bg-cyan-600/60" />
      </div>
    );
  }

  function Phone({ children }) {
    return (
      <div className="w-[390px] h-[820px] bg-black rounded-[42px] p-3 shadow-2xl mx-auto">
        <div className="w-full h-full bg-white rounded-[32px] overflow-hidden relative">
          <div className="h-8 flex justify-between items-center px-6 text-[11px] font-semibold text-slate-900">
            <span>9:41</span>
            <span>● ● ▰</span>
          </div>
          {children}
        </div>
      </div>
    );
  }

  function BottomNav({ active }) {
    const items = [
      { id: "home", label: "Home", icon: <Home size={19} /> },
      { id: "lesson", label: "Lessons", icon: <BookOpen size={19} /> },
      { id: "practice", label: "Practice", icon: <Mic size={19} /> },
      { id: "progress", label: "Progress", icon: <BarChart3 size={19} /> },
      { id: "profile", label: "Profile", icon: <User size={19} /> },
    ];
    return (
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-slate-100 grid grid-cols-5 px-2">
        {items.map((item) => (
          <button key={item.id} onClick={() => item.id === "home" ? setScreen("home") : item.id === "lesson" ? setScreen("lesson") : item.id === "practice" ? setScreen("practice") : item.id === "progress" ? setScreen("progress") : null} className={`flex flex-col items-center justify-center gap-1 text-[11px] ${active === item.id ? "text-cyan-600" : "text-slate-400"}`}>
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    );
  }

  function Header({ title, progress, back = true }) {
    return (
      <div className="px-5 pt-1 pb-4">
        <div className="flex items-center justify-between">
          {back ? <button onClick={() => setScreen("home")}><ChevronLeft size={24} /></button> : <div />}
          <div className="font-semibold text-slate-900">{title}</div>
          <div className="text-sm text-slate-500">{progress}</div>
        </div>
        <div className="mt-4 h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full w-1/4 bg-cyan-500 rounded-full" />
        </div>
      </div>
    );
  }

  function Welcome() {
    return (
      <Phone>
        <div className="h-full bg-gradient-to-b from-sky-100 to-white flex flex-col items-center px-8 pb-8">
          <div className="mt-10"><Logo /></div>
          <h1 className="text-5xl font-bold mt-6"><span className="text-blue-900">Kaz</span><span className="text-cyan-500">Learn</span></h1>
          <p className="text-slate-600 mt-2 text-center">Learn Kazakh step by step</p>
          <div className="mt-10 w-full h-64 rounded-3xl bg-gradient-to-b from-sky-200 to-emerald-100 relative overflow-hidden border border-white">
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-emerald-300 rounded-t-[70%]" />
            <div className="absolute bottom-14 left-12 w-28 h-28 bg-white rotate-45 rounded-md" />
            <div className="absolute bottom-12 right-10 w-32 h-32 bg-blue-100 rotate-45 rounded-md" />
            <div className="absolute bottom-8 left-28 w-28 h-20 bg-white rounded-t-full border-4 border-amber-200" />
            <div className="absolute bottom-8 left-[150px] w-10 h-12 bg-amber-600 rounded-t-md" />
          </div>
          <div className="mt-auto w-full space-y-3">
            <button onClick={() => setScreen("home")} className="w-full h-14 rounded-2xl bg-cyan-600 text-white font-semibold text-lg shadow-lg">Log In</button>
            <button onClick={() => setScreen("home")} className="w-full h-14 rounded-2xl bg-white border border-cyan-600 text-cyan-700 font-semibold text-lg">Sign Up</button>
            <p className="text-center text-xs text-slate-500 pt-4">Learn a new language.<br />Discover a new world.</p>
          </div>
        </div>
      </Phone>
    );
  }

  function HomeScreen() {
    return (
      <Phone>
        <div className="px-5 pb-24">
          <div className="flex items-center justify-between py-3">
            <Menu size={24} />
            <div className="font-semibold">Home</div>
            <Bell size={21} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-2">Salem, Adina! 👋</h2>
          <p className="text-slate-500 text-sm">Let’s learn something new today.</p>
          <div className="mt-5 bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
            <p className="font-semibold text-slate-800 mb-3">Daily Goal</p>
            <div className="flex items-center justify-between">
              <div className="w-20 h-20 rounded-full border-[8px] border-cyan-500 flex items-center justify-center font-bold text-xl">75%</div>
              <div><p className="font-bold text-xl">15 / 20 min</p><p className="text-slate-500 text-sm">Keep it up!</p></div>
              <div className="text-center"><Flame className="text-orange-500 mx-auto" /><p className="font-bold">5</p><p className="text-xs text-slate-500">day streak</p></div>
            </div>
          </div>
          <p className="font-semibold mt-6 mb-3">Lesson Categories</p>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((c) => (
              <button key={c.title} onClick={() => setScreen("lesson")} className={`${c.color} rounded-3xl p-5 text-center text-slate-800`}>
                <div className="text-cyan-600 flex justify-center mb-2">{c.icon}</div>
                <p className="font-semibold">{c.title}</p>
                <p className="text-xs text-slate-500">{c.lessons}</p>
              </button>
            ))}
          </div>
          <p className="font-semibold mt-6 mb-3">Continue Lesson</p>
          <button onClick={() => setScreen("lesson")} className="w-full rounded-3xl border border-slate-100 bg-white shadow-sm p-4 flex items-center justify-between">
            <div className="text-left"><p className="font-semibold">Lesson: Greetings</p><p className="text-sm text-slate-500">1 / 12 words</p><div className="mt-2 w-32 h-1.5 bg-slate-200 rounded-full"><div className="h-full w-1/2 bg-cyan-500 rounded-full" /></div></div>
            <ChevronLeft className="rotate-180" />
          </button>
        </div>
        <BottomNav active="home" />
      </Phone>
    );
  }

  function LessonScreen() {
    return (
      <Phone>
        <Header title="Lesson: Greetings" progress="1 / 12" />
        <div className="px-5 space-y-4 pb-24">
          {words.map((w) => (
            <div key={w.word} className="rounded-3xl border border-slate-100 shadow-sm p-4 flex items-center gap-4">
              <button className="w-12 h-12 rounded-full bg-cyan-500 text-white flex items-center justify-center"><Play size={20} fill="white" /></button>
              <div><p className="text-xl font-bold text-slate-900">{w.word}</p><p className="text-slate-500">{w.translation}</p></div>
            </div>
          ))}
          <div className="rounded-3xl bg-sky-50 p-4 flex items-center gap-3 text-slate-600 text-sm">
            <BookOpen size={22} className="text-cyan-600" /> Tap the play button to listen to the word.
          </div>
        </div>
        <BottomNav active="lesson" />
      </Phone>
    );
  }

  function PracticeScreen() {
    return (
      <Phone>
        <Header title="Pronunciation" progress="2 / 12" />
        <div className="px-6 text-center">
          <p className="text-slate-600 mt-6 mb-5">Repeat the phrase</p>
          <div className="rounded-3xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-3xl font-bold text-slate-900 leading-tight">Men qazaqsha<br />úırenip júrmin</h2>
            <p className="mt-4 text-slate-500">I am learning Kazakh</p>
          </div>
          <div className="mt-10 flex items-center justify-center gap-6 text-cyan-200">
            <span className="text-5xl">)))</span>
            <div className="w-32 h-32 rounded-full bg-cyan-500 flex items-center justify-center shadow-xl"><Mic size={56} className="text-white" /></div>
            <span className="text-5xl rotate-180">(((</span>
          </div>
          <button className="mt-10 w-full h-14 rounded-2xl bg-cyan-600 text-white font-semibold text-lg">Record</button>
          <p className="mt-4 text-xs text-slate-500">Speak clearly and confidently</p>
        </div>
        <BottomNav active="practice" />
      </Phone>
    );
  }

  function QuizScreen() {
    const options = [
      ["A", "Hello"],
      ["B", "Thank you"],
      ["C", "How are you?"],
      ["D", "Goodbye"],
    ];
    return (
      <Phone>
        <Header title="Quiz" progress="3 / 10" />
        <div className="px-6">
          <h2 className="mt-12 mb-8 text-center text-2xl font-bold text-slate-900">What is the meaning<br />of “Raqmet”?</h2>
          <div className="space-y-4">
            {options.map(([letter, text]) => (
              <button key={letter} onClick={() => setSelectedAnswer(letter)} className={`w-full h-16 rounded-2xl border flex items-center justify-between px-4 ${selectedAnswer === letter ? "bg-emerald-50 border-emerald-500" : "bg-white border-slate-200"}`}>
                <span className="flex items-center gap-4"><span className="w-8 h-8 rounded-full border flex items-center justify-center text-sm">{letter}</span>{text}</span>
                {selectedAnswer === letter && <CheckCircle className="text-emerald-500" />}
              </button>
            ))}
          </div>
          <button onClick={() => setScreen("progress")} className="mt-12 w-full h-14 rounded-2xl bg-cyan-600 text-white font-semibold text-lg">Submit</button>
        </div>
      </Phone>
    );
  }

  function ProgressScreen() {
    const bars = [20, 34, 28, 42, 32, 38, 25];
    return (
      <Phone>
        <div className="px-5 pb-24">
          <div className="flex items-center justify-between py-3"><div /> <div className="font-semibold">Progress</div><Settings size={21} /></div>
          <div className="rounded-3xl bg-sky-50 p-4 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-cyan-200 flex items-center justify-center"><User className="text-blue-900" /></div>
            <div className="flex-1"><p className="text-xl font-bold">Adina</p><p className="text-cyan-600 text-sm font-semibold">Beginner</p><p className="text-xs text-slate-500">Level 4</p><div className="mt-2 h-2 bg-white rounded-full"><div className="w-1/2 h-full rounded-full bg-emerald-500" /></div></div>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="rounded-2xl bg-emerald-50 p-3 text-center"><BookOpen className="mx-auto text-emerald-600" /><p className="text-2xl font-bold">18</p><p className="text-xs">Lessons</p></div>
            <div className="rounded-2xl bg-blue-50 p-3 text-center"><Star className="mx-auto text-blue-600" /><p className="text-2xl font-bold">126</p><p className="text-xs">Words</p></div>
            <div className="rounded-2xl bg-purple-50 p-3 text-center"><Trophy className="mx-auto text-amber-500" /><p className="text-2xl font-bold">87%</p><p className="text-xs">Score</p></div>
          </div>
          <div className="rounded-3xl border border-slate-100 shadow-sm p-4 mt-4">
            <p className="font-semibold mb-3">Activity (Last 7 Days)</p>
            <div className="h-28 flex items-end justify-between gap-2">
              {bars.map((h, i) => <div key={i} className="flex-1 flex flex-col items-center gap-1"><div className="w-6 bg-cyan-500 rounded-t" style={{ height: `${h * 2}px` }} /><span className="text-[10px] text-slate-400">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span></div>)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-4 text-center"><Flame className="mx-auto text-orange-500" /><p className="text-3xl font-bold">5</p><p className="text-xs text-slate-500">Day Streak</p></div>
            <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-4 text-center"><div className="mx-auto w-16 h-16 rounded-full border-[7px] border-cyan-500 flex items-center justify-center font-bold">75%</div><p className="text-xs text-slate-500 mt-2">15 / 20 min</p></div>
          </div>
          <p className="font-semibold mt-5 mb-3">Achievements</p>
          <div className="flex justify-between">
            {[Award, Flame, Star, Trophy].map((Icon, idx) => <div key={idx} className="text-center"><div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white"><Icon size={26} /></div><p className="text-[10px] mt-1 text-slate-500">Badge</p></div>)}
          </div>
        </div>
        <BottomNav active="progress" />
      </Phone>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-white p-6 text-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-5">
            <Logo small />
            <div>
              <h1 className="text-5xl font-extrabold"><span className="text-blue-900">Kaz</span><span className="text-cyan-500">Learn</span></h1>
              <p className="text-slate-500 text-lg">Learn Kazakh step by step</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 text-center text-sm">
            <div><BookOpen className="mx-auto text-blue-700" /><p>Lessons</p></div>
            <div><Headphones className="mx-auto text-cyan-600" /><p>Practice</p></div>
            <div><Star className="mx-auto text-amber-400" /><p>Progress</p></div>
            <div><Trophy className="mx-auto text-amber-500" /><p>Goals</p></div>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-3">
          {[
            ["welcome", "Welcome"], ["home", "Home"], ["lesson", "Vocabulary"], ["practice", "Pronunciation"], ["quiz", "Quiz"], ["progress", "Progress"]
          ].map(([id, label]) => (
            <button key={id} onClick={() => setScreen(id)} className={`px-5 py-2 rounded-full font-semibold ${screen === id ? "bg-cyan-600 text-white" : "bg-white border border-slate-200 text-slate-600"}`}>{label}</button>
          ))}
        </div>

        {screen === "welcome" && <Welcome />}
        {screen === "home" && <HomeScreen />}
        {screen === "lesson" && <LessonScreen />}
        {screen === "practice" && <PracticeScreen />}
        {screen === "quiz" && <QuizScreen />}
        {screen === "progress" && <ProgressScreen />}

        <div className="mt-8 bg-white border border-slate-100 rounded-3xl p-5 text-center text-slate-600 shadow-sm">
          <p><b>KazLearn MVP Prototype:</b> login, home page, vocabulary lessons, pronunciation practice, quizzes, progress tracking, and achievements.</p>
        </div>
      </div>
    </div>
  );
}
