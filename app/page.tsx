export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-lg z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold gradient-text">Circkleme</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-600 hover:text-primary transition">Features</a>
              <a href="#benefits" className="text-gray-600 hover:text-primary transition">Benefits</a>
              <a href="#testimonials" className="text-gray-600 hover:text-primary transition">Testimonials</a>
              <a href="#contact" className="text-gray-600 hover:text-primary transition">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-block mb-4 px-4 py-2 bg-primary-light rounded-full">
              <span className="text-primary font-semibold text-sm">🎉 Say Goodbye to WhatsApp Chaos</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              AI-Powered Event<br />
              <span className="gradient-text">Management</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              No more WhatsApp group chaos. Manage guest lists, send invitations,
              track RSVPs, and reduce food waste—all with AI automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#" className="px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg font-semibold hover:shadow-xl transition transform hover:-translate-y-1">
                Get Started Free
              </a>
              <a href="#features" className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition">
                See How It Works
              </a>
            </div>
          </div>

          {/* Floating cards animation */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: "📱", text: "800+ Guest Events" },
              { emoji: "✅", text: "Zero Food Waste" },
              { emoji: "🤝", text: "Family Collaboration" },
              { emoji: "⏰", text: "Auto Reminders" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
              >
                <div className="text-4xl mb-2">{item.emoji}</div>
                <div className="text-gray-700 font-semibold">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powerful <span className="gradient-text">AI Features</span>
            </h2>
            <p className="text-xl text-gray-600">Everything you need to plan perfect celebrations</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "AI Guest Lists",
                description: "Smart AI helps create and organize your guest list. Import contacts, avoid duplicates, and group intelligently.",
                icon: "🧠",
              },
              {
                title: "Digital Invitations",
                description: "Beautiful invitations sent with one tap. No more typing messages individually. RSVP tracking built-in.",
                icon: "💌",
              },
              {
                title: "Auto-Reminders",
                description: "Set it once, forget it. The app automatically reminds guests at perfect intervals before your event.",
                icon: "🔔",
              },
              {
                title: "RSVP Tracking",
                description: "Know exactly who's coming, who declined, and who hasn't responded. Real-time updates for everyone.",
                icon: "📊",
              },
              {
                title: "Family Collaboration",
                description: "Share guest lists with family. Everyone sees the same data. No more duplicate invitations or confusion.",
                icon: "👨‍👩‍👧‍👦",
              },
              {
                title: "Zero Food Waste",
                description: "Accurate headcounts mean ordering exactly the right amount of food. Save money and the environment.",
                icon: "🌱",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Showcase Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Beautiful <span className="gradient-text">Digital Invitations</span>
            </h2>
            <p className="text-xl text-gray-600">Send stunning invitations with one tap</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/images/invitation-card.png"
                alt="Digital Invitation Card"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-6">Transform Your Invitations</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p className="text-gray-700"><strong>Customizable Designs:</strong> Beautiful templates for every occasion</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p className="text-gray-700"><strong>One-Tap Sending:</strong> Share with hundreds of guests instantly</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p className="text-gray-700"><strong>RSVP Built-In:</strong> Guests respond directly on the invitation</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mt-20">
            <div className="order-2 md:order-1">
              <h3 className="text-3xl font-bold mb-6">Perfect for Every Celebration</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p className="text-gray-700"><strong>Birthdays:</strong> From kids to milestones, beautiful birthday invites</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p className="text-gray-700"><strong>Weddings:</strong> Elegant designs for your special day</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <p className="text-gray-700"><strong>All Events:</strong> Ceremonies, parties, and family gatherings</p>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="/images/birthday-card.png"
                alt="Birthday Invitation Card"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Social Benefit Section */}
      <section id="benefits" className="py-20 bg-gradient-to-br from-primary-light via-white to-primary-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-3xl p-12 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">
                  <span className="gradient-text">Reduce Food Waste</span> by 45%
                </h2>
                <p className="text-xl text-gray-600 mb-6">
                  The biggest problem with traditional event planning? Food waste. When you don't know exact headcounts,
                  you either over-prepare (waste) or under-prepare (embarrassment).
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <p className="text-gray-700"><strong>Real-Time RSVP Data:</strong> Know exactly how many guests are attending</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <p className="text-gray-700"><strong>Accurate Planning:</strong> Order the right amount of food—not too much, not too little</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <p className="text-gray-700"><strong>Save ₹65,000 Average:</strong> Per event by reducing over-ordering</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-primary-light rounded-2xl p-8">
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold gradient-text mb-2">5,000+</div>
                  <p className="text-gray-700">Events with zero food waste</p>
                </div>
                <div className="bg-white rounded-xl p-6 mb-4">
                  <div className="text-3xl font-bold text-primary mb-1">98%</div>
                  <p className="text-gray-600 text-sm">Eliminated WhatsApp chaos</p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <div className="text-3xl font-bold text-primary mb-1">2.5 hrs</div>
                  <p className="text-gray-600 text-sm">Saved with auto-reminders</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Families <span className="gradient-text">Say</span>
            </h2>
            <p className="text-xl text-gray-600">Real stories from real celebrations</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Circkleme really helped me manage my daughter's wedding. We had over 800 guests. WhatsApp was chaos until we discovered this app!",
                author: "Sharma Family",
                location: "Mumbai",
              },
              {
                quote: "We knew exactly 347 people were coming. Ordered for 350. No waste, no shortage. Saved ₹75,000!",
                author: "Reddy Family",
                location: "Hyderabad",
              },
              {
                quote: "My brother and I live 600 km apart. Circkleme let us collaborate seamlessly. No more spreadsheets!",
                author: "Singh Family",
                location: "Punjab-Delhi",
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition"
              >
                <div className="text-primary text-4xl mb-4">"</div>
                <p className="text-gray-700 mb-6 leading-relaxed">{testimonial.quote}</p>
                <div className="border-t pt-4">
                  <p className="font-bold text-gray-900">{testimonial.author}</p>
                  <p className="text-gray-500 text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Meet the <span className="gradient-text">CirckleMe</span> Team
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                We're a passionate team dedicated to transforming how families celebrate.
                We combine technology expertise with deep cultural understanding.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our mission is simple: eliminate WhatsApp chaos, reduce food waste, and make every
                celebration memorable through AI-powered event management.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-4 shadow-md">
                  <div className="text-3xl font-bold text-primary mb-1">5,000+</div>
                  <p className="text-gray-600 text-sm">Events Managed</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-md">
                  <div className="text-3xl font-bold text-primary mb-1">98%</div>
                  <p className="text-gray-600 text-sm">Happy Families</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/images/company-group.png"
                alt="CirckleMe Team"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Eliminate WhatsApp Chaos?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join 5,000+ families planning smarter celebrations
          </p>
          <a href="#" className="inline-block px-10 py-5 bg-white text-primary rounded-lg font-bold text-lg hover:shadow-2xl transition transform hover:-translate-y-1">
            Get Started Free
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 gradient-text">Circkleme</h3>
              <p className="text-gray-400">
                AI-powered event management for modern celebrations
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-gray-400">Email: contact@circkleme.com</p>
              <p className="text-gray-400">Phone: +91-6267876378</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <p className="text-gray-400">CirckleMe Connection Pvt Ltd</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 CirckleMe Connection Pvt Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
