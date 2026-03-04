"use client";

import Image from "next/image";

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">
            About Ornate Constructions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building Quality Homes with Trust and Excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Brand Image */}
          <div className="flex justify-center">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/629447100_17940046311133195_8034941669884734873_n-vxFnYPZ7A9gJc63zpsqXrJqVgGlAyb.jpg"
              alt="Ornate Constructions Brand"
              className="rounded-lg shadow-lg max-w-md w-full"
            />
          </div>

          {/* Company Info */}
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-4 font-serif">
              Providing Quality Homes
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At Ornate Constructions, we believe that every home should be a
              masterpiece. Founded on the principle "Your Trust is Our
              Foundation," we have been creating exceptional residential spaces
              that combine modern architecture with timeless elegance.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Our commitment to quality, attention to detail, and customer
              satisfaction sets us apart in the construction industry. Each
              project reflects our dedication to excellence and our passion for
              creating spaces where families can thrive.
            </p>

            {/* Key Highlights */}
            <div className="space-y-3">
              {[
                "Vastu Shastra Compliant Designs",
                "Premium Branded Materials",
                "Expert Architectural Supervision",
                "Modern Contemporary Designs",
                "Timely Project Completion",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Founders Section */}
        <div className="bg-muted rounded-lg p-12">
          <h3 className="text-3xl font-bold text-foreground mb-8 text-center font-serif">
            Meet Our Founders
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "Nikhilesh Malviya", title: "" },
              { name: "Mohit Malviya", title: "" },
            ].map((founder, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-lg text-center shadow-sm"
              >
                <div className="w-24 h-24 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <div className="text-4xl">👤</div>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-1">
                  {founder.name}
                </h4>
                <p className="text-primary font-semibold">{founder.title}</p>
                <p className="text-muted-foreground mt-3 text-sm">
                  Dedicated to delivering excellence in every construction
                  project
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
