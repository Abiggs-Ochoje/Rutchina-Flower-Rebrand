import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, ArrowRight, MessageCircle, MapPin, Truck, Heart, Search, Plus, Minus, Instagram, Facebook, Phone, ChevronRight } from "lucide-react";
import "./index.css";

const WA = "234703815661";
const waLink = (text = "Hello Rutchina Flowers, I'd like to place an order.") =>
  `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

const products = [
  { id: 1, name: "Scarlet Romance", category: "Bouquets", price: 45000, tag: "Best Seller", image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Golden Bloom Box", category: "Gift Boxes", price: 65000, tag: "New", image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "Classic White Roses", category: "Fresh Flowers", price: 38000, tag: "Fresh", image: "https://images.unsplash.com/photo-1495231916356-a86217efff12?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "Sunshine Arrangement", category: "Arrangements", price: 55000, tag: "Popular", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "Blush Garden Bouquet", category: "Bouquets", price: 48000, tag: "Fresh", image: "https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "Luxury Mixed Roses", category: "Fresh Flowers", price: 85000, tag: "Luxury", image: "https://images.unsplash.com/photo-1455582916367-25f75bfc6710?auto=format&fit=crop&w=900&q=85" },
  { id: 7, name: "Petite Love Gift", category: "Gifts", price: 30000, tag: "Gift Pick", image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=900&q=85" },
  { id: 8, name: "Red & White Signature", category: "Arrangements", price: 72000, tag: "Signature", image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85" }
];

const categories = ["All", "Fresh Flowers", "Bouquets", "Arrangements", "Gifts", "Gift Boxes"];

function money(n) { return `₦${n.toLocaleString()}`; }

function Header({ cartCount }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const nav = [{ to: "/", label: "Home" }, { to: "/shop", label: "Shop" }, { to: "/about", label: "About" }, { to: "/contact", label: "Contact" }];
  return <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
    <div className="bg-brand-black text-white text-xs sm:text-sm py-2">
      <div className="container-rutchina flex items-center justify-between gap-3">
        <span className="font-semibold">Fresh flowers • Wholesale & retail • Nationwide delivery</span>
        <a href={waLink()} className="hidden sm:inline font-bold text-brand-yellow">Order on WhatsApp →</a>
      </div>
    </div>
    <div className="container-rutchina flex h-20 items-center justify-between">
      <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
        <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-red text-2xl">🌹</span>
        <span className="leading-none"><strong className="block font-display text-xl">Rutchina</strong><small className="font-bold uppercase tracking-[.25em] text-brand-red">Flowers</small></span>
      </Link>
      <nav className="hidden md:flex items-center gap-8">
        {nav.map(n => <Link key={n.to} to={n.to} className={`font-semibold transition hover:text-brand-red ${location.pathname === n.to ? "text-brand-red" : ""}`}>{n.label}</Link>)}
      </nav>
      <div className="flex items-center gap-2">
        <Link to="/shop" className="hidden sm:grid h-11 w-11 place-items-center rounded-full hover:bg-brand-cream"><Search size={19} /></Link>
        <Link to="/cart" className="relative grid h-11 w-11 place-items-center rounded-full bg-brand-yellow">
          <ShoppingBag size={20} />{cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand-red text-[10px] font-bold text-white">{cartCount}</span>}
        </Link>
        <button className="md:hidden grid h-11 w-11 place-items-center" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <nav className="md:hidden border-t bg-white px-5 py-5">
      {nav.map(n => <Link onClick={() => setOpen(false)} key={n.to} to={n.to} className="block border-b py-4 font-bold">{n.label}</Link>)}
      <a href={waLink()} className="btn-primary mt-5 w-full">Order on WhatsApp <MessageCircle size={18} /></a>
    </nav>}
  </header>
}

function Footer() {
  return <footer className="bg-brand-black text-white">
    <div className="container-rutchina grid gap-12 py-16 md:grid-cols-4">
      <div className="md:col-span-2">
        <div className="flex items-center gap-2"><span className="text-3xl">🌹</span><span className="font-display text-2xl">Rutchina Flowers</span></div>
        <p className="mt-5 max-w-md text-white/65 leading-7">Fresh flowers, beautiful bouquets, thoughtful gifts and premium arrangements for every occasion. Available wholesale and retail.</p>
        <a href={waLink()} className="btn-primary mt-6">Chat on WhatsApp <MessageCircle size={18} /></a>
      </div>
      <div><h4 className="font-bold text-brand-yellow">Quick Links</h4><div className="mt-5 space-y-3 text-white/70">
        <Link className="block hover:text-white" to="/shop">Shop flowers</Link><Link className="block hover:text-white" to="/about">About us</Link><Link className="block hover:text-white" to="/contact">Contact</Link><Link className="block hover:text-white" to="/cart">Cart</Link>
      </div></div>
      <div><h4 className="font-bold text-brand-yellow">Visit Us</h4><p className="mt-5 text-sm leading-7 text-white/70">Giwa Shopping Complex, Ikoyi, Lagos State.<br /><br />Sapphire Gardens Estate, Ibeju-Lekki, Lagos State.</p></div>
    </div>
    <div className="border-t border-white/10"><div className="container-rutchina flex flex-col gap-3 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Rutchina Flowers. All rights reserved.</span><span>24hr nationwide delivery available.</span></div></div>
  </footer>
}

function ProductCard({ p, add }) {
  return <article className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
    <Link to={`/product/${p.id}`} className="relative block aspect-[4/4.4] overflow-hidden bg-brand-cream">
      <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold">{p.tag}</span>
    </Link>
    <div className="p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-brand-red">{p.category}</p>
      <Link to={`/product/${p.id}`}><h3 className="mt-1 font-display text-xl">{p.name}</h3></Link>
      <div className="mt-4 flex items-center justify-between gap-3"><strong>{money(p.price)}</strong><button onClick={() => add(p)} className="grid h-10 w-10 place-items-center rounded-full bg-brand-black text-white transition hover:bg-brand-red" aria-label={`Add ${p.name} to cart`}><Plus size={18} /></button></div>
    </div>
  </article>
}

function Home({ add }) {
  return <>
    <section className="relative overflow-hidden bg-brand-cream">
      <div className="container-rutchina grid min-h-[650px] items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
        <div className="relative z-10">
          <span className="eyebrow">Fresh • Elegant • Delivered</span>
          <h1 className="max-w-2xl font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">Flowers that make <span className="text-brand-red">moments</span> unforgettable.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-black/65">Shop fresh flowers, signature bouquets, stunning arrangements and thoughtful gifts — for yourself or someone special.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link className="btn-primary" to="/shop">Shop Fresh Flowers <ArrowRight size={18} /></Link><a className="btn-dark" href={waLink("Hello Rutchina Flowers, I need help choosing flowers.")}>Talk to a florist <MessageCircle size={18} /></a></div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-black/10 pt-6"><div><strong className="block text-2xl">24hr</strong><span className="text-xs text-black/55">Delivery</span></div><div><strong className="block text-2xl">2</strong><span className="text-xs text-black/55">Lagos locations</span></div><div><strong className="block text-2xl">W + R</strong><span className="text-xs text-black/55">Wholesale & retail</span></div></div>
        </div>
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-brand-yellow sm:h-40 sm:w-40"></div>
          <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-brand-red"></div>
          <img src="./Images/hero-img.jpg" className="relative aspect-[4/5] w-full rounded-[3rem] object-cover shadow-soft" alt="Fresh floral bouquet" />
          <div className="absolute bottom-6 left-6 rounded-2xl bg-white p-4 shadow-xl"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-brand-yellow">✿</span><div><b className="block">Freshly picked</b><span className="text-xs text-black/55">Made with love in Lagos</span></div></div></div>
        </div>
      </div>
    </section>
    <section className="container-rutchina py-20">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="eyebrow">Shop by mood</span><h2 className="font-display text-4xl sm:text-5xl">Find your perfect bloom</h2></div><Link to="/shop" className="font-bold text-brand-red">View all flowers <ChevronRight className="inline" size={18} /></Link></div>
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Fresh Flowers", "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=700&q=85"],
          ["Bouquets", "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=700&q=85"],
          ["Arrangements", "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=700&q=85"],
          ["Gifts", "https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=700&q=85"]
        ].map(([name, img]) => <Link to={`/shop?category=${encodeURIComponent(name)}`} key={name} className="group relative overflow-hidden rounded-3xl aspect-[3/4]"><img src={img} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" alt={name} /><div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div><h3 className="absolute bottom-5 left-5 font-display text-2xl text-white">{name}</h3></Link>)}
      </div>
    </section>
    <section className="bg-brand-red py-16 text-white"><div className="container-rutchina grid gap-8 md:grid-cols-3"><div className="flex gap-4"><Truck className="shrink-0 text-brand-yellow" size={30} /><div><h3 className="font-bold text-lg">24hr Nationwide Delivery</h3><p className="mt-1 text-sm text-white/75">Fast, careful delivery across Nigeria.</p></div></div><div className="flex gap-4"><Heart className="shrink-0 text-brand-yellow" size={30} /><div><h3 className="font-bold text-lg">Made for Every Moment</h3><p className="mt-1 text-sm text-white/75">Birthdays, weddings, anniversaries & more.</p></div></div><div className="flex gap-4"><ShoppingBag className="shrink-0 text-brand-yellow" size={30} /><div><h3 className="font-bold text-lg">Wholesale & Retail</h3><p className="mt-1 text-sm text-white/75">Great deals for individuals and businesses.</p></div></div></div></section>
    <section className="container-rutchina py-20"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="eyebrow">Customer favourites</span><h2 className="font-display text-4xl sm:text-5xl">Beautiful blooms, ready to order</h2></div><Link to="/shop" className="btn-dark">Explore shop <ArrowRight size={18} /></Link></div><div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{products.slice(0, 4).map(p => <ProductCard key={p.id} p={p} add={add} />)}</div></section>
    <section className="container-rutchina pb-20"><div className="overflow-hidden rounded-[2rem] bg-brand-black p-8 text-white sm:p-12 lg:flex lg:items-center lg:justify-between"><div><span className="eyebrow">For businesses & events</span><h2 className="max-w-2xl font-display text-4xl">Need flowers in bulk?</h2><p className="mt-4 max-w-xl text-white/65">Ask us about wholesale pricing, event flowers, recurring orders and custom arrangements.</p></div><a href={waLink("Hello Rutchina Flowers, I want to enquire about wholesale flowers.")} className="btn-primary mt-8 lg:mt-0">Request wholesale quote <ArrowRight size={18} /></a></div></section>
  </>
}

function Shop({ add }) {
  const [filter, setFilter] = useState("All"); const [q, setQ] = useState("");
  const filtered = products.filter(p => (filter === "All" || p.category === filter) && p.name.toLowerCase().includes(q.toLowerCase()));
  return <main className="container-rutchina py-12 sm:py-16"><div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><span className="eyebrow">Rutchina collection</span><h1 className="font-display text-5xl">Shop fresh flowers</h1><p className="mt-3 text-black/60">Retail and wholesale-friendly selections.</p></div><div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2" size={18} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search flowers..." className="w-full rounded-full border border-black/10 py-3 pl-11 pr-5 outline-none focus:border-brand-red sm:w-72" /></div></div>
    <div className="my-8 flex gap-2 overflow-x-auto pb-2">{categories.map(c => <button key={c} onClick={() => setFilter(c)} className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold ${filter === c ? "bg-brand-black text-white" : "bg-brand-cream hover:bg-brand-yellow"}`}>{c}</button>)}</div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{filtered.map(p => <ProductCard key={p.id} p={p} add={add} />)}</div>
    {filtered.length === 0 && <div className="py-24 text-center"><p className="font-display text-3xl">No flowers found.</p><button onClick={() => { setFilter("All"); setQ("") }} className="mt-4 font-bold text-brand-red">Clear filters</button></div>}
  </main>
}

