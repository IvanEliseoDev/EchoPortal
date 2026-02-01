import { CustomHeader } from "@/components/custom/CustomHeader";
import { DocumentIcon, CalendarIcon, VerificationIcon } from "@/components/icons/CustomIcons";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { InstructionStep } from "../components/InstructionSteps";
import { InstructionGrid } from "../components/InstructionGrid";


export const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3,
        },
    },
};

export const  itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

export const InstructionPage = () => {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-sky-50 to-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-10">
                <svg
                    className="w-full h-full"
                    viewBox="0 0 1000 1000"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <filter id="blur">
                            <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
                        </filter>
                    </defs>
                    <circle cx="100" cy="100" r="150" fill="#00AEEF" filter="url(#blur)" />
                    <circle cx="900" cy="400" r="200" fill="#001B79" filter="url(#blur)" />
                    <circle cx="500" cy="800" r="180" fill="#00AEEF" filter="url(#blur)" />
                </svg>
            </div>

            {/* Header */}
            <CustomHeader />

            {/* Main content */}
            <div className="relative z-10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {/* Title */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-[#001B79] mb-4">
                            INSTRUCCIONES
                        </h1>
                        <div className="w-16 h-1 bg-[#00AEEF] mx-auto rounded-full" />
                    </motion.div>

                    {/* Instructions cards */}
                    <InstructionGrid />
                    
                </div>
            </div>
        </div>
    )
}
