import { useEffect, useRef, useState } from "react";

/* ------------------ CONFIG ------------------ */
const PREDEFINED_WINNERS = [
    { username: "Winner No. 1🎉", handle: "@shani_gupta357", comment: "Bharat mobiles sardhana ❤️🔥" },
    { username: "Winner No. 2🎉", handle: "@ansa.riboy9057", comment: "Bharat mobile sardhana" },
    { username: "Winner No. 3🎉", handle: "@afzalansari026", comment: "Bharat mobile sardhana ❤️" },
    { username: "Winner No. 4🎉", handle: "@uvesh_khan_72", comment: "Bharat mobile Sardhana" },
    { username: "Winner No. 5🎉", handle: "@itx_shajeb_", comment: "Bharat mobile" },
    { username: "Winner No. 6🎉", handle: "@the_juned_002", comment: "Bharat mobile sardhana ❤️" },
    { username: "Winner No. 7🎉", handle: "@rajput_150193", comment: "Bharat mobile Sardhana" },
    { username: "Winner No. 8🎉", handle: "@tx_jishan_gx", comment: "Bharat mobile sardhana ❤️" },
    { username: "Winner No. 9🎉", handle: "@afzal.ansari8249s7iue", comment: "Bharat mobile sardhana " },
    { username: "Winner No. 10🎉", handle: "@javed__ansari__007_", comment: "Bharat mobile sardhana" },
    // { username: "Winner No. 11🎉", handle: "@its_paarth_vibes", comment: "Bharat mobile" },
    // { username: "Winner No. 12🎉", handle: "@annu.3861454", comment: "Bharat mobile" },
    // { username: "Winner No. 13🎉", handle: "@urash_rajput", comment: "📱📱" },
    // { username: "Winner No. 14🎉", handle: "@uvesh_khan_72", comment: "Bharat Mobile 🌹" },
    // { username: "Winner No. 15🎉", handle: "@sali_msafe", comment: "❤️" },
    // { username: "Winner No. 16🎉", handle: "@its_sahil.7468", comment: "Bharat mobile" },
    // { username: "Winner No. 17🎉", handle: "@krishn_kumar__official_sitapur", comment: "Bharat mobile 📱🌹" },
    // { username: "Winner No. 18🎉", handle: "@rihan_ans_7", comment: "Bharat mobile 📱" },
    // { username: "Winner No. 19🎉", handle: "@monukhan2049", comment: "Bharat mobile🎁" },
    // { username: "Winner No. 20🎉", handle: "@fx_jishan_gx", comment: "❤️" }
    // add more...
];

// tune loading & slot
const LOADING_MS = 1400;
const SLOT_SPEED_MS = 70;
const LS_INDEX_KEY = "cp_predefined_index_giveaway_2025_01";

/* ------------------ helpers ------------------ */
function formatTimestamp() {
    return new Date().toLocaleString();
}

function makeFakeHandles(baseHandles = [], count = 80) {
    const prefixes = ["user", "guest", "win", "fan", "vip", "mt", "pro", "xyz"];
    const suffix = ["_01", "_x", "99", "_official", "_00", "007", "now"];
    const arr = [];
    baseHandles.forEach((h) => {
        if (h && typeof h === "string") arr.push(h);
    });
    while (arr.length < count) {
        const p = prefixes[Math.floor(Math.random() * prefixes.length)];
        const s = suffix[Math.floor(Math.random() * suffix.length)];
        const num = Math.floor(10 + Math.random() * 990);
        arr.push(`@${p}${num}${s}`);
    }
    return arr;
}

