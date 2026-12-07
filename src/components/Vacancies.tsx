import JobCard from "./JobCard";
import type { Job } from "@/types/job";
import jobsData from "@/data/jobs.json";

const jobs: Job[] = jobsData;

export default function Vacancies() {
  return (
    <section id="vacancies" className="bg-nova-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-nova-primary">Current Vacancies</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                ))}
            </div>
        </div>
    </section>
  );
}