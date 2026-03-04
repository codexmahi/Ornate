"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">ORNATE</h3>
            <p className="text-white/70 text-sm">
              Building quality homes with trust and excellence.
            </p>
            <p className="text-white/70 text-sm mt-2">
              <strong>Your Trust is Our Foundation</strong>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a
                  href="#projects"
                  className="hover:text-white transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="hover:text-white transition-colors"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Our Focus</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Residential Villas</li>
              <li>Modern Architecture</li>
              <li>Vastu Compliant Design</li>
              <li>Premium Finishes</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="text-sm text-white/70 space-y-2">
              <p>
                <strong>Phone:</strong>
                <br />
                <a
                  href="tel:+919111319992"
                  className="hover:text-white transition-colors"
                >
                  9111319992
                </a>
              </p>
              <p>
                <strong>Phone:</strong>
                <br />
                <a
                  href="tel:+919907622289"
                  className="hover:text-white transition-colors"
                >
                  9907622289
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Bottom Info */}
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
            <p>© {currentYear} Ornate Constructions. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
