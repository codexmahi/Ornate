"use client";

import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      id: 1,
      name: "Villa-214 Daga Dreamz",
      location: "Ujjain Road, Dewas (MP)",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/07%20Daga%20Dreamz%2CUjjain%20Road%2C%20Dewas%20%28MP%29-UkUANulpatB6Dtb8l4AsvUw59I8rRy.jpg",
      description:
        "Modern 2-story residential villa with contemporary architecture, featuring clean lines, large windows, and premium landscaping.",
      features: [
        "2 Floors",
        "Modern Design",
        "Prime Location",
        "Branded Bathwares",
      ],
    },
    {
      id: 2,
      name: "Villa-1 Shivom Estate",
      location: "Station Road, Dewas (MP)",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/221%20Shivom%20Estate%2CStation%20Road%2C%20Dewas%20%28MP%29-yvGeaJlKAJpRZm88YqLiFMJWA4Vnci.jpg",
      description:
        "Stunning 3-story contemporary villa showcasing modern minimalist design with wood accents, spacious interiors, and thoughtful landscaping.",
      features: [
        "3 Floors",
        "Contemporary Design",
        "Wood Finishes",
        "Expert Architecture",
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
            Our Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcase of our finest residential projects, each built with
            precision and care
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-lg mb-6 aspect-[4/3] bg-gray-100 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Project Info */}
              <h3 className="text-3xl font-bold text-foreground mb-2 font-serif">
                {project.name}
              </h3>
              <p className="text-primary font-semibold mb-3">
                📍 {project.location}
              </p>

              {/* Always Visible Description */}
              <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
                {project.description}
              </p>

              {/* Key Features */}
              <div className="space-y-2 mb-6">
                <h4 className="font-semibold text-foreground mb-2 text-xl">
                  Key Features:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
