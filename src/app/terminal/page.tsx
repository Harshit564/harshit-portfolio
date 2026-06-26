"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Terminal } from "lucide-react";

interface LogLine {
  text: string;
  type: "input" | "output" | "error" | "info";
}

export default function TerminalPage() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<LogLine[]>([
    { text: "System Initialized. Welcome to Harshit's Terminal. v2.0.0", type: "info" },
    { text: "Type 'help' to view available operations.", type: "info" },
  ]);
  const [matrixActive, setMatrixActive] = useState(false);
  const [gameActive, setGameActive] = useState(false);
  const router = useRouter();

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null);
  const gameCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [gameActive, matrixActive]);

  // Matrix Code Rain Effect
  useEffect(() => {
    if (!matrixActive || !matrixCanvasRef.current) return;

    const canvas = matrixCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890";
    const alphabet = katakana.split("");

    const fontSize = 16;
    const columns = canvas.width / fontSize;

    const rainDrops: number[] = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1;
    }

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#4F7CFF"; // Electric blue rain
      ctx.font = fontSize + "px monospace";

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    const interval = setInterval(draw, 30);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, [matrixActive]);

  // Retro Canvas Pong Game
  useEffect(() => {
    if (!gameActive || !gameCanvasRef.current) return;

    const canvas = gameCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 600;
    canvas.height = 300;

    let ballX = canvas.width / 2;
    let ballY = canvas.height / 2;
    let ballSpeedX = 4;
    let ballSpeedY = 4;
    const ballRadius = 6;

    let paddle1Y = canvas.height / 2 - 25;
    let paddle2Y = canvas.height / 2 - 25;
    const paddleHeight = 50;
    const paddleWidth = 8;
    const paddleSpeed = 5;

    let score1 = 0;
    let score2 = 0;

    // Keys mapping
    const keys: { [key: string]: boolean } = {};
    const handleKeyDown = (e: KeyboardEvent) => { keys[e.key] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keys[e.key] = false; };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    const resetBall = () => {
      ballX = canvas.width / 2;
      ballY = canvas.height / 2;
      ballSpeedX = -ballSpeedX;
    };

    const update = () => {
      // User Paddle Controls (W and S)
      if (keys["w"] || keys["W"]) paddle1Y = Math.max(0, paddle1Y - paddleSpeed);
      if (keys["s"] || keys["S"]) paddle1Y = Math.min(canvas.height - paddleHeight, paddle1Y + paddleSpeed);

      // Simple AI Opponent
      const paddle2Center = paddle2Y + paddleHeight / 2;
      if (paddle2Center < ballY - 10) {
        paddle2Y = Math.min(canvas.height - paddleHeight, paddle2Y + paddleSpeed - 1.5);
      } else if (paddle2Center > ballY + 10) {
        paddle2Y = Math.max(0, paddle2Y - paddleSpeed + 1.5);
      }

      // Ball Physics
      ballX += ballSpeedX;
      ballY += ballSpeedY;

      // Wall Bounce (Top/Bottom)
      if (ballY - ballRadius < 0 || ballY + ballRadius > canvas.height) {
        ballSpeedY = -ballSpeedY;
      }

      // Paddle Collisions
      if (ballX - ballRadius < paddleWidth + 10) {
        if (ballY > paddle1Y && ballY < paddle1Y + paddleHeight) {
          ballSpeedX = -ballSpeedX;
        } else if (ballX < 0) {
          score2++;
          resetBall();
        }
      }

      if (ballX + ballRadius > canvas.width - paddleWidth - 10) {
        if (ballY > paddle2Y && ballY < paddle2Y + paddleHeight) {
          ballSpeedX = -ballSpeedX;
        } else if (ballX > canvas.width) {
          score1++;
          resetBall();
        }
      }
    };

    const draw = () => {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Center dash line
      ctx.strokeStyle = "rgba(79, 124, 255, 0.2)";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 0);
      ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.stroke();
      ctx.setLineDash([]);

      // Scores
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.font = "20px monospace";
      ctx.fillText(score1.toString(), canvas.width / 2 - 40, 30);
      ctx.fillText(score2.toString(), canvas.width / 2 + 30, 30);

      // Paddles
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(10, paddle1Y, paddleWidth, paddleHeight);
      ctx.fillStyle = "#4F7CFF";
      ctx.fillRect(canvas.width - paddleWidth - 10, paddle2Y, paddleWidth, paddleHeight);

      // Ball
      ctx.fillStyle = "#4F7CFF";
      ctx.beginPath();
      ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
      ctx.fill();
    };

    let animationFrameId: number;
    const gameLoop = () => {
      update();
      draw();
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameActive]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { text: `harshit@portfolio:~$ ${input}`, type: "input" as const }];

    switch (cmd) {
      case "help":
        newHistory.push({
          text: "Available commands:\n  about     - Core details about Harshit\n  skills    - List core competencies\n  contact   - Display availability details\n  matrix    - Toggle code-rain console saver\n  game      - Play retro Pong (W/S controls)\n  clear     - Wipe historical logs\n  exit      - Return to main interface",
          type: "output",
        });
        break;
      case "about":
        newHistory.push({
          text: "Harshit Singh - Senior Software Engineer & Performance Architect at Samsung R&D.\nBuilding voice assistants (Bixby), optimizing low-level WearOS battery drain loops, and executing high-concurrency systems.",
          type: "output",
        });
        break;
      case "skills":
        newHistory.push({
          text: "Core Skills:\n  • Platforms: Android (Core/AOSP), WearOS\n  • Languages: Kotlin, C++ (NDK), Java, Python\n  • Specialities: Concurrency (Coroutines), Performance Tracing, ML\n  • Cloud: AWS, Docker, Firebase",
          type: "output",
        });
        break;
      case "contact":
        newHistory.push({
          text: "Opportunities: Available for Senior Android Engineer, SDE-2, Platform Engineer, AI Engineer.\nLocation: Bangalore, India.\nEmail: connect@harshitsingh.dev",
          type: "output",
        });
        break;
      case "matrix":
        setMatrixActive(true);
        newHistory.push({ text: "Entering Matrix rain. Press ESC to return.", type: "info" });
        break;
      case "game":
        setGameActive(true);
        newHistory.push({ text: "Launching Retro Pong. Use W/S keys to slide your paddle. Click console to exit.", type: "info" });
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "exit":
        router.push("/");
        return;
      default:
        newHistory.push({ text: `Unknown operation command: '${cmd}'. Type 'help' for options.`, type: "error" });
    }

    setHistory(newHistory);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-black text-emerald-400 font-mono text-sm leading-relaxed p-6 pt-24 scanlines relative overflow-hidden flex flex-col justify-between">
      
      {/* Matrix Overlay */}
      {matrixActive && (
        <div 
          className="fixed inset-0 z-50 bg-black cursor-pointer"
          onClick={() => setMatrixActive(false)}
        >
          <canvas ref={matrixCanvasRef} className="w-full h-full" />
          <div className="absolute top-6 left-6 text-white font-mono text-xs uppercase bg-black/60 px-3 py-1 rounded border border-white/20">
            Click screen to return to console
          </div>
        </div>
      )}

      {/* Game overlay */}
      {gameActive && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center gap-6 cursor-pointer"
          onClick={() => setGameActive(false)}
        >
          <div className="border border-primary/40 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(79,124,255,0.2)] bg-black" onClick={(e) => e.stopPropagation()}>
            <canvas ref={gameCanvasRef} />
          </div>
          <div className="text-white font-mono text-xs uppercase bg-black/60 px-4 py-2 rounded border border-white/20">
            Press W / S to control left paddle. Click background to return.
          </div>
        </div>
      )}

      <div className="max-w-4xl w-full mx-auto flex-grow flex flex-col justify-between space-y-8 bg-[#030303]/90 border border-emerald-900/30 p-6 rounded-2xl shadow-[0_0_40px_rgba(16,185,129,0.05)]">
        
        {/* Terminal Header */}
        <div className="flex justify-between items-center border-b border-emerald-900/20 pb-4">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-500" />
            <span className="font-bold uppercase tracking-wider text-xs">Developer Shell</span>
          </div>
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-white transition duration-300 font-sans">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Portfolio</span>
          </Link>
        </div>

        {/* Console Logger */}
        <div className="flex-grow overflow-y-auto max-h-[450px] pr-2 space-y-2 whitespace-pre-wrap select-text">
          {history.map((line, idx) => (
            <div 
              key={idx} 
              className={
                line.type === "input" ? "text-white" :
                line.type === "error" ? "text-red-500 font-bold" :
                line.type === "info" ? "text-primary" : 
                "text-emerald-400"
              }
            >
              {line.text}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleCommand} className="flex items-center gap-2 border-t border-emerald-900/20 pt-4">
          <span className="text-white shrink-0">harshit@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent text-white outline-none border-none caret-emerald-500"
            autoFocus
          />
        </form>

      </div>
    </div>
  );
}