function Product({ add }) {
  const id = Number(useLocation().pathname.split("/").pop()); const p = products.find(x => x.id === id) || products[0];
  return <main className="container-rutchina py-10 sm:py-16"><div className="grid gap-10 lg:grid-cols-2"><div className="overflow-hidden rounded-[2rem] bg-brand-cream"><img src={p.image} className="aspect-square h-full w-full object-cover" alt={p.name} /></div><div className="flex flex-col justify-center"><span className="eyebrow">{p.category}</span><h1 className="font-display text-5xl">{p.name}</h1><p className="mt-5 text-3xl font-extrabold">{money(p.price)}</p><p className="mt-6 max-w-xl leading-8 text-black/65">A beautiful Rutchina selection designed to arrive fresh and make an instant impression. We can also tailor colours, quantities and presentation to your occasion.</p><div className="mt-8 grid gap-3 sm:grid-cols-2"><button onClick={() => add(p)} className="btn-primary">Add to cart <ShoppingBag size={18} /></button><a href={waLink(`Hello Rutchina Flowers, I want to order ${p.name}.`)} className="btn-dark">Order on WhatsApp <MessageCircle size={18} /></a></div><div className="mt-10 grid gap-4 border-t pt-8 sm:grid-cols-2"><div><b className="block">Freshness promise</b><span className="text-sm text-black/55">Freshly prepared for delivery.</span></div><div><b className="block">Nationwide delivery</b><span className="text-sm text-black/55">Ask us about your location.</span></div></div></div></div></main>
}

