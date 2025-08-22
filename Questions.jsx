
import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  { question: "What is Amrutam?", answer: "Amrutam is a healthcare platform that connects doctors and patients." },
  { question: "How does Amrutam help me grow as a practitioner?", answer: "It provides tools, visibility, and a network to reach more patients." },
  { question: "How do I become a part of Amrutam Doctor?", answer: "You can register on the app/website and complete your KYC." },
  { question: "What is Amrutam Global as a platform?", answer: "It connects practitioners with global opportunities and resources." },
  { question: "What documents do I need to provide?", answer: "You’ll need identity proof, certifications, and basic KYC documents." },
  { question: "Is there a fee to join Amrutam?", answer: "Currently, joining Amrutam is free for practitioners." },
];

export default function Questions() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-yellow-50 py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-[40px] font-bold text-[#33643F] text-center mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-[#4C4C4C] font-normal text-center text-[20px] mb-6">
          Find quick answers to common questions to help you navigate the app and its features easily.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-300 pb-4 cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[20px] font-medium text-[#666666]">{faq.question}</h3>
                <span className="text-[#666666]">
                  {openIndex === index ? <FiMinus size={20} /> : <FiPlus size={20} />}
                </span>
              </div>
              {openIndex === index && (
                <p className="mt-2 text-gray-600">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6">
          <button className="bg-[#3A643C] text-white px-[36px] py-[12px] rounded-md">
            See More
          </button>
        </div>
      </div>
    </section>
  );
}