/* ------------------ Confetti (canvas) ------------------ */
function useConfettiCanvas() {
    const canvasRef = useRef(null);
    const animRef = useRef(null);
    const particlesRef = useRef([]);
    const startTimeRef = useRef(0);

    // initialize canvas sizing
    const resize = () => {
        const c = canvasRef.current;
        if (!c) return;
        const dpr = window.devicePixelRatio || 1;
        const rect = c.getBoundingClientRect();
        c.width = Math.floor(rect.width * dpr);
        c.height = Math.floor(rect.height * dpr);
        c.style.width = rect.width + "px";
        c.style.height = rect.height + "px";
        const ctx = c.getContext("2d");
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    useEffect(() => {
        const onResize = () => resize();
        window.addEventListener("resize", onResize);
        resize();
        return () => {
            window.removeEventListener("resize", onResize);
            stop();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function launch(x = null, y = null, count = 80) {
        const c = canvasRef.current;
        if (!c) return;
        const rect = c.getBoundingClientRect();
        const centerX = x === null ? rect.width / 2 : x;
        const centerY = y === null ? rect.height / 3 : y;

        const colors = [
            "#ff4d4f", "#ffb84d", "#ffd24a", "#7efcff",
            "#7ad1ff", "#9b8cff", "#c6ffb3", "#ffa3e6",
        ];
        const pool = [];

        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2) * Math.random();
            const speed = 2 + Math.random() * 7;
            pool.push({
                x: centerX,
                y: centerY,
                vx: Math.cos(angle) * speed * (0.6 + Math.random() * 0.9),
                vy: Math.sin(angle) * speed * (0.6 + Math.random() * 0.9) - (Math.random() * 3),
                size: 6 + Math.random() * 8,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.3,
                life: 1500 + Math.random() * 1200,
                born: performance.now(),
                gravity: 0.06 + Math.random() * 0.08,
                drag: 0.995,
            });
        }
        particlesRef.current = particlesRef.current.concat(pool);
        start();
    }

    function start() {
        if (animRef.current) return;
        startTimeRef.current = performance.now();
        const loop = (t) => {
            const c = canvasRef.current;
            if (!c) return;
            const ctx = c.getContext("2d");
            if (!ctx) return;
            ctx.clearRect(0, 0, c.width, c.height);
            const now = performance.now();

            // update particles
            const next = [];
            for (let p of particlesRef.current) {
                const age = now - p.born;
                if (age > p.life) continue;
                p.vx *= p.drag;
                p.vy += p.gravity;
                p.x += p.vx;
                p.y += p.vy;
                p.rotation += p.rotationSpeed;

                // draw rectangle rotated
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                ctx.restore();

                next.push(p);
            }
            particlesRef.current = next;
            animRef.current = requestAnimationFrame(loop);
            // stop automatically when no particles left after a minimum time
            if (particlesRef.current.length === 0 && now - startTimeRef.current > 300) {
                stop();
            }
        };
        animRef.current = requestAnimationFrame(loop);
    }

    function stop() {
        if (animRef.current) {
            cancelAnimationFrame(animRef.current);
            animRef.current = null;
        }
        // clear canvas
        const c = canvasRef.current;
        if (c) {
            const ctx = c.getContext("2d");
            if (ctx) ctx.clearRect(0, 0, c.width, c.height);
        }
        particlesRef.current = [];
    }

    return { canvasRef, launch, stop, resize };
}

/* ------------------ App ------------------ */
export default function App() {
    const [postUrl, setPostUrl] = useState("");
    const [hasFetched, setHasFetched] = useState(false);

    // persisted index
    const [index, setIndexState] = useState(() => {
        const v = parseInt(window.localStorage.getItem(LS_INDEX_KEY) || "0", 10);
        return Number.isFinite(v) ? Math.max(0, v) : 0;
    });

    const total = PREDEFINED_WINNERS.length;
    const remaining = Math.max(total - index, 0);

    // route & loading
    const [route, setRoute] = useState(() => window.location.pathname || "/");
    const [isLoading, setIsLoading] = useState(false);

    // winner show
    const [winner, setWinner] = useState(null);
    const [drawTime, setDrawTime] = useState("");
    const [error, setError] = useState("");

    // slot machine preview handle
    const [slotHandle, setSlotHandle] = useState("");
    const fakePoolRef = useRef(makeFakeHandles(PREDEFINED_WINNERS.map((w) => w.handle), 160));
    const slotIntervalRef = useRef(null);

    // confetti hook
    const confetti = useConfettiCanvas();

    // persist index helper
    const setIndex = (newIdx) => {
        setIndexState(newIdx);
        try {
            window.localStorage.setItem(LS_INDEX_KEY, String(newIdx));
        } catch (e) {}
    };

    // history listener
    useEffect(() => {
        const onPop = () => setRoute(window.location.pathname);
        window.addEventListener("popstate", onPop);
        return () => window.removeEventListener("popstate", onPop);
    }, []);

    const navigate = (path) => {
        if (path !== window.location.pathname) {
            window.history.pushState({}, "", path);
        }
        setRoute(path);
    };

    // slot controls
    const startSlot = (speed = SLOT_SPEED_MS) => {
        stopSlot();
        const pool = fakePoolRef.current;
        let i = Math.floor(Math.random() * pool.length);
        slotIntervalRef.current = setInterval(() => {
            i = (i + 1) % pool.length;
            setSlotHandle(pool[i]);
        }, speed);
    };

    const stopSlot = () => {
        if (slotIntervalRef.current) {
            clearInterval(slotIntervalRef.current);
            slotIntervalRef.current = null;
        }
    };

    // reveal flow - landing CTA
    const handlePickAndShow = () => {
        setError("");
        if (!postUrl.trim()) {
            setError("Please paste the post URL first.");
            return;
        }

        setHasFetched(true);
        setIsLoading(true);
        setWinner(null);
        setDrawTime("");
        navigate("/result");

        startSlot(SLOT_SPEED_MS);

        setTimeout(() => {
            stopSlot();
            setIsLoading(false);

            if (index >= PREDEFINED_WINNERS.length) {
                setWinner(null);
                setDrawTime("");
                setError("All winners have already been shown.");
                return;
            }

            const next = PREDEFINED_WINNERS[index];
            setWinner(next);
            setDrawTime(formatTimestamp());
            setIndex(index + 1);

            // play confetti burst in center of the result card
            // launch coordinates: center of canvas - using bounding rect
            setTimeout(() => {
                // 🔥 force correct canvas size before burst
                confetti.resize();

                // 🎉 launch from screen center (always visible)
                confetti.launch(
                    window.innerWidth / 2,
                    window.innerHeight / 3,
                    120
                );
            }, 120);

        }, LOADING_MS);
    };

    // "Next" behavior on result page
    const handleNextShow = () => {
        setError("");
        if (!hasFetched && !postUrl.trim()) {
            setError("Please paste the post URL first on the home screen.");
            return;
        }
        if (index >= PREDEFINED_WINNERS.length) {
            setError("All winners have already been shown.");
            return;
        }

        setIsLoading(true);
        setWinner(null);
        setDrawTime("");
        startSlot(SLOT_SPEED_MS);

        setTimeout(() => {
            stopSlot();
            setIsLoading(false);
            if (index >= PREDEFINED_WINNERS.length) {
                setWinner(null);
                setDrawTime("");
                setError("All winners have already been shown.");
                return;
            }
            const next = PREDEFINED_WINNERS[index];
            setWinner(next);
            setDrawTime(formatTimestamp());
            setIndex(index + 1);

            // confetti
            setTimeout(() => {
                // 🔥 force correct canvas size before burst
                confetti.resize();

                // 🎉 launch from screen center (always visible)
                confetti.launch(
                    window.innerWidth / 2,
                    window.innerHeight / 3,
                    120
                );
            }, 120);

        }, LOADING_MS);
    };

    const handleReset = () => {
        stopSlot();
        confetti.stop();
        setPostUrl("");
        setHasFetched(false);
        setIndex(0);
        setWinner(null);
        setDrawTime("");
        setError("");
        setIsLoading(false);
        try {
            window.localStorage.removeItem(LS_INDEX_KEY);
        } catch (e) {}
        navigate("/");
    };

    // share helper
    const handleShare = async () => {
        if (!winner) return;
        const text = `Winner: ${winner.handle || winner.username}\n${winner.comment || ""}\n${window.location.href}`;
        if (navigator.share) {
            try {
                await navigator.share({ title: "Giveaway Winner", text });
            } catch (e) {}
        } else if (navigator.clipboard) {
            try {
                await navigator.clipboard.writeText(text);
                alert("Winner details copied to clipboard.");
            } catch (e) {
                prompt("Copy winner details:", text);
            }
        } else {
            prompt("Copy winner details:", text);
        }
    };

    /* ---------------- VIEWS ---------------- */

    const HomeView = (
        <div className="min-h-screen bg-gradient-to-b from-yellow-400 to-yellow-200 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 relative">
                <h2 className="text-xl font-bold text-slate-900 mb-2">Comment Picker</h2>
                <p className="text-sm text-slate-700 mb-4">Paste the post URL and tap the button to pick a comment (for show).</p>

                <input
                    value={postUrl}
                    onChange={(e) => setPostUrl(e.target.value)}
                    placeholder="https://www.instagram.com/p/..."
                    className="w-full rounded-lg border border-slate-200 px-4 py-2 mb-4"
                />

                <button
                    onClick={handlePickAndShow}
                    className="w-full py-3 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold shadow"
                >
                    🎯 Pick a Random Comment
                </button>

                {error && <div className="mt-4 text-sm text-red-600">{error}</div>}
            </div>
        </div>
    );

    const ResultView = (
        <div className="min-h-screen bg-white flex items-center justify-center p-6 relative">
            {/* confetti canvas (covers whole screen area) */}
            <canvas
                ref={confetti.canvasRef}
                className="fixed top-0 left-0 w-screen h-screen pointer-events-none z-50"
            />

            <div className="w-full max-w-md rounded-2xl shadow-lg p-6 bg-gradient-to-b from-pink-50 to-wnpm te relative z-10">
                <h3 className="text-lg font-semibold text-pink-700 mb-3">And the winner is...</h3>

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-8">
                        <div className="w-28 h-28 rounded-full bg-pink-100 flex items-center justify-center mb-4 shadow-inner">
                            <div className="text-xl font-bold text-pink-600 animate-pulse">{slotHandle || "..."}</div>
                        </div>
                        <div className="text-sm text-pink-600">Searching…</div>
                    </div>
                ) : winner ? (
                    <>
                        <div className="bg-white rounded-lg p-4 shadow-sm">
                            <div className="mt-2 text-2xl font-bold text-slate-800">{winner.username}</div>
                            <div className="text-md text-indigo-600 font-medium">{winner.handle}</div>
                            <p className="mt-2 text-sm text-slate-600">{winner.comment}</p>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <button onClick={handleNextShow} className="py-2 px-3 rounded-md bg-sky-500 text-white font-semibold">Next</button>
                            <button onClick={() => navigate("/")} className="py-2 px-3 rounded-md border">Home</button>
                        </div>

                        <div className="mt-3 flex gap-3">
                            <button onClick={handleShare} className="flex-1 py-2 rounded-md bg-pink-500 text-white">Share</button>
                            <button onClick={handleReset} className="flex-1 py-2 rounded-md border">Reset</button>
                        </div>

                        <div className="mt-3 text-xs text-slate-500">Draw time: {drawTime}</div>
                    </>
                ) : (
                    <>
                        <div className="py-10 text-center">No winner to show</div>
                        <div className="flex gap-2">
                            <button onClick={() => navigate("/")} className="flex-1 py-2 rounded-md border">Home</button>
                            <button onClick={handleReset} className="flex-1 py-2 rounded-md border">Reset</button>
                        </div>
                    </>
                )}

                {error && <div className="mt-3 text-sm text-red-600">{error}</div>}
            </div>
        </div>
    );

    return (
        <>
            {route === "/" && HomeView}
            {route === "/result" && ResultView}
        </>
    );
}