function Cart({ cart, setCart }) {
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const change = (id, d) => setCart(c => c.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty + d) } : x));
  return <main className="container-rutchina py-12 sm:py-16"><span className="eyebrow">Your order</span><h1 className="font-display text-5xl">Shopping cart</h1>{cart.length === 0 ? <div className="py-20 text-center"><div className="text-6xl">🌷</div><p className="mt-5 font-display text-3xl">Your cart is empty</p><Link to="/shop" className="btn-primary mt-6">Shop flowers <ArrowRight size={18} /></Link></div> : <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]"><div className="space-y-4">{cart.map(x => <div key={x.id} className="flex gap-4 rounded-2xl border p-4"><img src={x.image} className="h-28 w-24 rounded-xl object-cover" alt={x.name} /><div className="min-w-0 flex-1"><p className="text-xs font-bold uppercase text-brand-red">{x.category}</p><h3 className="mt-1 font-display text-xl">{x.name}</h3><p className="mt-2 font-bold">{money(x.price)}</p><div className="mt-3 flex items-center gap-2"><button onClick={() => change(x.id, -1)} className="grid h-8 w-8 place-items-center rounded-full border"><Minus size={14} /></button><span className="w-6 text-center font-bold">{x.qty}</span><button onClick={() => change(x.id, 1)} className="grid h-8 w-8 place-items-center rounded-full border"><Plus size={14} /></button></div></div><button onClick={() => setCart(c => c.filter(i => i.id !== x.id))} className="self-start text-xs font-bold text-brand-red">Remove</button></div>)}</div><div className="h-fit rounded-3xl bg-brand-cream p-6"><h2 className="font-display text-2xl">Order summary</h2><div className="mt-6 flex justify-between border-b pb-4"><span>Subtotal</span><b>{money(total)}</b></div><p className="mt-4 text-sm text-black/55">Delivery fee is confirmed based on destination.</p><a href={waLink(`Hello Rutchina Flowers, I'd like to order: ${cart.map(x => `${x.name} x${x.qty}`).join(", ")}. Estimated total: ${money(total)}.`)} className="btn-primary mt-6 w-full">Checkout on WhatsApp <MessageCircle size={18} /></a></div></div>}</main>
}

