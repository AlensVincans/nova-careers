import type { Metadata } from "next";
import {Asterisk, Wrench, ArrowLeft} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Maintenance - Nova Careers",
  description: "Nova Careers is currently undergoing maintenance. We apologize for the inconvenience and appreciate your patience.",
};

export default function Maintenance() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-nova-primary text-white">
      <Asterisk size={64} className="text-nova-accent" />
      <Wrench size={64} className="text-nova-accent" />
      <h1 className="text-3xl font-bold">Maintenance</h1>
      <p className="text-lg">
        Nova Careers is currently undergoing maintenance. We apologize for the inconvenience and appreciate your patience.
      </p>
      <Link
        href="/"
        className="mt-4 flex items-center gap-2 text-sm font-medium text-nova-accent hover:text-nova-accent/80"
      >
        <ArrowLeft size={16} />
        Back to homepage
      </Link>
    </div>
  );
}
