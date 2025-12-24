import React, { useState, useEffect, useMemo, useRef } from "react";
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useTransform,
} from "framer-motion";
import confetti from "canvas-confetti";
import "./App.css";
import { Howl } from "howler";

const App = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState("");
    const [isStarted, setIsStarted] = useState(false);

    // Logic xoay 3D khi kéo
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [45, -45]);
    const rotateY = useTransform(x, [-100, 100], [-45, 45]);

    const bgMusic = useRef(null);

    // Khởi tạo nhạc một lần duy nhất khi component được gắn (mount)
    useEffect(() => {
        bgMusic.current = new Howl({
            src: ["/bg-music.mp3"],
            loop: true,
            volume: 0.3,
            html5: true,
        });

        return () => {
            if (bgMusic.current) {
                bgMusic.current.unload();
            }
        };
    }, []);

    const handleStart = (e) => {
        e.preventDefault();
        if (name.trim()) {
            setIsStarted(true);
            if (bgMusic.current && !bgMusic.current.playing()) {
                bgMusic.current.play();
            }
        }
    };
    const handleOpen = () => {
        if (!isOpen) {
            if (bgMusic.current) {
                bgMusic.current.stop();
            }
            setIsOpen(true);

            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#ff0000", "#00ff00", "#ffffff", "#ffd700"],
            });

            const bell = new Howl({
                src: ["/bell.mp3"],
                loop: true,
                volume: 0.5,
            });
            bell.play();
        }
    };
    const snowflakes = useMemo(() => {
        return Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 10}s`,
            duration: `${Math.random() * 10 + 5}s`,
            size: `${Math.random() * 10 + 10}px`,
        }));
    }, []);

    return (
        <div className="container">
            {/* Lớp tuyết rơi ổn định */}
            <div className="snow-bg">
                {snowflakes.map((flake) => (
                    <div
                        key={flake.id}
                        className="snowflake"
                        style={{
                            left: flake.left,
                            animationDelay: flake.delay,
                            animationDuration: flake.duration,
                            fontSize: flake.size,
                        }}
                    >
                        ❄
                    </div>
                ))}
            </div>
            {/* Màn hình nhập tên */}
            <AnimatePresence>
                {!isStarted && (
                    <>
                        <motion.div
                            className="name-overlay"
                            exit={{ opacity: 0, scale: 0.9 }}
                        >
                            <form className="name-form" onSubmit={handleStart}>
                                <h2>Nhập tên của bạn 🎅</h2>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Tên của bạn là..."
                                    required
                                />
                                <button type="submit">
                                    Click để có quà 🎁
                                </button>
                            </form>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
            {isStarted && (
                <>
                    <button
                        className="music-toggle"
                        onClick={() =>
                            bgMusic.playing() ? bgMusic.pause() : bgMusic.play()
                        }
                    >
                        {isOpen ? "🔔" : "🎵"}
                    </button>

                    {/* TUẦN LỘC: Đã cập nhật quỹ đạo lên xuống và nghiêng đầu */}
                    <motion.img
                        src="/reindeer.png"
                        alt="Flying Reindeer"
                        className="flying-reindeer"
                        initial={{
                            x: "-50vw",
                            y: "-30vh",
                            rotate: 0,
                            opacity: 0,
                        }}
                        animate={{
                            x: "110vw",
                            y: ["-30vh", "-35vh", "-30vh"], // Di chuyển lên xuống
                            rotate: [-10, 10, -10], // Nghiêng đầu theo nhịp
                            opacity: [0, 1, 1, 0],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                duration: 25,
                                ease: "linear",
                            },
                            y: {
                                repeat: Infinity,
                                duration: 3,
                                ease: "easeInOut",
                            },
                            rotate: {
                                repeat: Infinity,
                                duration: 3,
                                ease: "easeInOut",
                            },
                            opacity: {
                                repeat: Infinity,
                                duration: 20,
                                ease: "linear",
                            },
                        }}
                    />

                    <div className="landscape">
                        <div className="tree-container">
                            <motion.img
                                src="/christmas-tree.png"
                                alt="Christmas Tree"
                                className="christmas-tree-img"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                    delay: 0.5,
                                    duration: 1,
                                    type: "spring",
                                }}
                            />
                            <div className="lights-overlay">
                                {[...Array(10)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`dot dot-${i + 1}`}
                                    ></div>
                                ))}
                            </div>
                        </div>
                        <div className="snow-floor"></div>
                        <motion.img
                            src="/snowman.png"
                            alt="Snowman"
                            className="snowman-img"
                            initial={{ opacity: 0, scale: 0.5, x: 50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{
                                delay: 0.7,
                                duration: 1,
                                type: "spring",
                            }}
                        />
                    </div>

                    <AnimatePresence mode="wait">
                        {!isOpen ? (
                            <motion.div
                                key="gift-box"
                                className="gift-wrapper"
                                drag
                                dragConstraints={{
                                    left: 0,
                                    right: 0,
                                    top: 0,
                                    bottom: 0,
                                }}
                                dragElastic={0.8}
                                style={{ x, y, rotateX, rotateY }}
                                whileTap={{ cursor: "grabbing" }}
                                exit={{
                                    opacity: 0,
                                    scale: 0,
                                    transition: { duration: 0.4 },
                                }}
                                onClick={handleOpen}
                            >
                                <div className="box-body">
                                    <div className="face front"></div>
                                    <div className="face back"></div>
                                    <div className="face left"></div>
                                    <div className="face right"></div>
                                    <div className="face bottom"></div>
                                </div>
                                <div className="box-lid">
                                    <div className="lid-face lid-top"></div>
                                    <div className="lid-face lid-front"></div>
                                    <div className="lid-face lid-back"></div>
                                    <div className="lid-face lid-left"></div>
                                    <div className="lid-face lid-right"></div>
                                </div>
                                <p className="hint">
                                    Chào {name}! Kéo để xoay & Chạm để mở quà
                                    nhé!
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="opened-card"
                                className="card-opened-container"
                                initial={{ y: 200, opacity: 0, scale: 0.5 }}
                                animate={{ y: 0, opacity: 1, scale: 1.2 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 100,
                                    damping: 15,
                                }}
                            >
                                <div className="card-large">
                                    <h2>Merry Christmas! 🎄</h2>
                                    <p>
                                        Chúc {name} một mùa Giáng sinh an lành
                                        và ấm áp!
                                    </p>
                                    <button
                                        className="reload-btn"
                                        onClick={() => window.location.reload()}
                                    >
                                        Mở lại quà 🎁
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </>
            )}
        </div>
    );
};

export default App;
