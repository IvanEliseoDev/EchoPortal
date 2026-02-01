
import { CustomHeader } from "@/components/custom/CustomHeader";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { MoleculeIcon } from "@/components/icons/CustomIcons";

function FloatingShape({
    delay,
    size = 'md',
}: {
    delay: number;
    size?: 'sm' | 'md' | 'lg';
}) {
    const sizeClass = {
        sm: 'w-16 h-16',
        md: 'w-32 h-32',
        lg: 'w-48 h-48',
    }[size];

    return (
        <motion.div
            className={`${sizeClass} rounded-full absolute blur-2xl opacity-20`}
            animate={{
                y: [0, 30, 0],
                x: [0, 20, 0],
            }}
            transition={{
                duration: 6,
                delay,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
        />
    );
}


export const LandingPage = () => {

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
            {/* Animated background shapes */}
            <FloatingShape delay={0} size="lg" />
            <FloatingShape delay={1} size="md" />
            <FloatingShape delay={2} size="sm" />

            <div className="absolute top-20 right-10 w-72 h-72 bg-[#00AEEF] rounded-full blur-3xl opacity-10 animate-pulse" />
            <div className="absolute bottom-40 left-5 w-64 h-64 bg-[#001B79] rounded-full blur-3xl opacity-10 animate-pulse" />

            {/* Header */}
            <CustomHeader />

            {/* Main content */}
            <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-140px)]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    {/* Floating molecule icon */}
                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="flex justify-center mb-8"
                    >
                        <MoleculeIcon />
                    </motion.div>

                    {/* Main heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#001B79] mb-6 leading-tight"
                    >
                        BUILDING THE <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#001B79] to-[#00AEEF]">
                            NEXT BIG THING
                        </span>
                        , <br />
                        TOGETHER.
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed"
                    >
                        Tu perfil es la pieza clave para liberar el potencial tecnológico,
                        completa tu perfil profesional para potenciar juntos el ecosistema
                        tecnológico.
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1, duration: 0.6 }}
                    >
                        <Link to="/Instructions">
                            <Button className="px-12 py-4 mb-20 bg-gradient-to-r from-[#00AEEF] to-[#0098cc] hover:from-[#0098cc] hover:to-[#0081b8] text-white font-bold rounded-full transition-all duration-300 uppercase tracking-wide shadow-xl hover:shadow-2xl text-lg">
                                COMIENZA AHORA
                            </Button>
                        </Link>
                    </motion.div>

                </div>
            </div>

            {/* Floating particles background effect */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-[#00AEEF] rounded-full"
                        animate={{
                            y: ['0%', '100%'],
                            x: ['0%', Math.random() > 0.5 ? '100%' : '-100%'],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: 5 + Math.random() * 5,
                            delay: i * 0.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: '-10px',
                        }}
                    />
                ))}
            </div>
        </div>
    )
}
