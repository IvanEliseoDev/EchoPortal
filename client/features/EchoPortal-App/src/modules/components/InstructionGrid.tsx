import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Link } from "react-router"
import { InstructionStep } from "./InstructionSteps"
import { CalendarIcon, DocumentIcon, VerificationIcon } from "@/components/icons/CustomIcons"
import { containerVariants, itemVariants } from "../pages/InstructionPage"


export const InstructionGrid = () => {
    return (
        <>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-8 mb-12"
            >
                {/* Card 1 */}

                <InstructionStep
                    icon={<DocumentIcon />}
                    title="Verifica tu información"
                    description="Verifica que su información personal y formación académica
                                    coincidan con sus documentos legales."
                    variants={itemVariants}
                />

                {/* Card 2 */}

                <InstructionStep
                    icon={<VerificationIcon />}
                    title="Valida los documentos"
                    description="Verifica que en la foto de su documento la información sea
                                    legible"
                    variants={itemVariants}
                />

                {/* Card 3 */}
                <InstructionStep
                    icon={<CalendarIcon />}
                    title="Confirma tu disponibilidad"
                    description="Marque únicamente los días en los que efectivamente cumplirá
                                    sus funciones."
                    variants={itemVariants}
                />
            </motion.div>

            {/* CTA Button */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="flex justify-center"
            >
                <Link to="/Register">
                    <Button
                        className="px-8 py-3 bg-gradient-to-r from-[#00AEEF] to-[#0098cc] hover:from-[#0098cc] hover:to-[#0081b8] text-white font-bold rounded-full transition-all duration-300 uppercase tracking-wide shadow-lg hover:shadow-xl"
                    >
                        COMIENZA AHORA
                    </Button>
                </Link>
            </motion.div>
        </>
    )
}
