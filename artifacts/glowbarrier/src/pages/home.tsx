import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { 
  Star, 
  Shield, 
  FlaskConical, 
  ListOrdered, 
  Heart, 
  CheckCircle, 
  Lightbulb,
  ArrowRight,
  Droplet,
  Leaf,
  Wind,
  Microscope,
  Package,
  RotateCcw,
  Instagram,
  ShoppingBag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);

  const { scrollYProgress } = useScroll();
  const heroImageScale = useTransform(scrollYProgress, [0, 0.2], [1.05, 1]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const singleProducts = [
    { name: "Gentle Cleanser", subtitle: "Barrier-safe daily cleanse", volume: "120ml", price: 28, tag: "Cleanser", image: "/images/single_cleanser.png" },
    { name: "Calming Serum", subtitle: "Ceramide + panthenol concentrate", volume: "30ml", price: 38, tag: "Serum", image: "/images/single_serum_calming.png" },
    { name: "Ceramide Moisturizer", subtitle: "Rich barrier-repair cream", volume: "50ml", price: 34, tag: "Moisturizer", image: "/images/single_moisturizer.png" },
    { name: "Niacinamide Serum", subtitle: "Balancing + pore-support serum", volume: "30ml", price: 35, tag: "Serum", image: "/images/single_serum_niacinamide.png" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-2xl font-medium tracking-tight text-primary">
            GlowBarrier
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('sets')} className="text-sm tracking-wide hover:text-primary transition-colors">Our Products</button>
            <button onClick={() => scrollTo('why')} className="text-sm tracking-wide hover:text-primary transition-colors">Why Us</button>
            <button onClick={() => setIsQuizOpen(true)} className="text-sm tracking-wide hover:text-primary transition-colors">Skin Quiz</button>
            <Button variant="outline" size="sm" onClick={() => scrollTo('sets')} className="rounded-full border-border hover:bg-primary/5">Shop Sets</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 w-full flex flex-col items-center">
        <div className="relative w-full h-[85vh] rounded-b-3xl overflow-hidden mb-12 shadow-sm bg-muted/30">
          <motion.img 
            style={{ scale: heroImageScale }}
            src="/images/hero_protagonist.png" 
            alt="GlowBarrier Campaign" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent flex flex-col justify-end p-8 md:p-16 lg:p-24 text-white">
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] font-medium mb-4 text-white/90">
              Personalized Skincare For Stressed Skin
            </span>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] max-w-4xl text-white">
              Repair Your Skin Barrier Without The Guesswork
            </h1>
          </div>
        </div>

        <motion.div 
          initial="hidden" animate="visible" variants={stagger}
          className="max-w-3xl mx-auto flex flex-col items-center text-center px-4"
        >
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
            Personalized barrier-support skincare designed for stressed, dry, sensitive, and over-exfoliated skin.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center mb-10">
            <Button size="lg" className="rounded-full text-base h-14 px-10 shadow-md bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => scrollTo('featured-set')} data-testid="button-hero-shop">
              Shop Barrier Repair Set
            </Button>
            <Button size="lg" variant="outline" className="rounded-full text-base h-14 px-10 border-border hover:bg-primary/5" onClick={() => setIsQuizOpen(true)} data-testid="button-hero-quiz">
              Take The 30-Second Skin Quiz
            </Button>
          </motion.div>
          <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary opacity-70" /> Fragrance-Free</span>
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary opacity-70" /> Non-Comedogenic</span>
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary opacity-70" /> Free Shipping Over €50</span>
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary opacity-70" /> 30-Day Returns</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Ecommerce Module */}
      <section id="featured-set" className="py-24 md:py-32 bg-card/50" data-testid="section-featured-set">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-[60%]">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-lg">
                <img src="/images/barrier_set_group.png" alt="Barrier Repair Set" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="w-full lg:w-[40%] flex flex-col items-start">
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-3">Barrier Repair Set</h2>
              <p className="text-lg text-muted-foreground mb-6">Complete 3-step routine for stressed, damaged skin</p>
              
              <div className="flex items-center gap-2 mb-8 pb-8 border-b border-border/60 w-full">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-sm font-medium text-muted-foreground">4.9 (142 reviews)</span>
              </div>

              <div className="mb-8 w-full">
                <div className="space-y-4 text-foreground/90">
                  <div className="flex justify-between items-center text-sm md:text-base border-b border-border/30 pb-2">
                    <span className="font-medium">Gentle Cleanser</span>
                    <span className="text-muted-foreground">120ml</span>
                  </div>
                  <div className="flex justify-between items-center text-sm md:text-base border-b border-border/30 pb-2">
                    <span className="font-medium">Calming Serum</span>
                    <span className="text-muted-foreground">30ml</span>
                  </div>
                  <div className="flex justify-between items-center text-sm md:text-base pb-2">
                    <span className="font-medium">Ceramide Moisturizer</span>
                    <span className="text-muted-foreground">50ml</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-10">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">Ceramides + Panthenol</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">Supports stressed skin</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">3-step routine</span>
              </div>

              <div className="flex items-end gap-3 mb-8">
                <span className="text-4xl font-serif text-foreground">€79</span>
                <span className="text-lg text-muted-foreground line-through mb-1">€99</span>
              </div>

              <Button size="lg" className="w-full rounded-full h-14 text-lg font-medium shadow-md bg-foreground text-background hover:bg-foreground/90 mb-4" data-testid="button-add-to-cart">
                Add To Cart
              </Button>
              <p className="text-xs text-center text-muted-foreground w-full mb-8">Free shipping over €50 · 30-day returns</p>
              
              <div className="flex justify-between w-full text-sm font-medium">
                <button onClick={() => scrollTo('sets')} className="text-muted-foreground hover:text-foreground transition-colors">Explore other sets ↓</button>
                <button onClick={() => setIsQuizOpen(true)} className="text-primary hover:text-primary/80 transition-colors">Find My Match →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Identification */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
            className="mb-16 md:mb-24"
          >
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-tight text-foreground max-w-2xl">Does Your Skin Feel Stressed?</h2>
          </motion.div>
          
          <div className="flex flex-col lg:flex-row gap-6 lg:h-[620px]">
            {/* First Card - 50% width */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
              className="w-full lg:w-1/2 h-[420px] lg:h-full"
            >
              <div 
                className="h-full cursor-pointer group rounded-3xl overflow-hidden relative transition-all hover:shadow-xl"
                onClick={() => scrollTo('featured-set')}
                data-testid="card-problem-0"
              >
                <img src="/images/problem_barrier.png" alt="Damaged Skin Barrier" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-10 md:p-14 text-white">
                  <div className="font-serif text-[120px] leading-none text-white/10 absolute top-4 right-8 select-none pointer-events-none">01</div>
                  <div />
                  <div className="relative z-10">
                    <h3 className="font-serif text-3xl md:text-4xl mb-4">Damaged Skin Barrier</h3>
                    <p className="text-white/75 text-lg leading-relaxed max-w-sm mb-8">Tight, irritated skin after cleansing or exfoliation?</p>
                    <span className="text-white font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                      Explore solution <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Second and Third Cards - stacked right */}
            <div className="w-full lg:w-1/2 flex flex-col gap-6 lg:h-full">
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.8 } } }}
                className="h-[300px] lg:h-1/2"
              >
                <div 
                  className="h-full cursor-pointer group rounded-3xl overflow-hidden relative transition-all hover:shadow-xl"
                  onClick={() => scrollTo('dry-sensitive')}
                  data-testid="card-problem-1"
                >
                  <img src="/images/problem_dry.png" alt="Dry & Sensitive Skin" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-between p-10 text-white">
                    <div className="font-serif text-[100px] leading-none text-white/10 absolute -top-2 right-6 select-none pointer-events-none">02</div>
                    <div />
                    <div className="relative z-10">
                      <h3 className="font-serif text-2xl md:text-3xl mb-3">Dry & Sensitive Skin</h3>
                      <p className="text-white/75 leading-relaxed max-w-sm mb-6">Skin feels dry, reactive, or uncomfortable throughout the day?</p>
                      <span className="text-white font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                        Explore solution <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.8 } } }}
                className="h-[300px] lg:h-1/2"
              >
                <div 
                  className="h-full cursor-pointer group rounded-3xl overflow-hidden relative transition-all hover:shadow-xl"
                  onClick={() => scrollTo('acne-support')}
                  data-testid="card-problem-2"
                >
                  <img src="/images/problem_acne.png" alt="Acne & Irritated Skin" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-between p-10 text-white">
                    <div className="font-serif text-[100px] leading-none text-white/10 absolute -top-2 right-6 select-none pointer-events-none">03</div>
                    <div />
                    <div className="relative z-10">
                      <h3 className="font-serif text-2xl md:text-3xl mb-3">Acne & Irritated Skin</h3>
                      <p className="text-white/75 leading-relaxed max-w-sm mb-6">Breakouts and redness caused by harsh skincare routines?</p>
                      <span className="text-white font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                        Explore solution <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Sets — Hydration + Clarifying only */}
      <section id="sets" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="text-center mb-20 md:mb-32"
        >
          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] mb-6 text-foreground">Your 3-Step Skincare Set</h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">Curated routines that eliminate the guesswork and focus on gentle, effective recovery.</p>
        </motion.div>

        <div className="space-y-32 md:space-y-48">
          {[
            {
              id: "dry-sensitive",
              tag: "Dry & Sensitive",
              name: "The Hydration Set",
              bestFor: "Dry, tight, reactive, and flaky skin.",
              includes: ["Hydrating Cleanser", "Barrier Essence", "Rich Ceramide Cream"],
              volumes: ["120ml", "30ml", "50ml"],
              ingredients: ["Ceramides", "Squalane", "Oat Extract"],
              price: 89,
              oldPrice: 109,
              image: "/images/set_hydration.png",
              reviews: "98",
              rating: 4.8
            },
            {
              id: "acne-support",
              tag: "Acne Support",
              name: "The Clarifying Set",
              bestFor: "Acne-prone and over-exfoliated skin needing balance.",
              includes: ["Purifying Cleanser", "Niacinamide Serum", "Light Gel Cream"],
              volumes: ["120ml", "30ml", "50ml"],
              ingredients: ["Panthenol", "Niacinamide", "Centella"],
              price: 99,
              oldPrice: 119,
              image: "/images/set_clarifying.png",
              reviews: "115",
              rating: 4.8
            }
          ].map((set, i) => (
            <motion.div 
              key={set.id} id={set.id}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}
              className={`flex flex-col md:flex-row gap-12 lg:gap-24 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-1/2">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-muted shadow-lg">
                  <img src={set.image} alt={set.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-8">
                <div>
                  <span className="text-xs uppercase tracking-[0.15em] font-medium text-muted-foreground block mb-4">{set.tag}</span>
                  <h3 className="font-serif text-4xl md:text-5xl mb-4 text-foreground">{set.name}</h3>
                  <p className="text-lg text-muted-foreground mb-6">Best for: <span className="text-foreground">{set.bestFor}</span></p>
                  <div className="flex items-center gap-2 mb-8">
                    <div className="flex text-primary">
                      {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">{set.rating} ({set.reviews} reviews)</span>
                  </div>
                </div>

                <div className="py-8 border-t border-border/60">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">Includes</span>
                  <div className="space-y-3">
                    {set.includes.map((item, idx) => (
                      <div key={item} className="flex justify-between items-center text-sm border-b border-border/30 pb-3 last:border-0 last:pb-0">
                        <span className="text-foreground font-medium">{item}</span>
                        <span className="text-muted-foreground">{set.volumes[idx]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-3">Key Ingredients</span>
                  <div className="flex flex-wrap gap-2">
                    {set.ingredients.map(ing => (
                      <span key={ing} className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="py-6 border-y border-border/60">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">Why This Set Works</span>
                  <ul className="space-y-3">
                    {["Supports stressed skin recovery", "Simplifies your routine to 3 steps", "Reduces product layering confusion", "Formulated for sensitive skin support"].map(item => (
                      <li key={item} className="text-sm flex items-start gap-2 text-foreground">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">How To Use</span>
                  <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm font-medium text-foreground bg-primary/5 p-3 rounded-xl border border-border/40 w-fit">
                    <span className="px-2 py-1 bg-background rounded-md shadow-sm whitespace-nowrap">1. Cleanse</span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground" />
                    <span className="px-2 py-1 bg-background rounded-md shadow-sm whitespace-nowrap">2. Apply Serum</span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground" />
                    <span className="px-2 py-1 bg-background rounded-md shadow-sm whitespace-nowrap">3. Moisturize</span>
                  </div>
                </div>

                <div className="flex items-end gap-3 pt-4">
                  <span className="text-4xl font-serif text-foreground">€{set.price}</span>
                  <span className="text-lg text-muted-foreground line-through mb-1">€{set.oldPrice}</span>
                </div>

                <Button size="lg" className="w-full rounded-full h-14 text-lg shadow-md bg-primary text-primary-foreground hover:bg-primary/90" data-testid={`button-shop-${set.id}`}>
                  Add To Cart — €{set.price}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Also Available Individually */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="mb-16"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-xs uppercase tracking-[0.15em] font-medium text-muted-foreground block mb-3">Single Products</span>
                <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] text-foreground">Also Available Individually</h2>
                <p className="text-muted-foreground mt-3 text-lg">Already have some products? Add exactly what your skin needs.</p>
              </div>
              <ShoppingBag className="w-8 h-8 text-primary/30 hidden md:block" strokeWidth={1.2} />
            </div>
          </motion.div>

          {/* Auto-scrolling product carousel */}
          <div className="overflow-hidden -mx-6">
            <div className="flex animate-marquee-products" style={{ width: "max-content" }}>
              {[...singleProducts, ...singleProducts].map((product, i) => (
                <div
                  key={`${product.name}-${i}`}
                  className="w-72 shrink-0 mx-3 bg-background rounded-2xl shadow-sm border border-border/40 hover:shadow-md transition-shadow flex flex-col overflow-hidden group"
                  data-testid={i < singleProducts.length ? `card-single-product-${i}` : undefined}
                >
                  <div className="w-full aspect-[3/4] bg-muted/30 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">{product.tag} · {product.volume}</span>
                    <h4 className="font-serif text-xl text-foreground mb-1">{product.name}</h4>
                    <p className="text-sm text-muted-foreground mb-4 flex-1">{product.subtitle}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-border/40">
                      <span className="font-serif text-2xl text-foreground">€{product.price}</span>
                      <Button size="sm" variant="outline" className="rounded-full text-xs h-8 px-4 border-border hover:bg-primary/5">
                        Add To Cart
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hero Ingredients Section */}
      <section className="py-24 md:py-32 bg-card" data-testid="section-ingredients">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-foreground mb-6">Formulated Around Four Hero Ingredients</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Every GlowBarrier set is built on a minimal stack of clinically-studied barrier-support ingredients.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Droplet, name: "Ceramides", desc: "Rebuilds and strengthens the skin's protective barrier." },
              { icon: Leaf, name: "Panthenol", desc: "Calms inflammation and supports skin hydration." },
              { icon: Droplet, name: "Glycerin", desc: "Attracts and locks moisture deep into skin layers." },
              { icon: FlaskConical, name: "Niacinamide", desc: "Helps balance skin tone and reduce redness." },
            ].map(({ icon: Icon, name, desc }) => (
              <div key={name} className="bg-background rounded-2xl p-8 shadow-sm border border-border/30 text-center flex flex-col items-center">
                <Icon className="w-6 h-6 text-primary mb-6" strokeWidth={1.5} />
                <h4 className="text-sm font-bold uppercase tracking-widest text-foreground mb-4">{name}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why GlowBarrier */}
      <section id="why" className="py-24 md:py-32 bg-primary/5">
        <div className="max-w-7xl mx-auto px-6 mb-20">
          <div className="text-center mb-20">
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-foreground">Why GlowBarrier?</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-16">
            {[
              { icon: FlaskConical, title: "Personalized matching", desc: "Sets tailored to your specific skin concern." },
              { icon: ListOrdered, title: "Minimal 3-steps", desc: "No complicated routines. Just what works." },
              { icon: Shield, title: "Barrier-support", desc: "Ingredients focused on skin recovery." },
              { icon: Heart, title: "For sensitive skin", desc: "Dermatologically tested gentle formulas." },
              { icon: CheckCircle, title: "Non-comedogenic", desc: "Hydrating but won't clog your pores." },
              { icon: Lightbulb, title: "Reduces confusion", desc: "Formulated to work perfectly together." }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-start md:items-center md:text-center">
                <feature.icon className="w-8 h-8 text-primary mb-6" strokeWidth={1.5} />
                <h4 className="font-serif text-xl mb-3 text-foreground">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Ticker */}
        <div className="w-full overflow-hidden bg-primary text-primary-foreground py-4">
          <div className="flex whitespace-nowrap">
            <div className="animate-marquee inline-flex shrink-0 whitespace-nowrap text-sm font-medium tracking-wide gap-0">
              <span>Vegan Friendly &nbsp;·&nbsp; Cruelty Free &nbsp;·&nbsp; Fragrance-Free &nbsp;·&nbsp; Dermatologist-Tested &nbsp;·&nbsp; Non-Comedogenic &nbsp;·&nbsp; Free Shipping Over €50 &nbsp;·&nbsp; 30-Day Returns &nbsp;·&nbsp; Sensitive Skin Friendly &nbsp;·&nbsp;</span>
            </div>
            <div className="animate-marquee inline-flex shrink-0 whitespace-nowrap text-sm font-medium tracking-wide gap-0" aria-hidden>
              <span>Vegan Friendly &nbsp;·&nbsp; Cruelty Free &nbsp;·&nbsp; Fragrance-Free &nbsp;·&nbsp; Dermatologist-Tested &nbsp;·&nbsp; Non-Comedogenic &nbsp;·&nbsp; Free Shipping Over €50 &nbsp;·&nbsp; 30-Day Returns &nbsp;·&nbsp; Sensitive Skin Friendly &nbsp;·&nbsp;</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section className="py-24 md:py-32 px-6 bg-background">
        <div className="max-w-4xl mx-auto rounded-3xl bg-accent p-12 md:p-20 text-center">
          <h2 className="font-serif text-[clamp(2rem,3vw,3rem)] mb-6 text-foreground">Need help finding your match?</h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Take our 30-second skin quiz and get matched with the right skincare set based on your skin concerns.
          </p>
          <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg border-primary/20 hover:bg-primary/5 bg-transparent" onClick={() => setIsQuizOpen(true)} data-testid="button-mid-quiz">
            Find My Match
          </Button>
        </div>
      </section>

      {/* Social Proof */}
      <section className="pt-16 pb-24 md:pb-32 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center mb-16 md:mb-24">
            <div className="flex gap-2 text-primary mb-6">
              {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-center text-foreground">
              Early favorites from our growing community
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "My skin finally felt calm after simplifying my routine. The redness went down in days.", author: "Sofia M.", location: "Copenhagen" },
              { text: "I stopped layering random products and found a routine that actually worked for my dry sensitive skin. A lifesaver.", author: "Laura K.", location: "Amsterdam" },
              { text: "The calming serum became my favorite product within weeks. My skin looks completely different.", author: "Marta B.", location: "Berlin" }
            ].map((testimonial, i) => (
              <div key={i} className="bg-background rounded-2xl p-10 md:p-12 shadow-sm border border-border/30">
                <div className="flex text-primary mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="font-serif text-xl italic leading-relaxed mb-8 text-foreground">"{testimonial.text}"</p>
                <div className="text-sm">
                  <span className="font-medium text-foreground">{testimonial.author}</span>
                  <span className="text-muted-foreground ml-2">{testimonial.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative min-h-[70vh] flex flex-col justify-end py-24 md:py-32 px-6 text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/final_cta_protagonist.png" 
            alt="Glowing healthy skin" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-serif text-[clamp(2.5rem,6vw,5rem)] mb-8 leading-[1.1] text-white">
            <span className="block">Stop Guessing.</span>
            <span className="block">Start Healing.</span>
          </h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto font-light">Skip the trial-and-error and shop skincare sets designed around your skin concerns.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="rounded-full h-14 px-10 text-lg bg-background text-foreground hover:bg-background/90" onClick={() => scrollTo('sets')} data-testid="button-final-shop">
              Shop Bundles
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-10 text-lg border-white/40 text-white hover:bg-white/10 hover:text-white" onClick={() => setIsQuizOpen(true)} data-testid="button-final-quiz">
              Take The Skin Quiz
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background">
        <div className="w-full overflow-hidden border-b border-background/10 py-5 bg-foreground">
          <div className="flex whitespace-nowrap">
            <div className="animate-marquee inline-flex shrink-0 whitespace-nowrap text-sm font-light tracking-wide opacity-80 text-background">
              <span>Free Shipping Over €50 &nbsp;·&nbsp; 30-Day Returns &nbsp;·&nbsp; Sensitive Skin Friendly &nbsp;·&nbsp; Vegan Friendly &nbsp;·&nbsp; Cruelty Free &nbsp;·&nbsp; Fragrance-Free Options &nbsp;·&nbsp; Dermatologist-Tested &nbsp;·&nbsp; Non-Comedogenic &nbsp;·&nbsp; Personalized Product Match &nbsp;·&nbsp;</span>
            </div>
            <div className="animate-marquee inline-flex shrink-0 whitespace-nowrap text-sm font-light tracking-wide opacity-80 text-background" aria-hidden>
              <span>Free Shipping Over €50 &nbsp;·&nbsp; 30-Day Returns &nbsp;·&nbsp; Sensitive Skin Friendly &nbsp;·&nbsp; Vegan Friendly &nbsp;·&nbsp; Cruelty Free &nbsp;·&nbsp; Fragrance-Free Options &nbsp;·&nbsp; Dermatologist-Tested &nbsp;·&nbsp; Non-Comedogenic &nbsp;·&nbsp; Personalized Product Match &nbsp;·&nbsp;</span>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 py-20 border-b border-background/10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            <div className="col-span-1">
              <h3 className="font-serif text-2xl text-background mb-4">GlowBarrier</h3>
              <p className="text-background/60 text-sm max-w-xs leading-relaxed">
                Personalized barrier-support skincare for sensitive, stressed skin.
              </p>
            </div>
            
            <div className="col-span-1 flex flex-col gap-4">
              <h4 className="font-medium text-background mb-2">Support</h4>
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors w-fit">Contact Us</a>
              <a href="mailto:support@glowbarrier.com" className="text-sm text-background/60 hover:text-background transition-colors w-fit">support@glowbarrier.com</a>
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors w-fit">FAQ</a>
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors w-fit">Shipping & Returns</a>
            </div>

            <div className="col-span-1 flex flex-col gap-4">
              <h4 className="font-medium text-background mb-2">Company</h4>
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors w-fit">About GlowBarrier</a>
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors w-fit">Ingredient Transparency</a>
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors w-fit">Privacy Policy</a>
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors w-fit">Terms</a>
            </div>

            <div className="col-span-1 flex flex-col gap-4">
              <h4 className="font-medium text-background mb-2">Follow</h4>
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors flex items-center gap-2 w-fit">
                <Instagram className="w-4 h-4" />
                glowbarrier
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-6 text-background/60 mb-12 items-center">
            <div className="flex items-center gap-2"><Leaf className="w-4 h-4" /><span className="text-xs uppercase tracking-wider">Vegan Friendly</span></div>
            <span className="hidden sm:block text-background/20">•</span>
            <div className="flex items-center gap-2"><Heart className="w-4 h-4" /><span className="text-xs uppercase tracking-wider">Cruelty Free</span></div>
            <span className="hidden sm:block text-background/20">•</span>
            <div className="flex items-center gap-2"><Wind className="w-4 h-4" /><span className="text-xs uppercase tracking-wider">Fragrance-Free Options</span></div>
            <span className="hidden sm:block text-background/20">•</span>
            <div className="flex items-center gap-2"><Microscope className="w-4 h-4" /><span className="text-xs uppercase tracking-wider">Dermatologist-Tested</span></div>
            <span className="hidden md:block text-background/20">•</span>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /><span className="text-xs uppercase tracking-wider">Non-Comedogenic</span></div>
            <span className="hidden md:block text-background/20">•</span>
            <div className="flex items-center gap-2"><Package className="w-4 h-4" /><span className="text-xs uppercase tracking-wider">Free Shipping Over €50</span></div>
            <span className="hidden lg:block text-background/20">•</span>
            <div className="flex items-center gap-2"><RotateCcw className="w-4 h-4" /><span className="text-xs uppercase tracking-wider">30-Day Returns</span></div>
          </div>
          
          <div className="flex justify-center text-sm opacity-60 font-light tracking-wide text-background text-center">
            <p>© 2025 GlowBarrier Skincare. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div 
            initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-md border-t border-border/50 z-40 md:hidden"
          >
            <Button size="lg" className="w-full rounded-full h-12 shadow-lg bg-primary text-primary-foreground" onClick={() => scrollTo('sets')} data-testid="button-sticky-mobile">
              Shop From €79
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiz Modal */}
      <Dialog open={isQuizOpen} onOpenChange={setIsQuizOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-3xl overflow-hidden p-0 border-0 bg-background">
          <div className="bg-accent p-8 md:p-10 text-center border-b border-border/50">
            <DialogHeader>
              <DialogTitle className="font-serif text-3xl mb-3 text-center text-foreground">Skin Match Quiz</DialogTitle>
              <DialogDescription className="text-center text-muted-foreground font-medium uppercase tracking-widest text-xs">
                {quizStep < 3 ? `Question ${quizStep + 1} of 3` : "Your Perfect Match"}
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-8 md:p-10">
            {quizStep === 0 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="font-serif text-2xl text-center mb-8 text-foreground">How does your skin feel right after cleansing?</h3>
                {['Tight and uncomfortable', 'Red and irritated', 'A bit dry, but fine', 'Oily and breakout-prone'].map((option, i) => (
                  <Button key={i} variant="outline" className="w-full justify-start h-auto py-5 px-6 rounded-2xl font-normal text-left whitespace-normal border-border/80 hover:border-primary/40 hover:bg-primary/5 text-base" onClick={() => setQuizStep(1)}>
                    {option}
                  </Button>
                ))}
              </div>
            )}
            {quizStep === 1 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="font-serif text-2xl text-center mb-8 text-foreground">What is your primary skin concern?</h3>
                {['Repairing my damaged barrier', 'Soothing redness and acne', 'Deep hydration for dry skin', 'Simplifying my routine'].map((option, i) => (
                  <Button key={i} variant="outline" className="w-full justify-start h-auto py-5 px-6 rounded-2xl font-normal text-left whitespace-normal border-border/80 hover:border-primary/40 hover:bg-primary/5 text-base" onClick={() => setQuizStep(2)}>
                    {option}
                  </Button>
                ))}
              </div>
            )}
            {quizStep === 2 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="font-serif text-2xl text-center mb-8 text-foreground">What is your skin type?</h3>
                {['Dry', 'Sensitive', 'Combination / Oily', 'Not sure'].map((option, i) => (
                  <Button key={i} variant="outline" className="w-full justify-start h-auto py-5 px-6 rounded-2xl font-normal text-left whitespace-normal border-border/80 hover:border-primary/40 hover:bg-primary/5 text-base" onClick={() => setQuizStep(3)}>
                    {option}
                  </Button>
                ))}
              </div>
            )}
            {quizStep === 3 && (
              <div className="space-y-6 text-center animate-in zoom-in duration-500">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-serif text-3xl mb-2 text-foreground">The Hydration Set</h3>
                <p className="text-muted-foreground mb-8 text-lg">Based on your answers, we recommend focusing on barrier repair and gentle hydration.</p>
                <Button size="lg" className="w-full rounded-full h-14 text-lg shadow-md bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => { setIsQuizOpen(false); scrollTo('dry-sensitive'); }}>
                  Shop Your Match
                </Button>
                <button className="text-sm text-muted-foreground hover:text-foreground mt-4 block mx-auto underline underline-offset-4" onClick={() => setQuizStep(0)}>
                  Retake Quiz
                </button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
