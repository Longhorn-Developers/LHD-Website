"use client";
import "../_styles/applicationStyles.css";
import { menus, questions } from "../_data/applicationQuestions";
import { useState, Dispatch, SetStateAction, Activity, useEffect } from "react";
import Image from 'next/image';
import TeamSelection from "../_components/application/TeamSelection";
import RoleSelection from "../_components/application/RoleSelection";
import QuestionBlock from "../_components/application/QuestionBlock";
import TabSelection from "../_components/application/TabSelection";
import BracketContainer from "../_components/application/BracketContainer";

export default function ApplicationPortal() {

    const [tab, setTab] = useState("general");
    const [roles, setRoles] = useState<string[]>([]);
    const [teams, setTeams] = useState<string[][]>([[], [], []]);
    const [responses, setResponses] = useState<Record<number, string>>({});
    const availableTeams = Object.keys(menus).slice(1);

    useEffect(() => {
        initializeResponses();
    }, []);

    const initializeResponses = () => {
        for (const question of questions) {
            responses[question.ID] = "";
        }
    }

    const createTeamSetter = (rowIndex: number): React.Dispatch<React.SetStateAction<string[]>> => {
        return (valueOrUpdater) => {
            setTeams((prevTeams) =>
                prevTeams.map((row, idx) => {
                if (idx !== rowIndex) return row;
                
                return typeof valueOrUpdater === 'function'
                    ? valueOrUpdater(row)
                    : valueOrUpdater;
                })
            );
        };
    };

    return (
        <div className="portal-body 2xl:mt-25!">
            <LHDGraphic />
            <TabSelection tab={tab} setTab={setTab} roles={roles} />
            <Activity mode={tab === "general" ? 'visible' : 'hidden'}>
                <GeneralBlock roles={roles} setRoles={setRoles} setResponses={setResponses}/>
            </Activity>
            {availableTeams.map((team, index) => (
                <Activity mode={tab === team ? 'visible' : 'hidden'} key={team} >
                    <RoleApplicationBlock teams={teams[index]} setTeams={createTeamSetter(index)} tab={team} setResponses={setResponses}/>
                </Activity>
            ))}
        </div>
    )
}

interface RoleProps {
  roles: string[];
  setRoles: Dispatch<SetStateAction<string[]>>;
  setResponses: Dispatch<SetStateAction<Record<number, string>>>;
}

function GeneralBlock({roles, setRoles, setResponses}: RoleProps) {
    return (
        <>
            <BracketContainer>
                <RoleSelection roles={roles} setRoles={setRoles} />
            </BracketContainer>
            <QuestionBlock tab="general" setResponses={setResponses}/>
        </>
    )
}

interface RoleApplicationProps {
    teams: string[];
    setTeams: Dispatch<SetStateAction<string[]>>;
    tab: string;
    setResponses: Dispatch<SetStateAction<Record<number, string>>>;
}

function RoleApplicationBlock({teams, setTeams, tab, setResponses}: RoleApplicationProps) {
    return (
        <>
            <BracketContainer>
                <TeamSelection teams={teams} setTeams={setTeams} />
            </BracketContainer>
            <QuestionBlock tab={tab} setResponses={setResponses} />
        </>
    )
}

function LHDGraphic() {
    return (
        <div className="lhd-header mb-7 2xl:text-left!">
            <Image src="/lhdlogo.png" width="100" height="100" alt="LHD Logo"
            className="rounded-xl max-2xl:size-20" />
            <p className="font-[--font-display] text-5xl 2xl:text-5xl mt-3">Longhorn Developers Application</p>
        </div>
    )
}