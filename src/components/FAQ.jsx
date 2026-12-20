import { useState } from "react";

const FAQItem = ({ question, answer }) => {
  const [show, setShow] = useState(false);

  return (
    <div className="border border-gray-300 rounded-md mb-3">
      <div
        onClick={() => setShow(!show)}
        className="flex justify-between items-center p-4 cursor-pointer"
      >
        <h2 className="font-semibold">{question}</h2>

        <span className="text-xl">{show ? "-" : "+"}</span>
      </div>

      {show && <p className="px-4 pb-4 text-gray-600">{answer}</p>}
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "What is React?",
      answer: "React is a JavaScript library used to build user interfaces.",
    },
    {
      question: "What is JSX?",
      answer:
        "JSX is a syntax extension for JavaScript that allows us to write HTML-like code in React.",
    },
    {
      question: "What is useState?",
      answer:
        "useState is a React Hook used to manage state in functional components.",
    },
    {
      question: "What are Props?",
      answer:
        "Props are used to pass data from one component to another component.",
    },
    {
      question: "What is Tailwind CSS?",
      answer:
        "Tailwind CSS is a utility-first CSS framework used to style websites.",
    },
  ];

  return (
    <div className="min-h-screen flex justify-center items-center p-5">
      <div className="w-full max-w-2xl border border-gray-300 rounded-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          Frequently Asked Questions
        </h1>

        {faqs.map((item, index) => (
          <FAQItem key={index} question={item.question} answer={item.answer} />
        ))}
      </div>
    </div>
  );
};

export default FAQ;