function About() {
  return <main><section className="bg-brand-cream"><div className="container-rutchina grid min-h-[500px] items-center gap-10 py-16 lg:grid-cols-2"><div><span className="eyebrow">About Rutchina</span><h1 className="font-display text-5xl sm:text-6xl">We believe flowers should feel <span className="text-brand-red">special.</span></h1><p className="mt-6 max-w-xl text-lg leading-8 text-black/65">Rutchina Flowers brings fresh, beautiful flowers to people, homes, events and businesses across Nigeria. From a single bouquet to wholesale orders, we make gifting simple and memorable.</p></div><img src="https://images.unsplash.com/photo-1508610048659-a06b669e2df3?auto=format&fit=crop&w=1100&q=90" className="aspect-[4/3] w-full rounded-[2rem] object-cover" alt="Rutchina Flowers arrangement" /></div></section><section className="container-rutchina grid gap-12 py-20 md:grid-cols-3"><div><div className="text-4xl">🌼</div><h2 className="mt-5 font-display text-2xl">Freshness first</h2><p className="mt-3 leading-7 text-black/60">We curate fresh blooms and prepare orders with care so every arrangement looks its best.</p></div><div><div className="text-4xl">🎁</div><h2 className="mt-5 font-display text-2xl">Made for moments</h2><p className="mt-3 leading-7 text-black/60">Birthdays, proposals, weddings, condolences, celebrations and just-because surprises.</p></div><div><div className="text-4xl">🤝</div><h2 className="mt-5 font-display text-2xl">Wholesale ready</h2><p className="mt-3 leading-7 text-black/60">Retailers, decorators, event planners and businesses can enquire about bulk orders.</p></div></section></main>
}

