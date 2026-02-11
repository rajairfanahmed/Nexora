"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'

const faqs = [
    {
        question: "How does the revenue split work?",
        answer: "We take a flat 5% transaction fee. That's it. No hidden charges, no tiered locking. You keep 95% of everything you earn."
    },
    {
        question: "Can I migrate my existing audience?",
        answer: "Absolutely. We provide one-click import tools for email lists and can even help migrate content from Patreon or Substack seamlessly."
    },
    {
        question: "Is there a limit on file sizes?",
        answer: "Premium plans include up to 10GB per file upload. We support 4K video, lossless audio, and high-res assets out of the box."
    },
    {
        question: "Do I own my data?",
        answer: "100%. You can export your subscriber list, payment history, and content usage data at any time. We believe in platform independence."
    }
]

export function PricingFAQ() {
    return (
        <section className="max-w-3xl mx-auto py-20 px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Common Questions</h2>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} question={faq.question} answer={faq.answer} />
                ))}
            </div>
        </section>
    )
}

function AccordionItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="border border-white/5 rounded-2xl bg-white/[0.02] overflow-hidden transition-colors hover:border-white/10">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between p-6 text-left"
            >
                <span className="font-medium text-lg">{question}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <Plus className="w-5 h-5 opacity-50" />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                        <div className="px-6 pb-6 text-white/60 leading-relaxed">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
