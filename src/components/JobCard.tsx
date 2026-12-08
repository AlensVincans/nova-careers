import { BriefcaseBusiness, MapPin } from "lucide-react";
import type { Job } from "@/types/job";

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
    return (
        <div className="rounded-lg border border-nova-border bg-nova-card p-6 shadow-md transition-transform duration-300 hover:scale-105">
            <span className="mb-2 block text-sm font-medium text-nova-primary">
                {job.team}
            </span>
            <h3 className="text-xl font-semibold text-nova-primary">{job.title}</h3>
            <p className="mt-2 text-nova-secondary">{job.description}</p>
            <div className="mt-4 flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                    <BriefcaseBusiness className="h-5 w-5 text-nova-primary" />
                    <span className="text-nova-secondary">{job.employmentType}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-nova-primary" />
                    <span className="text-nova-secondary">{job.location}</span>
                </div>
            </div>
            <a href="/maintenance" className="mt-4 inline-block rounded bg-nova-primary px-4 py-2 text-white transition-colors duration-300 hover:bg-nova-primary-dark">
                Apply Now
            </a>
        </div>
    );
}