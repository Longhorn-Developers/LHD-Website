"use client";
import "../../_styles/applicationStyles.css";
import { menus, menuColors } from "../../_data/applicationQuestions";
import { useState, useRef, Dispatch, SetStateAction } from "react";

export interface RoleProps {
  roles: string[];
  setRoles: Dispatch<SetStateAction<string[]>>;
}

// A component that allows for the selection of roles, and therefore applications that
// must be completed by the applicant.
export default function RoleSelection({roles, setRoles} : RoleProps) {

    const containerRef = useRef<HTMLDivElement>(null);

    const beforeBackgroundColors: Record<string, string> = {
        "general": "!before:ut-burntorange",
        "tech": "!before:bg-ut-orange",
        "design": "!before:bg-ut-blue",
        "product": "!before:bg-ut-green",
    }

    const handleReadCheckboxes = () => {
        if (!containerRef.current) {
            return;
        }

        const checkboxes = containerRef.current.querySelectorAll<HTMLInputElement>(
            'input[type="checkbox"]'
        );
        
        const checked: string[] = [];
        checkboxes.forEach((checkbox) => {
            if (checkbox.checked) {
                checked.push(checkbox.value);
            }
        });

        setRoles(checked);
    };


    return (
        <div className="flex flex-col justify-center items-center gap-2">
            <label htmlFor="teamSelect" className="font-bold text-lg">Select the roles you'd like to apply for:</label>
            <div
                id="teamSelect"
                className="w-fit outline-0 flex flex-row gap-7"
                ref={containerRef}
            >
                {Object.entries(menus).slice(1).map(([id, label]) => (
                    <label key={id} className={`role-container ${beforeBackgroundColors[id]}`}
                    >
                        <input type="checkbox" key={id} value={id} 
                        onChange={handleReadCheckboxes} className="role-input"
                        />
                        <p>{label.split(" ")[0]}</p>
                    </label>
                ))}
            </div>
        </div>
    );
}