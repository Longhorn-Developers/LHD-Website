"use client";
import "../../_styles/applicationStyles.css";

export default function ApplicationLogin() {
    return (
        <div className="portal-body 2xl:mt-25!">
            <div className="bg-stone-200 h-100 w-[40%] rounded-xl flex flex-col gap-6 p-10 items-center">
                <div className="w-full">
                    <p className="pb-1">Email</p>
                    <input type="text" className="login-input" />
                </div>

                <div className="w-full">
                    <p className="pb-1">Password</p>
                    <input type="password" className="login-input" />
                </div>

                <button className="bg-ut-burntorange h-10 w-30 rounded-xl text-gray-100 hover:scale-105 transition-ease-in-out duration-400">
                    Login 
                </button>

                <p className="login-divider">OR</p>
                {/* Need to integrate Google/GitHub login services */}
            </div>
        </div>
    )
}