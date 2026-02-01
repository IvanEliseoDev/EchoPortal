import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";


interface InstructionStepProps {
    icon: ReactNode;      // Permite pasar <DocumentIcon />, <CalendarIcon />, etc.
    title: string;
    description: string;
    variants?: Variants;  // Para mantener la animación que ya definiste
}

export const InstructionStep = ({ icon, title, description, variants }: InstructionStepProps) => {
    return (
        <motion.div
            variants={variants}
            className="flex gap-6 md:gap-8 items-start"
        >
            <div className="flex-shrink-0 pt-2">
                {icon}
            </div>
            <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {title}
                </h3>
                <p className="text-[#00AEEF] text-lg leading-relaxed">
                    {description}
                </p>
            </div>
        </motion.div>
    )
}
