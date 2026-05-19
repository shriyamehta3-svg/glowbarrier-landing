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
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-2xl font-medium tracking-tight text-primary">
            GlowBarrier
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('sets')} className="text-sm tracking-wide hover:text-primary transition-colors">Sets</button>
            <button onClick={() => scrollTo('why')} className="text-sm tracking-wide hover:text-primary transition-colors">Why Us</button>
            <button onClick={() => setIsQuizOpen(true)} className="text-sm tracking-wide hover:text-primary transition-colors">Skin Quiz</button>
            <Button variant="outline" size="sm" onClick={() => scrollTo('sets')} className="rounded-full border-border hover:bg-primary/5">Shop Sets</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 md:px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div 
          initial="hidden" animate="visible" variants={stagger}
          className="w-full flex flex-col items-center max-w-4xl"
        >
          <motion.span variants={fadeInUp} className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium mb-6">
            Personalized Skincare For Stressed Skin
          </motion.span>
          <motion.h1 variants={fadeInUp} className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] text-foreground mb-12">
            Repair Your Skin Barrier Without The Guesswork
          </motion.h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full rounded-2xl overflow-hidden aspect-[3/4] md:aspect-[3/2] shadow-xl relative max-w-6xl mb-16"
        >
          <motion.img 
            style={{ scale: heroImageScale }}
            src="/images/hero_editorial.png" 
            alt="Healthy, luminous skin" 
            className="object-cover w-full h-full"
          />
        </motion.div>

        <motion.div 
          initial="hidden" animate="visible" variants={stagger}
          className="max-w-2xl flex flex-col items-center"
        >
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
            Personalized 3-step skincare sets with ceramides, panthenol, and calming ingredients designed for dry, sensitive, irritated, and over-exfoliated skin.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center mb-12">
            <Button size="lg" className="rounded-full text-base h-14 px-10 shadow-md bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => scrollTo('sets')} data-testid="button-hero-shop">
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
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary opacity-70" /> Sets From €79</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Problem Identification */}
      <section className="py-24 md:py-32 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
            className="mb-16 md:mb-24"
          >
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-tight text-foreground max-w-2xl">Does Your Skin Feel Stressed?</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { id: "01", title: "Damaged Skin Barrier", desc: "Tight, irritated skin after cleansing or exfoliation?", target: "barrier-repair" },
              { id: "02", title: "Dry & Sensitive Skin", desc: "Skin feels dry, reactive, or uncomfortable throughout the day?", target: "dry-sensitive" },
              { id: "03", title: "Acne & Irritated Skin", desc: "Breakouts and redness caused by harsh skincare routines?", target: "acne-support" }
            ].map((problem, i) => (
              <motion.div 
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
              >
                <div 
                  className="h-full cursor-pointer group bg-muted/50 rounded-2xl p-10 md:p-12 transition-all hover:bg-muted/80 hover:shadow-sm"
                  onClick={() => scrollTo(problem.target)}
                  data-testid={`card-problem-${i}`}
                >
                  <div className="font-serif text-5xl text-primary/20 mb-8">{problem.id}</div>
                  <h3 className="font-serif text-2xl mb-4 text-foreground">{problem.title}</h3>
                  <p className="text-muted-foreground mb-12 text-lg leading-relaxed">{problem.desc}</p>
                  <span className="text-primary font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                    Explore solution <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Sets */}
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
              id: "barrier-repair",
              tag: "Barrier Repair",
              name: "The Recovery Set",
              bestFor: "Damaged skin barrier, redness, and dehydration.",
              includes: ["Gentle Cleanser", "Calming Serum", "Ceramide Moisturizer"],
              ingredients: ["Ceramides", "Panthenol", "Glycerin"],
              price: 79,
              oldPrice: 99,
              image: "/images/set_barrier_skin.png",
              reviews: "142",
              rating: 4.9
            },
            {
              id: "dry-sensitive",
              tag: "Dry & Sensitive",
              name: "The Hydration Set",
              bestFor: "Dry, tight, reactive, and flaky skin.",
              includes: ["Hydrating Cleanser", "Barrier Essence", "Rich Ceramide Cream"],
              ingredients: ["Ceramides", "Squalane", "Oat Extract"],
              price: 89,
              oldPrice: 109,
              image: "/images/set_dry_skin.png",
              reviews: "98",
              rating: 4.8
            },
            {
              id: "acne-support",
              tag: "Acne Support",
              name: "The Clarifying Set",
              bestFor: "Acne-prone and over-exfoliated skin needing balance.",
              includes: ["Purifying Cleanser", "Niacinamide Serum", "Light Gel Cream"],
              ingredients: ["Panthenol", "Niacinamide", "Centella"],
              price: 84,
              oldPrice: 104,
              image: "/images/set_acne_skin.png",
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

                <div className="grid grid-cols-2 gap-8 py-8 border-y border-border/60">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">Includes</span>
                    <ul className="space-y-2">
                      {set.includes.map(item => (
                        <li key={item} className="text-sm md:text-base flex items-center gap-2 text-foreground">
                          <span className="w-1 h-1 rounded-full bg-primary/40"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-4">Key Ingredients</span>
                    <div className="flex flex-col gap-2">
                      {set.ingredients.map(ing => (
                        <span key={ing} className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium w-fit">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-serif text-foreground">€{set.price}</span>
                    <span className="text-lg text-muted-foreground line-through mb-1">€{set.oldPrice}</span>
                  </div>
                </div>

                <Button size="lg" className="w-full rounded-full h-14 text-lg shadow-md bg-primary text-primary-foreground hover:bg-primary/90" data-testid={`button-shop-${set.id}`}>
                  Shop {set.name}
                </Button>
              </div>
            </motion.div>
          ))}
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
        <div className="w-full overflow-hidden bg-primary text-primary-foreground py-4 flex whitespace-nowrap">
          <div className="animate-marquee inline-block whitespace-nowrap text-sm font-medium tracking-wide">
            Vegan Friendly &nbsp;·&nbsp; Cruelty Free &nbsp;·&nbsp; Fragrance-Free &nbsp;·&nbsp; Dermatologist-Tested &nbsp;·&nbsp; Non-Comedogenic &nbsp;·&nbsp; Free Shipping Over €50 &nbsp;·&nbsp; 30-Day Returns &nbsp;·&nbsp; Sensitive Skin Friendly &nbsp;·&nbsp; 
            Vegan Friendly &nbsp;·&nbsp; Cruelty Free &nbsp;·&nbsp; Fragrance-Free &nbsp;·&nbsp; Dermatologist-Tested &nbsp;·&nbsp; Non-Comedogenic &nbsp;·&nbsp; Free Shipping Over €50 &nbsp;·&nbsp; 30-Day Returns &nbsp;·&nbsp; Sensitive Skin Friendly &nbsp;·&nbsp;
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section className="py-24 md:py-32 px-6">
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
              {[...Array(5)].map((_, j) => <Star key={j} className="w-6 h-6 fill-current" />)}
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-center text-foreground pb-6 border-b border-border/60">
              Over 800 5-Star Reviews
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
      <section className="py-24 md:py-32 px-6 text-center bg-primary text-primary-foreground">
        <h2 className="font-serif text-[clamp(2rem,5vw,4.5rem)] mb-8 max-w-3xl mx-auto leading-tight">Support Your Skin Barrier With A Simpler Routine</h2>
        <p className="text-xl opacity-80 mb-12 max-w-2xl mx-auto font-light">Skip the trial-and-error and shop skincare sets designed around your skin concerns.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" className="rounded-full h-14 px-10 text-lg bg-background text-foreground hover:bg-background/90" onClick={() => scrollTo('sets')} data-testid="button-final-shop">
            Shop Bundles From €79
          </Button>
          <Button size="lg" variant="outline" className="rounded-full h-14 px-10 text-lg border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" onClick={() => setIsQuizOpen(true)} data-testid="button-final-quiz">
            Take The Skin Quiz
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background">
        <div className="w-full overflow-hidden border-b border-background/10 py-5">
          <div className="animate-marquee inline-block whitespace-nowrap text-sm font-light tracking-wide opacity-80">
            Free Shipping Over €50 &nbsp;·&nbsp; 30-Day Returns &nbsp;·&nbsp; Sensitive Skin Friendly &nbsp;·&nbsp; Vegan Friendly &nbsp;·&nbsp; Cruelty Free &nbsp;·&nbsp; Fragrance-Free Options &nbsp;·&nbsp; Dermatologist-Tested &nbsp;·&nbsp; Non-Comedogenic &nbsp;·&nbsp; Personalized Product Match &nbsp;·&nbsp;
            Free Shipping Over €50 &nbsp;·&nbsp; 30-Day Returns &nbsp;·&nbsp; Sensitive Skin Friendly &nbsp;·&nbsp; Vegan Friendly &nbsp;·&nbsp; Cruelty Free &nbsp;·&nbsp; Fragrance-Free Options &nbsp;·&nbsp; Dermatologist-Tested &nbsp;·&nbsp; Non-Comedogenic &nbsp;·&nbsp; Personalized Product Match &nbsp;·&nbsp;
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6 text-sm opacity-60 font-light tracking-wide">
          <p>GlowBarrier &nbsp;|&nbsp; © 2025 GlowBarrier Skincare</p>
          <div className="flex gap-8">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms</a>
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
                <h3 className="font-serif text-2xl text-center mb-8 text-foreground">How many products are in your routine?</h3>
                {['1-2 (I keep it basic)', '3-4 (Looking for a solid system)', '5+ (I layer a lot of products)', 'Not sure, it changes daily'].map((option, i) => (
                  <Button key={i} variant="outline" className="w-full justify-start h-auto py-5 px-6 rounded-2xl font-normal text-left whitespace-normal border-border/80 hover:border-primary/40 hover:bg-primary/5 text-base" onClick={() => setQuizStep(3)}>
                    {option}
                  </Button>
                ))}
              </div>
            )}
            {quizStep === 3 && (
              <div className="text-center animate-in zoom-in-95 duration-700 py-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8 text-primary">
                  <Shield className="w-10 h-10" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-3xl mb-4 text-foreground">The Recovery Set</h3>
                <p className="text-muted-foreground mb-10 text-lg leading-relaxed">Based on your answers, your skin needs gentle, restorative care to rebuild its natural defenses.</p>
                <Button className="w-full rounded-full h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-md" onClick={() => { setIsQuizOpen(false); scrollTo('barrier-repair'); }}>
                  View Your Match
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}} />
    </div>
  );
}
