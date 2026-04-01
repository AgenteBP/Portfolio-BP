<motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.4 }}
    className="flex justify-center items-center"
>
    <div className="relative">
        {/* Outer Ring Glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />

        {/* Main Gauge Container */}
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            {/* Outer Ring */}
            <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                {/* Background Track */}
                <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="text-border"
                />
                {/* Progress Arc */}
                <motion.circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="url(#gaugeGradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={565}
                    initial={{ strokeDashoffset: 565 }}
                    animate={{ strokeDashoffset: 565 * 0.3 }}
                    transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                />
                <defs>
                    <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00d4ff" />
                        <stop offset="100%" stopColor="#ff8c00" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Inner Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                {/* Inner Circle */}
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full border border-border/50 bg-card/80 backdrop-blur-sm flex flex-col items-center justify-center">
                    {/* Decorative Inner Ring */}
                    <div className="absolute inset-4 rounded-full border border-border/30" />

                    {/* Value Display */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 1 }}
                        className="text-center"
                    >
                        <div className="font-mono text-6xl sm:text-7xl font-bold text-primary">
                            1
                        </div>
                        <div className="font-mono text-sm text-muted-foreground tracking-widest mt-1">
                            YEARS
                        </div>
                        <div className="font-mono text-xs text-accent tracking-wider mt-2">
                            EXPERIENCE
                        </div>
                    </motion.div>

                    {/* Tick Marks */}
                    {[...Array(12)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-3 bg-border rounded-full"
                            style={{
                                top: "8%",
                                left: "50%",
                                transformOrigin: "50% 320%",
                                transform: `translateX(-50%) rotate(${i * 30}deg)`,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Floating Labels */}
            {[
                { name: "C", delay: 1.1, color: "text-blue-400" },
                { name: "Java", delay: 1.2, color: "text-orange-400" },
                { name: "Spring Boot", delay: 1.3, color: "text-green-400" },
                { name: "PHP", delay: 1.4, color: "text-purple-400" },
                { name: "Codeigniter", delay: 1.5, color: "text-red-400" },
                { name: "Nodejs", delay: 1.6, color: "text-green-500" },
                { name: "SQL", delay: 1.7, color: "text-yellow-400" },
                { name: "HTML", delay: 1.8, color: "text-orange-500" },
                { name: "CSS", delay: 1.9, color: "text-blue-500" },
                { name: "Javascript", delay: 2.0, color: "text-yellow-300" },
                { name: "React", delay: 2.1, color: "text-primary" },
                { name: "Git/GitHub", delay: 2.2, color: "text-foreground" },
                { name: "Docker", delay: 2.3, color: "text-blue-600" },
            ].map((tech, index, array) => {
                const total = array.length;
                const radius = 62; // Adjusted radius for better separation
                const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);

                // Calculate alignment based on horizontal position
                // This ensures labels on the left are anchored to their right edge,
                // and labels on the right are anchored to their left edge.
                const xOffset = Math.cos(angle);
                const translateX = -50 + (xOffset * 50);

                return (
                    <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: tech.delay }}
                        className="absolute px-2 py-0.5 rounded-lg border border-border/50 bg-card/80 backdrop-blur-sm whitespace-nowrap"
                        style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            transform: `translate(${translateX}%, -50%)`,
                        }}
                    >
                        <span className={`font-mono text-[9px] sm:text-[10px] ${tech.color}`}>
                            {tech.name}
                        </span>
                    </motion.div>
                );
            })}
        </div>
    </div>
</motion.div>