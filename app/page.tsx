import Nav from "@/components/Nav";
import Story from "@/components/Story";
import Reveal from "@/components/Reveal";
import LaterImage from "@/components/LaterImage";

const MENU = [
  { name: "The Classic Ember", desc: "Beef · cheddar · tomato", price: "$12.90", src: "/images/08-burger-full.webp" },
  { name: "Double Smash", desc: "Two patties · onion", price: "$15.50", src: "/images/15-burger-double.webp" },
  { name: "Forest Melt", desc: "Mushroom · swiss", price: "$14.20", src: "/images/16-burger-mushroom.webp" },
];

export default function Home() {
  return (
    <>
      <div className="progress" />
      <Nav />
      <Story />

      {/* MENU */}
      <section className="menu" id="menu">
        <div className="sec-head reveal">
          <h2>
            Our menu,
            <br />
            made to order.
          </h2>
          <p>Every burger is grilled over open flame and stacked by hand the moment you order.</p>
        </div>
        <div className="grid">
          {MENU.map((item) => (
            <div className="card reveal" key={item.name}>
              <div className="thumb">
                <LaterImage src={item.src} alt={item.name} loading="lazy" />
              </div>
              <h4>{item.name}</h4>
              <div className="row">
                <span>{item.desc}</span>
                <b>{item.price}</b>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT BAND */}
      <section className="band" id="about">
        <div className="reveal">
          <div className="eyebrow" style={{ color: "#cbbfb3" }}>Our story</div>
          <h2>Fire, patience and good ingredients.</h2>
          <p>
            We started with one grill and one rule: nothing frozen, nothing rushed. Today every Ember &amp; Bun
            kitchen still cooks over real flame.
          </p>
          <a className="btn" href="#contact">Find a location</a>
        </div>
        <div className="ph-img reveal">
          <LaterImage src="/images/17-kitchen-lifestyle.webp" alt="Chef grilling burgers over open flame" loading="lazy" />
        </div>
      </section>

      <footer id="contact">
        <span>© 2026 Ember &amp; Bun</span>
        <span>hello@emberandbun.com · Instagram · TikTok</span>
      </footer>

      <a className="fab" href="#menu" aria-label="Order">
        <svg className="icon" viewBox="0 0 24 24">
          <path d="M5 7h14l-1.5 12h-11z" />
          <path d="M9 7a3 3 0 0 1 6 0" />
        </svg>
      </a>

      <Reveal />
    </>
  );
}
