  import Image from "next/image";

  export default function Home() {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "linear-gradient(120deg, #0b0f14 0%, #1a2634 60%, #0b0f14 100%)",
          color: "#eef2f7",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 28px",
            maxWidth: 1200,
            margin: "0 auto",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              aria-hidden
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: "linear-gradient(135deg, #ff7a18, #af002d 70%)",
                display: "grid",
                placeItems: "center",
                boxShadow: "0 6px 18px rgba(175, 0, 45, 0.35)",
              }}
            >
              <span style={{ fontSize: 22 }}>🍕</span>
            </div>
            <strong style={{ fontSize: 20, letterSpacing: 0.5 }}>Bella Napoli</strong>
          </div>

          <nav style={{ display: "flex", gap: 22, fontSize: 14, opacity: 0.95 }}>
            <a href="#menu" style={{ color: "#eef2f7", textDecoration: "none" }}>Menu</a>
            <a href="#about" style={{ color: "#eef2f7", textDecoration: "none" }}>About</a>
            <a href="#contact" style={{ color: "#eef2f7", textDecoration: "none" }}>Contact</a>
          </nav>
        </header>

        {/* Hero */}
        <section
          style={{
            maxWidth: 1200,
            width: "100%",
            margin: "24px auto 0",
            padding: "28px",
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: 28,
            alignItems: "center",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 54,
                lineHeight: 1.05,
                margin: 0,
                letterSpacing: 0.2,
                background: "linear-gradient(90deg, #ffffff, #ffd7a8)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                textShadow: "0 10px 40px rgba(0,0,0,0.35)",
              }}
            >
              Wood‑Fired Pizzas, Crafted With Passion
            </h1>
            <p style={{ marginTop: 14, fontSize: 18, opacity: 0.9 }}>
              Hand‑stretched dough, San Marzano tomatoes, and creamy fior di latte. Taste
              Naples in every slice.
            </p>

            <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
              <a
                href="#order"
                style={{
                  padding: "12px 18px",
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #ff7a18, #ff3d2e)",
                  color: "#0b0f14",
                  fontWeight: 700,
                  letterSpacing: 0.3,
                  textDecoration: "none",
                  boxShadow: "0 8px 24px rgba(255, 61, 46, 0.35)",
                }}
              >
                Order Now
              </a>
              <a
                href="#menu"
                style={{
                  padding: "12px 18px",
                  borderRadius: 10,
                  color: "#eef2f7",
                  border: "1px solid rgba(255,255,255,0.2)",
                  textDecoration: "none",
                  backdropFilter: "blur(6px)",
                }}
              >
                View Menu
              </a>
            </div>

            <div style={{ display: "flex", gap: 14, marginTop: 18, alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: 0.9 }}>
                <span>🔥</span>
                <small>Wood‑Fired Oven</small>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: 0.9 }}>
                <span>⏱️</span>
                <small>Ready in 10–15 mins</small>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: 0.9 }}>
                <span>⭐</span>
                <small>4.9 from 2,100+ reviews</small>
              </div>
            </div>
          </div>

          <div
            aria-hidden
            style={{ position: "relative", height: 360, borderRadius: 16, overflow: "hidden" }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(1200px 400px at 20% -20%, rgba(255, 122, 24, 0.3), transparent 60%), radial-gradient(1000px 400px at 90% 120%, rgba(175, 0, 45, 0.35), transparent 60%)",
                filter: "blur(10px)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "grid",
                placeItems: "center",
              }}
            >
              <div
                style={{
                  width: 260,
                  height: 260,
                  borderRadius: "50%",
                  background: "conic-gradient(from 0deg, #ffcf7d, #ffd8a8, #fff, #ffd8a8, #ffcf7d)",
                  boxShadow:
                    "0 40px 120px rgba(0,0,0,0.45), inset 0 0 0 10px rgba(0,0,0,0.05)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <span style={{ fontSize: 72, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.35))" }}>🍕</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="about"
          style={{
            maxWidth: 1200,
            width: "100%",
            margin: "8px auto 0",
            padding: "0 28px 8px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 18,
            }}
          >
            {[{
              title: "Fresh, Authentic Ingredients",
              desc: "San Marzano tomatoes, basil, and fior di latte daily.",
              icon: "🫒",
            }, {
              title: "Wood‑Fired Goodness",
              desc: "900°F oven for perfect leopard‑spotted crust.",
              icon: "🔥",
            }, {
              title: "Fast, Friendly Delivery",
              desc: "Piping hot at your door in minutes.",
              icon: "🚚",
            }].map((f, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  padding: 18,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
                }}
              >
                <div style={{ fontSize: 26 }}>{f.icon}</div>
                <h3 style={{ margin: "10px 0 6px", fontSize: 18 }}>{f.title}</h3>
                <p style={{ margin: 0, opacity: 0.85, fontSize: 14 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Menu Preview */}
        <section
          id="menu"
          style={{
            maxWidth: 1200,
            width: "100%",
            margin: "18px auto 0",
            padding: "0 28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
            <h2 style={{ margin: 0, fontSize: 28 }}>Signature Pizzas</h2>
            <span style={{ opacity: 0.7, fontSize: 14 }}>/ crowd favorites</span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 18,
            }}
          >
            {[{
              name: "Margherita",
              desc: "San Marzano, basil, fior di latte, EVOO",
              price: "$13",
            }, {
              name: "Diavola",
              desc: "Spicy soppressata, chili honey, mozzarella",
              price: "$15",
            }, {
              name: "Funghi Truffle",
              desc: "Wild mushrooms, truffle oil, pecorino",
              price: "$16",
            }].map((p, i) => (
              <div
                key={i}
                style={{
                  background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03))",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  padding: 18,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <h3 style={{ margin: 0, fontSize: 18 }}>{p.name}</h3>
                  <strong style={{ color: "#ffd7a8" }}>{p.price}</strong>
                </div>
                <p style={{ margin: "8px 0 12px", opacity: 0.85, fontSize: 14 }}>{p.desc}</p>
                <button
                  style={{
                    padding: "10px 14px",
                    borderRadius: 10,
                    border: "none",
                    cursor: "pointer",
                    background: "linear-gradient(135deg, #ff7a18, #ff3d2e)",
                    color: "#0b0f14",
                    fontWeight: 700,
                    letterSpacing: 0.3,
                    boxShadow: "0 8px 20px rgba(255, 61, 46, 0.25)",
                  }}
                >
                  Add to Order
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section
          style={{
            maxWidth: 1200,
            width: "100%",
            margin: "24px auto 0",
            padding: "0 28px",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {["Best crust in the city!", "My weekly pizza ritual."] .map((q, i) => (
              <blockquote
                key={i}
                style={{
                  margin: 0,
                  padding: 18,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
                }}
              >
                <p style={{ margin: 0, fontSize: 16 }}>“{q}”</p>
                <small style={{ opacity: 0.8 }}>— Local Guide</small>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer
          id="contact"
          style={{
            marginTop: 28,
            padding: "24px 28px 34px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            background:
              "radial-gradient(1000px 200px at 50% -20%, rgba(255, 122, 24, 0.12), transparent 70%)",
          }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div>
              <strong style={{ fontSize: 18 }}>Bella Napoli</strong>
              <p style={{ margin: "8px 0 0", opacity: 0.85 }}>
                123 Via Roma, Downtown • Open daily 11:00–23:00
              </p>
            </div>
            <div style={{ justifySelf: "end", display: "flex", gap: 14 }}>
              <a href="tel:+1234567890" style={{ color: "#ffd7a8", textDecoration: "none" }}>Call</a>
              <a href="mailto:hello@bellanapoli.pizza" style={{ color: "#ffd7a8", textDecoration: "none" }}>Email</a>
              <a href="#order" style={{ color: "#ffd7a8", textDecoration: "none" }}>Order</a>
            </div>
          </div>
          <div style={{ maxWidth: 1200, margin: "14px auto 0", fontSize: 12, opacity: 0.6 }}>
            © {new Date().getFullYear()} Bella Napoli. All rights reserved.
          </div>
        </footer>
      </main>
    );
  }