function Contact() {
  return <main className="container-rutchina py-12 sm:py-16"><div className="grid gap-10 lg:grid-cols-2"><div><span className="eyebrow">Let's talk flowers</span><h1 className="font-display text-5xl sm:text-6xl">Contact Rutchina Flowers</h1><p className="mt-5 max-w-xl text-lg leading-8 text-black/60">Need a bouquet, event arrangement, gift or wholesale order? Send us a message and we'll help you choose.</p><div className="mt-10 space-y-5"><a href={waLink()} className="flex items-center gap-4 rounded-2xl bg-brand-cream p-5"><MessageCircle className="text-brand-red" /><span><b className="block">WhatsApp</b><small>0703815661 • 08051125881</small></span></a><div className="flex items-center gap-4 rounded-2xl border p-5"><MapPin className="text-brand-red" /><span><b className="block">Lagos locations</b><small>Giwa Shopping Complex, Ikoyi • Sapphire Gardens Estate, Ibeju-Lekki</small></span></div><div className="flex items-center gap-4 rounded-2xl border p-5"><Instagram className="text-brand-red" /><span><b className="block">Instagram</b><small>@rutchina_flowers</small></span></div><div className="flex items-center gap-4 rounded-2xl border p-5"><Facebook className="text-brand-red" /><span><b className="block">Facebook</b><small>rutchinaflowers</small></span></div></div></div><div className="rounded-[2rem] bg-brand-black p-7 text-white sm:p-10"><h2 className="font-display text-3xl">Quick enquiry</h2><p className="mt-2 text-white/55">Your message will open in WhatsApp for quick response.</p><form className="mt-8 space-y-4" onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget); window.open(waLink(`Hello Rutchina Flowers. My name is ${f.get("name")}. I need help with: ${f.get("message")}`), "_blank") }}><input name="name" required placeholder="Your name" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 outline-none placeholder:text-white/35 focus:border-brand-yellow" /><input name="phone" placeholder="Phone number" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 outline-none placeholder:text-white/35 focus:border-brand-yellow" /><textarea name="message" required rows="6" placeholder="Tell us what flowers you need..." className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 outline-none placeholder:text-white/35 focus:border-brand-yellow"></textarea><button className="btn-primary w-full">Send on WhatsApp <MessageCircle size={18} /></button></form></div></div></main>
}

function App() {
  const [cart, setCart] = useState([]);
  const add = (p) => setCart(c => { const found = c.find(x => x.id === p.id); return found ? c.map(x => x.id === p.id ? { ...x, qty: x.qty + 1 } : x) : [...c, { ...p, qty: 1 }] });
  return <><Header cartCount={cart.reduce((s, x) => s + x.qty, 0)} /><Routes><Route path="/" element={<Home add={add} />} /><Route path="/shop" element={<Shop add={add} />} /><Route path="/product/:id" element={<Product add={add} />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} /></Routes><Footer /><a href={waLink()} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-brand-red text-white shadow-2xl transition hover:scale-105"><MessageCircle /></a></>
}

createRoot(document.getElementById("root")).render(<BrowserRouter><App /></BrowserRouter>);
