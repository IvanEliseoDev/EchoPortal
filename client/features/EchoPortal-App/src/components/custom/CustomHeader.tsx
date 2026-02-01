import { motion } from 'framer-motion'

export const CustomHeader = () => {
  return (
    <header className="relative z-10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-between">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                    >
                        <img src="/public/Logo-Echo-Tech.png" alt="Echo-Logo" className="w-50 h-20 object-cover"/>
                    </motion.div>

                </div>
     </header>
  )
}
