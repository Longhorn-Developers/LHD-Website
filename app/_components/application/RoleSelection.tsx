"use client";
import "../../_styles/applicationStyles.css";
import { menus, menuColors, selectableRoles } from "../../_data/applicationQuestions";
import { useState, useRef, Dispatch, SetStateAction } from "react";
import { CodeXml, Palette, Lightbulb, LucideIcon } from 'lucide-react';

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
        "design": "!before:bg-ut-teal",
        "product": "!before:bg-ut-green",
    }

    const icons: Record<string, LucideIcon> = {
        "tech": CodeXml,
        "design": Palette,
        "product": Lightbulb,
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
                className="w-fit outline-0 flex md:flex-row flex-col gap-7"
                ref={containerRef}
            >
                {selectableRoles.map((role, index) => (
                    <label key={role} className={`role-container ${beforeBackgroundColors[role]}`}
                    >
                        <input type="checkbox" key={role} value={role} 
                        onChange={handleReadCheckboxes} className="role-input"
                        />
                        <RoleIcon icon={icons[role]} />
                        <p>{ role.charAt(0).toUpperCase() + role.slice(1) }</p>
                    </label>
                ))}
            </div>
        </div>
    );
}

function RoleIcon({icon} : {icon: LucideIcon}) {
    const Icon = icon ?? CodeXml;
    return <Icon className="size-20" />
}