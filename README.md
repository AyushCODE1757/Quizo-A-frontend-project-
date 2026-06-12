# 🧠 Ultimate React Quiz App

<div align="center">
  <img src="./public/logo.png" alt="Quiz App Logo" width="130px" height="130px" style="border-radius: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.3);" />
  
  <h3>An advanced, high-performance React application showcasing production-grade state management, event cycle synchronization, and visual UX polish.</h3>

  [![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)](https://react.dev)
  [![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
  [![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://javascript.info)
</div>

---

## 🚀 Project Overview

This Quiz App is not just a simple multiple-choice game—it is a study in **React Lifecycle Management and UI Performance Optimization**. The core challenge of this project was engineering a highly interactive user experience containing animated elements (a smooth 100ms-tick progress bar, visual status feedback, and automatic skipping) while avoiding redundant component updates and UI state-shifting bugs.

### Key Architectural Highlights
*   **Dual-Timer Engine:** Separates interval-based visual updates from timeout-based application state transitions using isolated `useEffect` hooks.
*   **Optimized Rendering:** Eliminates visual choice scrambling on ticking updates by isolating heavy array shuffles with `useMemo`.
*   **Stable Event Bindings:** Preserves reference identity for state updates across recursive timeouts using `useCallback`.
*   **Responsive Styling & Smooth FX:** Premium dark mode styling utilizing custom CSS progress bar webkit states and micro-interactions.

---

## 🎨 System Architecture & Hook Data Flow

The following diagram illustrates how state coordinates between components, and where React's advanced optimization hooks hook in:

![React Architecture and Hooks Flow](./public/readme-assets/architecture.svg)

---

## 🧪 Advanced React Concepts Explained

To make the application robust and performant, several advanced React patterns were implemented. Below is the technical breakdown of the problems faced and how they were solved.

---

### 1. The Dynamic Progress Bar & Double `useEffect` Lifecycle
**Files Referenced:** [QuestionTimer.jsx](file:///c:/Users/aayus/OneDrive/Documents/WEBDEV/react-2.0/Projects/quiz-app/src/components/QuestionTimer.jsx)

#### The Problem:
We needed a timer that does two things simultaneously:
1. Triggers an answer-skipping event after exactly **10 seconds**.
2. Updates a visual progress bar smoothly **every 100 milliseconds** (decrements progress).

If we implemented both inside a single `useEffect`, the interval update (running every 100ms) would continuously trigger state updates, causing the effect to re-run. This would destroy and recreate the `setTimeout` repeatedly, resetting the actual 10-second skip timer and breaking the application logic.

#### The Solution:
We **decoupled the triggers** into two completely isolated `useEffect` hooks, each responsible for exactly one side effect.

```javascript
// 1. Timeout Effect: Handles the core application state transition
useEffect(() => {
    const timer = setTimeout(onTimeOut, timeout);
    return () => {
        clearTimeout(timer); // Cleanup: prevents firing on early manual answers
    };
}, [timeout, onTimeOut]);

// 2. Interval Effect: Handles visual-only updates
useEffect(() => {
    const interval = setInterval(() => {
        setRemainingTime(prevRemainingTime => prevRemainingTime - 100);
    }, 100);
    return () => {
        clearInterval(interval); // Cleanup: prevents active intervals on unmount
    };
}, []);
```

#### The Visual Lifecycle:
![Timer useEffect Lifecycle](./public/readme-assets/timer-flow.svg)

> [!IMPORTANT]
> **Why cleanups are mandatory:** If a user selects an answer manually before the 10-second limit, the `QuestionTimer` is unmounted. Without `clearTimeout(timer)` and `clearInterval(interval)` returning in the cleanup functions, the background threads would continue running, leading to memory leaks and triggering duplicate state transitions on subsequent questions.

---

### 2. Eliminating Visual UI Shifting with `useMemo`
**Files Referenced:** [Quiz.jsx](file:///c:/Users/aayus/OneDrive/Documents/WEBDEV/react-2.0/Projects/quiz-app/src/components/Quiz.jsx)

#### The Problem:
Every quiz question has an array of possible answers. To make the quiz engaging, the answers must be randomized (shuffled) when presented to the user:
```javascript
const answers = [...QUESTIONS[activeQuestionIndex].answers];
answers.sort(() => Math.random() - 0.5);
```
However, standard React components re-render when state changes. During answer selection, the application transitions through three distinct `answerState` values: `""` (idle) $\rightarrow$ `"answered"` (yellow) $\rightarrow$ `"correct"`/`"wrong"` (green/red) $\rightarrow$ `""` (next question). 

If the shuffling code runs raw inside the component body, **every state update would trigger a new shuffle**. The user would click an option, and the options would immediately scramble and jump positions while evaluating.

#### The Solution:
We cached the shuffled array using `useMemo`, binding its evaluation strictly to `activeQuestionIndex`.

```javascript
const shuffledAnswers = useMemo(() => {
    const answers = [...QUESTIONS[activeQuestionIndex].answers];
    answers.sort(() => Math.random() - 0.5);
    return answers;
}, [activeQuestionIndex]);
```

> [!TIP]
> By checking `activeQuestionIndex` as a dependency, `useMemo` ensures that sorting runs **exactly once per new question**. Ticking the timer or changing intermediate feedback states will re-render components, but will bypass this shuffle calculation entirely, guaranteeing visual stability.

---

### 3. Preserving Callback Identity with `useCallback`
**Files Referenced:** [Quiz.jsx](file:///c:/Users/aayus/OneDrive/Documents/WEBDEV/react-2.0/Projects/quiz-app/src/components/Quiz.jsx)

#### The Problem:
The `QuestionTimer` child component takes an `onTimeOut` prop. In `Quiz.jsx`, we pass `handleSkipAnswer` as this callback. 
However, functions in React are recreated on every render. If `Quiz` re-renders, a fresh instance of `handleSkipAnswer` is generated. Since `onTimeOut` is listed as a dependency in `QuestionTimer`'s `useEffect`, this fresh function instance would trigger the effect to run again, constantly resetting the timer on every tick!

#### The Solution:
We wrap the handlers in `useCallback` to ensure they maintain the exact same reference location in memory between renders.

```javascript
const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedAnswer) {
    setAnswerState('answered');
    setUserAnswers(prevUserAnswers => [...prevUserAnswers, selectedAnswer]);

    setTimeout(() => {
        if (selectedAnswer === QUESTIONS[userAnswers.length].answers[0]) {
            setAnswerState('correct');
        } else {
            setAnswerState('wrong');
        }
        
        setTimeout(() => {
            setAnswerState('');
        }, 1000);
    }, 1000);
}, [userAnswers.length]); 

const handleSkipAnswer = useCallback(() => {
    handleSelectAnswer(null);
}, [handleSelectAnswer]);
```

---

## ⚡ Premium UI/UX Details

### Glowing Progress Bar (Tailwind Webkit Styling)
To achieve a modern dashboard look, the native HTML5 `<progress>` element was heavily customized. To bypass standard browser visual overrides, custom Webkit pseudo-classes were injected directly via Tailwind utilities:

```html
<progress 
    value={remainingTime} 
    max={timeout} 
    className="w-full h-1 block rounded-full mb-6 shadow-[0_0_10px_rgba(255,255,255,0.4)] transition-all appearance-none bg-zinc-950 
               [&::-webkit-progress-bar]:bg-zinc-950 [&::-webkit-progress-bar]:rounded-full 
               [&::-webkit-progress-value]:bg-white [&::-webkit-progress-value]:rounded-full 
               [&::-moz-progress-bar]:bg-white [&::-moz-progress-bar]:rounded-full"
/>
```
This gives the progress bar a subtle, neon-white glow and rounds the active progress tips smoothly as they shrink.

### Evaluation Feedback States
Interactive elements react in real-time to selections:
*   **Idle:** Neutral border with scale micro-hover (`hover:shadow-[0_0_10px_rgba(255,255,255,0.5)]`).
*   **Answered:** Subtle glowing amber border (`shadow-[0_0_15px_rgba(250,204,21,0.4)]`).
*   **Correct:** Pulse-animated green drop shadow (`shadow-[0_0_20px_rgba(74,222,128,0.6)] animate-pulse`).
*   **Wrong:** Neon red shadow highlighting incorrect selection (`shadow-[0_0_20px_rgba(239,68,68,0.6)]`).

---

## 📊 Results Summary Dashboard
**Files Referenced:** [Summary.jsx](file:///c:/Users/aayus/OneDrive/Documents/WEBDEV/react-2.0/Projects/quiz-app/src/components/Summary.jsx)

When the quiz completes, the user is presented with a performance report. It includes:
*   **Dynamic Splits:** Displays skipped, correct, and wrong answer percentages calculated with division-by-zero safeguards (`totalAnswersCount || 1`).
*   **Scrollable Log:** Displays a scrollable timeline of questions, showing the question text, correct responses, and color-coded status badges for quick evaluation.

---

## 🛠️ Local Development Setup

To run this application locally, ensure you have [Node.js](https://nodejs.org) installed, then execute:

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/your-username/react-quiz-app.git
    cd react-quiz-app
    ```
2.  **Install Dependencies:**
    ```bash
    npm install
    ```
3.  **Start Development Server:**
    ```bash
    npm run dev
    ```
4.  **Build Production Bundle:**
    ```bash
    npm run build
    ```

---

<div align="center">
  <sub>Built with ❤️ as part of a deep dive into React Hook Lifecycles and Visual Optimizations.</sub>
</div>
