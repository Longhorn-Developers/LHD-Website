"use client";
import "../../_styles/applicationStyles.css";
import { Question, questions } from "../../_data/applicationQuestions";
import { useState, useRef, Dispatch, SetStateAction } from "react";

interface QuestionBlockProps {
  tab: string;
  setResponses: Dispatch<SetStateAction<Record<number, string>>>;
}

// A component that contains all of the questions of a certain tab.
export default function QuestionBlock({tab, setResponses} : QuestionBlockProps) {
    return (
        <div className="lg:w-200 w-[90%] flex flex-col gap-10">
        {questions.filter((question: Question) => question.role == tab)
            .map((question: Question) => (
                <ApplicationQuestion question={question} key={question.ID} setResponses={setResponses}/>
        ))}
        </div>
    )
} 

interface QuestionProps {
  question: Question;
  setResponses: Dispatch<SetStateAction<Record<number, string>>>;
}

// Holds one question. Contains the description and word limit, and also enforces that word limit.
export function ApplicationQuestion({question, setResponses} : QuestionProps) {

    const [response, setResponse] = useState('');

    const updateResponse = (text: string) => {
        if (!question.wordLimit || getLength(text) <= question.wordLimit) {
            setResponses((prev) => ({
                ...prev,
                [question.ID]: text,
            }));
            setResponse(text);
        }
    }

    const getLength = (text: string) => {
        const trimmed = text.trim();
        if (!trimmed) return 0;
        return trimmed.split(/\s+/).length;
    }

    return (
        <div className="text-left">
            <p className="pb-2 text-lg">{question.description}
                {question.required && 
                    <span className="text-theme-red pl-0.5">
                        *
                    </span>
                }
            </p>
            <textarea
                value={response}
                onChange={(e) => updateResponse(e.target.value)}
                placeholder="Type your response here..."
                className="question-area"
            />
            {question.wordLimit && 
                <p className="text-right text-theme-muted text-sm">Words Remaining: {question.wordLimit - getLength(response)}/{question.wordLimit}</p>
            }
        </div>
    );

}