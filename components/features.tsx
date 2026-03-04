"use client";

export default function Features() {
  const features = [
    {
      icon: "🏛️",
      title: "Vastu Compliant",
      description:
        "All our designs follow Vastu Shastra principles for harmony and positive energy in your home.",
    },
    {
      icon: "🚿",
      title: "Branded Bathwares",
      description:
        "Premium quality bathroom fittings and fixtures from trusted international brands.",
    },
    {
      icon: "👨‍💼",
      title: "Expert Supervision",
      description:
        "Our team of experienced architects and engineers oversee every project with meticulous attention to detail.",
    },
    {
      icon: "🔧",
      title: "Quality Materials",
      description:
        "Only the finest construction materials are used to ensure durability and longevity.",
    },
    {
      icon: "📐",
      title: "Modern Architecture",
      description:
        "Contemporary designs that blend aesthetics with functionality and comfort.",
    },
    {
      icon: "⏱️",
      title: "On-Time Delivery",
      description:
        "We pride ourselves on completing projects within the agreed timeline.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
            Why Choose Ornate
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We combine trust, quality, and expertise to deliver exceptional
            homes
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow min-h-[220px] flex flex-col"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-sans font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed flex-grow">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
