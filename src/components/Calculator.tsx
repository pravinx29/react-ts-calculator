import { useState } from "react";

export default function Calculator() {
    const [display, setDisplay] = useState("0");
    const [prev, setPrev] = useState<string | null>(null);
    const [op, setOp] = useState<string | null>(null);
    const [resetNext, setResetNext] = useState(false);

    const inputDigit = (d: string) => {
        setDisplay((cur) => {
            if (resetNext) {
                setResetNext(false);
                return d === "." ? "0." : d;
            }
            if (cur === "0" && d !== ".") return d;
            if (d === "." && cur.includes(".")) return cur;
            return cur + d;
        });
    };

    const applyOp = (operator: string) => {
        if (op && prev !== null && !resetNext) {
            const a = parseFloat(prev);
            const b = parseFloat(display);
            let r = 0;
            switch (op) {
                case "+": r = a + b; break;
                case "-": r = a - b; break;
                case "*": r = a * b; break;
                case "/": r = b === 0 ? NaN : a / b; break;
            }
            setDisplay(String(r));
            setPrev(String(r));
        } else {
            setPrev(display);
        }
        setOp(operator);
        setResetNext(true);
    };

    const equals = () => {
        if (!op || prev === null) return;
        const a = parseFloat(prev);
        const b = parseFloat(display);
        let r = 0;
        switch (op) {
            case "+": r = a + b; break;
            case "-": r = a - b; break;
            case "*": r = a * b; break;
            case "/": r = b === 0 ? NaN : a / b; break;
        }
        setDisplay(String(r));
        setPrev(null);
        setOp(null);
        setResetNext(true);
    };

    const handleButton = (k: string) => {
        const key = k === "×" ? "*" : k === "÷" ? "/" : k;

        if ("0123456789".includes(key)) inputDigit(key);
        else if (key === ".") inputDigit(".");
        else if (["+", "-", "*", "/"].includes(key)) applyOp(key);
        else if (key === "=") equals();
        else if (key === "C") {
            setDisplay("0");
            setPrev(null);
            setOp(null);
            setResetNext(false);
        } else if (key === "±") {
            setDisplay(String(-parseFloat(display)));
        } else if (key === "%") {
            setDisplay(String(parseFloat(display) / 100));
        }
    };


    const keys = ["C", "±", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "="];

    return (
        <div className="w-80 bg-gray-900 text-white p-6 rounded-2xl shadow-xl select-none">

            {/* Display */}
            <div className="bg-gray-800 rounded-xl p-4 text-right mb-6">
                {/* Small preview line */}
                <div className="text-gray-400 text-sm h-5">
                    {prev && op ? `${prev} ${op}` : ""}
                </div>

                {/* Main display */}
                <div className="text-4xl font-light text-white">
                    {display}
                </div>
            </div>

            {/* Buttons Grid */}
            <div className="grid grid-cols-4 gap-4">
                {keys.map((k) => (
                    <button
                        key={k}
                        onClick={() => handleButton(k)}
                        className={`
    py-4 text-xl rounded-xl 
    ${["+", "-", "*", "/", "="].includes(k)
                                ? "bg-orange-500 hover:bg-orange-600 text-black"
                                : "bg-white hover:bg-gray-200 text-black"}
    ${k === "0" ? "col-span-2" : ""}
  `}
                    >
                        {k}
                    </button>

                ))}
            </div>
        </div>
    );
}
