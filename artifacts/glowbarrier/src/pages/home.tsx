import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, 
  Droplets, 
  Leaf, 
  Sparkles, 
  Shield, 
  FlaskConical, 
  ListOrdered, 
  Heart, 
  CheckCircle, 
  Lightbulb,
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);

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
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-serif text-xl font-medium tracking-tight text-primary">
            GlowBarrier
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollTo('sets')} className="text-sm font-medium hover:text-primary transition-colors">Skincare Sets</button>
            <button onClick={() => scrollTo('why')} className="text-sm font-medium hover:text-primary transition-colors">Why Us</button>
            <Button variant="outline" size="sm" onClick={() => setIsQuizOpen(true)} className="rounded-full">Take Quiz</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden" animate="visible" variants={stagger}
            className="space-y-6"
          >
            <motion.h1 variants={fadeInUp} className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-foreground">
              Repair Your Skin Barrier Without The Guesswork
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md">
              Personalized 3-step skincare sets with ceramides, panthenol, and calming ingredients designed for dry, sensitive, irritated, and over-exfoliated skin.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="w-full sm:w-auto rounded-full text-base h-12 px-8 shadow-md" onClick={() => scrollTo('sets')} data-testid="button-hero-shop">
                Shop Barrier Repair Set
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full text-base h-12 px-8" onClick={() => setIsQuizOpen(true)} data-testid="button-hero-quiz">
                Take The 30-Second Skin Quiz
              </Button>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-x-6 gap-y-2 pt-6 text-sm text-muted-foreground font-medium">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Fragrance-Free Options</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Non-Comedogenic</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Free Shipping Over €50</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> 30-Day Returns</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Bundles From €79</span>
            </motion.div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-[3/4] shadow-xl"
          >
            <img 
              src="/images/hero.png" 
              alt="GlowBarrier skincare products in a minimalist setting" 
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
          </motion.div>
        </div>
      </section>

      {/* Problem Identification */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-4">Does Your Skin Feel Stressed?</h2>
            <p className="text-muted-foreground text-lg">Identify your concern to find the exact formulation your skin needs to recover.</p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Damaged Skin Barrier", desc: "Tight, irritated skin after cleansing or exfoliation?", target: "barrier-repair" },
              { title: "Dry & Sensitive Skin", desc: "Skin feels dry, reactive, or uncomfortable throughout the day?", target: "dry-sensitive" },
              { title: "Acne & Irritated Skin", desc: "Breakouts and redness caused by harsh skincare routines?", target: "acne-support" }
            ].map((problem, i) => (
              <motion.div 
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } } }}
              >
                <Card 
                  className="h-full cursor-pointer hover:border-primary/50 transition-colors group bg-background"
                  onClick={() => scrollTo(problem.target)}
                  data-testid={`card-problem-${i}`}
                >
                  <CardContent className="p-8 flex flex-col items-center text-center h-full">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                      <Shield className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl mb-3">{problem.title}</h3>
                    <p className="text-muted-foreground mb-6 flex-grow">{problem.desc}</p>
                    <span className="text-primary font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      View Solution <ArrowRight className="w-4 h-4" />
                    </span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Sets */}
      <section id="sets" className="py-24 px-4 max-w-6xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl mb-4">Your 3-Step Skincare Set</h2>
          <p className="text-muted-foreground text-lg">Curated routines that eliminate the guesswork and focus on gentle, effective recovery.</p>
        </motion.div>

        <div className="space-y-24">
          {[
            {
              id: "barrier-repair",
              name: "Barrier Repair Set",
              bestFor: "Damaged skin barrier and dehydration",
              includes: "Gentle Cleanser, Calming Serum, Ceramide Moisturizer",
              ingredients: ["Ceramides", "Panthenol", "Glycerin"],
              price: 79,
              oldPrice: 99,
              image: "/images/set-barrier.png",
              reviews: "142",
              rating: 4.9
            },
            {
              id: "dry-sensitive",
              name: "Dry & Sensitive Set",
              bestFor: "Dry, tight, reactive skin",
              includes: "Hydrating Cleanser, Barrier Essence, Rich Ceramide Cream",
              ingredients: ["Ceramides", "Glycerin", "Squalane"],
              price: 89,
              oldPrice: 109,
              image: "/images/set-dry.png",
              reviews: "98",
              rating: 4.8
            },
            {
              id: "acne-support",
              name: "Acne & Irritated Set",
              bestFor: "Acne-prone and over-exfoliated skin",
              includes: "Purifying Cleanser, Niacinamide Serum, Light Gel Cream",
              ingredients: ["Panthenol", "Niacinamide", "Ceramides"],
              price: 84,
              oldPrice: 104,
              image: "/images/set-acne.png",
              reviews: "115",
              rating: 4.8
            }
          ].map((set, i) => (
            <motion.div 
              key={set.id} id={set.id}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
              className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-1/2">
                <div className="rounded-2xl overflow-hidden aspect-square bg-muted shadow-lg">
                  <img src={set.image} alt={set.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="text-sm font-medium">{set.rating} ({set.reviews} reviews)</span>
                </div>
                
                <div>
                  <h3 className="font-serif text-3xl mb-2">{set.name}</h3>
                  <p className="text-lg text-muted-foreground">Best for: <span className="text-foreground">{set.bestFor}</span></p>
                </div>

                <div className="space-y-4 py-4 border-y border-border">
                  <div>
                    <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground block mb-1">Includes</span>
                    <p>{set.includes}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground block mb-2">Key Ingredients</span>
                    <div className="flex flex-wrap gap-2">
                      {set.ingredients.map(ing => (
                        <span key={ing} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                          <Leaf className="w-3.5 h-3.5" /> {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-end gap-4">
                  <span className="text-3xl font-serif">€{set.price}</span>
                  <span className="text-lg text-muted-foreground line-through mb-1">€{set.oldPrice}</span>
                </div>

                <Button size="lg" className="w-full rounded-full h-14 text-lg shadow-md" data-testid={`button-shop-${set.id}`}>
                  Shop {set.name.split(" ")[0]} Set
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why GlowBarrier */}
      <section id="why" className="py-24 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl mb-4 text-primary">Why GlowBarrier?</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
            {[
              { icon: FlaskConical, title: "Personalized matching", desc: "Sets tailored to your concern." },
              { icon: ListOrdered, title: "Minimal 3-steps", desc: "No complicated 10-step routines." },
              { icon: Shield, title: "Barrier-support", desc: "Ingredients focused on recovery." },
              { icon: Heart, title: "For sensitive skin", desc: "Dermatologically tested formulas." },
              { icon: CheckCircle, title: "Non-comedogenic", desc: "Won't clog your pores." },
              { icon: Lightbulb, title: "Reduces confusion", desc: "Everything works together." }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto rounded-3xl bg-secondary/10 p-8 md:p-16 text-center border border-secondary/20">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">Not Sure Which Set Fits Your Skin?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Take our 30-second skin quiz and get matched with the right skincare set based on your skin concerns.
          </p>
          <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg bg-background" onClick={() => setIsQuizOpen(true)} data-testid="button-mid-quiz">
            Find My Match
          </Button>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl mb-12 text-center">What Customers Are Saying</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { text: "My skin finally felt calm after simplifying my routine.", author: "Sofia M., Copenhagen" },
              { text: "I stopped layering random products and found a routine that actually worked for my dry sensitive skin.", author: "Laura K., Amsterdam" },
              { text: "The calming serum became my favorite product within weeks. My redness is almost gone.", author: "Marta B., Berlin" }
            ].map((testimonial, i) => (
              <Card key={i} className="bg-background shadow-sm border-border/50">
                <CardContent className="p-8">
                  <div className="flex text-amber-400 mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-lg mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <p className="text-sm font-medium text-muted-foreground">— {testimonial.author}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-6 max-w-2xl mx-auto">Support Your Skin Barrier With A Simpler Routine</h2>
        <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">Skip the trial-and-error and shop skincare sets designed around your skin concerns.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" className="rounded-full h-14 px-10 text-lg shadow-md" onClick={() => scrollTo('sets')} data-testid="button-final-shop">
            Shop Bundles From €79
          </Button>
          <Button size="lg" variant="outline" className="rounded-full h-14 px-10 text-lg" onClick={() => setIsQuizOpen(true)} data-testid="button-final-quiz">
            Take The Skin Quiz
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background">
        <div className="border-b border-background/20">
          <div className="max-w-6xl mx-auto px-4 py-8 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-medium opacity-90 text-center">
            <span>Free Shipping Over €50</span>
            <span className="hidden md:inline text-background/30">|</span>
            <span>30-Day Returns</span>
            <span className="hidden md:inline text-background/30">|</span>
            <span>Sensitive Skin Friendly</span>
            <span className="hidden md:inline text-background/30">|</span>
            <span>Personalized Product Match</span>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70">
          <p>© 2025 GlowBarrier Skincare. All rights reserved.</p>
          <div className="flex gap-6">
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
            className="fixed bottom-0 left-0 right-0 p-4 bg-background/90 backdrop-blur-md border-t border-border z-40 md:hidden"
          >
            <Button size="lg" className="w-full rounded-full h-12 shadow-lg" onClick={() => scrollTo('sets')} data-testid="button-sticky-mobile">
              Shop From €79
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiz Modal */}
      <Dialog open={isQuizOpen} onOpenChange={setIsQuizOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-2xl overflow-hidden p-0 border-0">
          <div className="bg-primary/5 p-8 text-center border-b border-border/50">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl mb-2 text-center">Skin Match Quiz</DialogTitle>
              <DialogDescription className="text-center">
                {quizStep < 3 ? `Question ${quizStep + 1} of 3` : "Your Perfect Match"}
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-8">
            {quizStep === 0 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h3 className="font-medium text-lg text-center mb-6">How does your skin feel right after cleansing?</h3>
                {['Tight and uncomfortable', 'Red and irritated', 'A bit dry, but fine', 'Oily and breakout-prone'].map((option, i) => (
                  <Button key={i} variant="outline" className="w-full justify-start h-auto py-4 px-6 rounded-xl font-normal text-left whitespace-normal border-border/60 hover:border-primary/50" onClick={() => setQuizStep(1)}>
                    {option}
                  </Button>
                ))}
              </div>
            )}
            {quizStep === 1 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h3 className="font-medium text-lg text-center mb-6">What is your primary skin concern?</h3>
                {['Repairing my damaged barrier', 'Soothing redness and acne', 'Deep hydration for dry skin', 'Simplifying my routine'].map((option, i) => (
                  <Button key={i} variant="outline" className="w-full justify-start h-auto py-4 px-6 rounded-xl font-normal text-left whitespace-normal border-border/60 hover:border-primary/50" onClick={() => setQuizStep(2)}>
                    {option}
                  </Button>
                ))}
              </div>
            )}
            {quizStep === 2 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h3 className="font-medium text-lg text-center mb-6">How many products are currently in your routine?</h3>
                {['1-2 (I keep it basic)', '3-4 (Looking for a solid system)', '5+ (I layer a lot of products)', 'Not sure, it changes daily'].map((option, i) => (
                  <Button key={i} variant="outline" className="w-full justify-start h-auto py-4 px-6 rounded-xl font-normal text-left whitespace-normal border-border/60 hover:border-primary/50" onClick={() => setQuizStep(3)}>
                    {option}
                  </Button>
                ))}
              </div>
            )}
            {quizStep === 3 && (
              <div className="text-center animate-in zoom-in-95 duration-500 py-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl mb-3">Barrier Repair Set</h3>
                <p className="text-muted-foreground mb-8">Based on your answers, your skin needs gentle, restorative care to rebuild its natural defenses.</p>
                <Button className="w-full rounded-full h-12" onClick={() => { setIsQuizOpen(false); scrollTo('barrier-repair'); }}>
                  View Your Match
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
