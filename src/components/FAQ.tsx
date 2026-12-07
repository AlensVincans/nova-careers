import { Plus } from "lucide-react";
import faqData from "@/data/faq.json";

export default function FAQ() {
    return (
        <section id="faq" className="bg-nova-background py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-nova-primary">Frequently Asked Questions</h2>
                <div className="mt-8 space-y-4">
                    {faqData.map((faq, index) => (
                        <details key={index} className="group rounded-lg border border-nova-border bg-nova-card p-6 shadow-md transition-transform duration-300">
                            <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold text-nova-primary">
                                {faq.question}
                                <Plus className="h-5 w-5 text-nova-primary transition-transform duration-300 group-open:rotate-45" />
                            </summary>
                            <p className="mt-2 text-nova-secondary">{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}