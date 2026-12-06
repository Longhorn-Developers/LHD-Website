import "../../_styles/applicationStyles.css";

export default function BracketContainer({children}: {children : React.ReactNode}) {
    return (
        <div className="flex flex-row mb-5">
            <span className="bracket-left"></span>
            <div className="py-7 px-2">
                {children}
            </div>
            <span className="bracket-right"></span>
        </div>
    )
}