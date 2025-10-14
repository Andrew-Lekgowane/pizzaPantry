'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Pizza {
  id: number
  x: number
  y: number
  rotation: number
  duration: number
  delay: number
  size: number
}

export default function MovingPizzas() {
  const [pizzas, setPizzas] = useState<Pizza[]>([])

  useEffect(() => {
    // Generate random pizzas
    const newPizzas: Pizza[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      rotation: Math.random() * 360,
      duration: 15 + Math.random() * 10,
      delay: Math.random() * 5,
      size: 40 + Math.random() * 40,
    }))
    setPizzas(newPizzas)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {pizzas.map((pizza) => (
        <motion.div
          key={pizza.id}
          className="absolute text-6xl opacity-60"
          initial={{
            x: `${pizza.x}vw`,
            y: `${pizza.y}vh`,
            rotate: pizza.rotation,
            scale: 0,
          }}
          animate={{
            x: [`${pizza.x}vw`, `${(pizza.x + 50) % 100}vw`, `${pizza.x}vw`],
            y: [`${pizza.y}vh`, `${(pizza.y + 30) % 100}vh`, `${pizza.y}vh`],
            rotate: [pizza.rotation, pizza.rotation + 360, pizza.rotation + 720],
            scale: [0, 1, 1, 0],
          }}
          transition={{
            duration: pizza.duration,
            delay: pizza.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            fontSize: `${pizza.size}px`,
          }}
        >
          🍕
        </motion.div>
      ))}
    </div>
  )
}
