import { Globe2, TrendingUp, Users } from "lucide-react";

const benefits = [
  {
    name: "Global Impact",
    description:
        "Work on projects that reach users worldwide, making a difference in their daily lives.",
    icon: Globe2,
  },
    {
      name: "Growth Opportunities",
      description:
        "Advance your career with continuous learning and development programs.",
      icon: TrendingUp,
    },
    {
        name: "Collaborative Culture",
        description:
            "Join a team that values collaboration, innovation, and mutual support.",
        icon: Users,
    },
];

export default function About() {
  return (
    <section
        id="about"
        aria-labelledby="about-heading"
        className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pb-24 md:pt-20 lg:px-10"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
            id="about-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Why work at Nova?
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-nova-muted">
            At Nova, we believe that our people are our greatest asset. We foster a
            culture of innovation, collaboration, and growth, where every team member
            has the opportunity to make a meaningful impact. Join us and be part of a
            team that is shaping the future of technology.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit) => (
          <div
            key={benefit.name}
            className="flex flex-col items-center text-center"
          >
            <benefit.icon className="h-12 w-12 text-nova-primary" />
            <h3 className="mt-4 text-xl font-semibold">
              {benefit.name}
            </h3>
            <p className="mt-2 text-nova-muted">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}