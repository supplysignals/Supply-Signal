import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Zap, 
  Shield, 
  Globe, 
  CheckCircle2, 
  BarChart3, 
  Menu,
  X,
  Users,
  BookOpen,
  MessageSquare,
  TrendingUp,
  Lock,
  ArrowLeft,
  CreditCard
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';

const LogoIcon = ({ className = "w-5 h-5 text-white" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M5 19L9 5M10 19L14 5M15 19L19 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg-base text-white overflow-hidden selection:bg-brand-blue/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-x-0 border-t-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
              <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
                <LogoIcon className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">Supply Signal</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#blueprint" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">The Blueprint</a>
              <a href="#community" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Community</a>
              <a href="#wins" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Member Wins</a>
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <button 
                onClick={() => navigate('/checkout')}
                className="glow-effect bg-bg-surface px-5 py-2.5 rounded-full text-sm font-medium text-white hover:bg-bg-surface-hover transition-colors flex items-center gap-2"
              >
                Join the Network <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-300 hover:text-white"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass-panel border-t border-border-subtle">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#blueprint" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>The Blueprint</a>
              <a href="#community" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>Community</a>
              <a href="#wins" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>Member Wins</a>
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full text-left px-3 py-2 text-base font-medium text-brand-teal"
              >
                Join the Network
              </button>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-semibold tracking-wide uppercase mb-6">
                <Lock className="w-3 h-3" /> Limited to 1,000 Members
              </span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Master the Secondary <br className="hidden md:block" />
              <span className="text-gradient">Hardware Market.</span>
            </motion.h1>

            <motion.p 
              className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Get the exact blueprint, sourcing frameworks, and pricing intelligence to source, flip, and broker enterprise networking equipment for massive margins.
            </motion.p>

            {/* Action Bar */}
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full sm:w-auto bg-gradient-brand text-white px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)]"
              >
                Get Instant Access <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto glass-panel text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/5 transition-colors">
                View the Curriculum
              </button>
            </motion.div>

            <motion.div 
              className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-gray-500 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-teal" /> Step-by-Step Blueprint</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-teal" /> Private Discord Community</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-teal" /> Sourcing Frameworks</span>
            </motion.div>
          </div>
        </section>

        {/* Trust Layer */}
        <section className="border-y border-border-subtle bg-bg-surface/50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">$15M+</div>
                <div className="text-sm text-gray-400 font-medium">Member Deal Volume</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">1,000</div>
                <div className="text-sm text-brand-teal font-medium">Maximum Network Capacity</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">120+</div>
                <div className="text-sm text-gray-400 font-medium">Proven Sourcing Strategies</div>
              </div>
            </div>
          </div>
        </section>

        {/* The AI Boom & Exclusivity Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-64 h-64 bg-brand-purple/10 blur-[80px] rounded-full" />
              <h3 className="text-2xl font-bold mb-4 relative z-10">Limited to 1,000 Members.</h3>
              <p className="text-gray-400 leading-relaxed mb-6 relative z-10">
                To ensure every member has ample opportunity and to maintain the high quality of our network, Supply Signal is strictly limited to 1,000 members. This prevents market saturation and protects the margins of everyone inside.
              </p>
              <p className="text-gray-400 leading-relaxed relative z-10">
                Once capacity is reached, the doors will close and new applicants will be placed on a waitlist. We prioritize the success and profitability of our current members over endless expansion.
              </p>
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">A Recession-Proof Asset Class.</h2>
              <p className="text-lg text-gray-400 leading-relaxed mb-6">
                The AI boom is driving unprecedented demand. Hyperscale data centers are expanding at breakneck speed, creating a massive, continuous secondary market for enterprise networking gear.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                While other industries slow down, the demand for high-end switches, routers, and optics only accelerates. Hardware is the physical backbone of the AI revolution—and we are the ones supplying it.
              </p>
            </div>
          </div>
        </section>

        {/* Problem -> Solution Section */}
        <section id="blueprint" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">The secondary market is a black box.</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Gatekept Vendors</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">The best suppliers don't advertise. If you don't know who holds the inventory, you can't compete.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Blind Pricing</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Without pricing intelligence, you either overpay for hardware or leave massive margins on the table when selling.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Zero Support</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Trying to navigate enterprise IT procurement alone leads to costly mistakes and burned bridges.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/10 blur-[80px] rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold mb-8 relative z-10">The <span className="text-gradient">Supply Signal</span> Advantage.</h2>
              <ul className="space-y-6 relative z-10">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-teal flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white mb-1">Sourcing Mastery</strong>
                    <span className="text-gray-400 text-sm">Learn the exact frameworks to find, vet, and negotiate with top-tier suppliers and liquidators on your own.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-teal flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white mb-1">Live Pricing Intelligence</strong>
                    <span className="text-gray-400 text-sm">Learn exactly how to price Cisco, Juniper, and Arista gear to maximize your spread.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-teal flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white mb-1">The Deal Desk Community</strong>
                    <span className="text-gray-400 text-sm">Post your RFQs and let the community help you source, price, and close deals in real-time.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Inside the Blueprint */}
        <section className="py-24 bg-bg-surface border-y border-border-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Everything you need to scale.</h2>
              <p className="text-gray-400 text-lg">We've documented the exact systems used to broker millions in network hardware. No fluff, just execution.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-border-strong to-transparent" />

              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto bg-bg-base border border-border-strong rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                  <BookOpen className="w-10 h-10 text-brand-purple" />
                </div>
                <h3 className="text-xl font-semibold mb-3">1. The Video Blueprint</h3>
                <p className="text-gray-400 text-sm">Step-by-step modules covering market fundamentals, identifying high-margin parts, and structuring deals safely.</p>
              </div>

              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto bg-bg-base border border-border-strong rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                  <Globe className="w-10 h-10 text-brand-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3">2. Sourcing & Negotiation</h3>
                <p className="text-gray-400 text-sm">Skip years of trial and error. Learn the exact scripts and strategies to build your own network of trusted wholesale channels.</p>
              </div>

              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto bg-bg-base border border-border-strong rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                  <MessageSquare className="w-10 h-10 text-brand-teal" />
                </div>
                <h3 className="text-xl font-semibold mb-3">3. The Private Discord</h3>
                <p className="text-gray-400 text-sm">Join hundreds of active brokers. Ask pricing questions, share inventory, and partner on large RFQs.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Value Props (Bento Grid) */}
        <section id="community" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Unfair Advantage</h2>
            <p className="text-gray-400 text-lg">What happens inside the Supply Signal community.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 glass-panel p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <TrendingUp className="w-10 h-10 text-brand-purple mb-6" />
              <h3 className="text-2xl font-bold mb-3">Live Deal Desk</h3>
              <p className="text-gray-400 max-w-md">Got a massive BOM (Bill of Materials) from a client? Drop it in the Deal Desk channel. Our experts and community members will help you price it, source it, and maximize your margin.</p>
            </div>
            
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Shield className="w-10 h-10 text-brand-teal mb-6" />
              <h3 className="text-2xl font-bold mb-3">Scam Prevention</h3>
              <p className="text-gray-400">The secondary market has bad actors. We maintain a live blacklist of fake vendors and scammers to keep your capital safe.</p>
            </div>

            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Zap className="w-10 h-10 text-brand-blue mb-6" />
              <h3 className="text-2xl font-bold mb-3">Market Alerts</h3>
              <p className="text-gray-400">Get notified when specific high-demand optics or switches hit the secondary market at blowout prices.</p>
            </div>

            <div className="md:col-span-2 glass-panel p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 to-brand-teal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Users className="w-10 h-10 text-white mb-6" />
              <h3 className="text-2xl font-bold mb-3">Zero-Fee Deal Closure Support</h3>
              <p className="text-gray-400 max-w-md">Need help getting a deal across the finish line? Our core team members will step in to help you close complex deals, negotiate with buyers, and secure your margin—at absolutely zero additional fee.</p>
            </div>
          </div>
        </section>

        {/* Recent Member Wins (Replaces Live Inventory) */}
        <section id="wins" className="py-24 bg-bg-surface border-y border-border-subtle overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="text-3xl font-bold mb-4">Recent Member Wins</h2>
                <p className="text-gray-400">Real deals sourced and closed by the Supply Signal community this week.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-strong text-sm text-gray-400">
                    <th className="pb-4 font-medium px-4">Hardware</th>
                    <th className="pb-4 font-medium px-4">Sourced For</th>
                    <th className="pb-4 font-medium px-4">Sold For</th>
                    <th className="pb-4 font-medium px-4">Turnaround</th>
                    <th className="pb-4 font-medium px-4 text-right">Net Margin</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { part: '4x Catalyst 9300-48P', buy: '$6,200', sell: '$9,800', time: '3 Days', margin: '+$3,600' },
                    { part: '200x 100G LR4 Optics', buy: '$12,000', sell: '$18,500', time: '5 Days', margin: '+$6,500' },
                    { part: '1x Nexus 93180YC-EX', buy: '$3,100', sell: '$5,200', time: '24 Hours', margin: '+$2,100' },
                    { part: 'Lot of Juniper EX4300', buy: '$4,500', sell: '$8,000', time: '1 Week', margin: '+$3,500' },
                  ].map((item, i) => (
                    <tr key={i} className="border-b border-border-subtle hover:bg-bg-surface-hover transition-colors">
                      <td className="py-4 px-4 font-mono text-white">{item.part}</td>
                      <td className="py-4 px-4 text-gray-400">{item.buy}</td>
                      <td className="py-4 px-4 text-gray-400">{item.sell}</td>
                      <td className="py-4 px-4 text-gray-400">{item.time}</td>
                      <td className="py-4 px-4 text-right">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-brand-teal/10 text-brand-teal border border-brand-teal/20">
                          {item.margin}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-16 text-center">Success Stories</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-panel p-8 rounded-2xl">
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg text-gray-300 mb-6 italic">"I had zero experience in telecom hardware. The blueprint walked me through exactly what to look for. I closed my first $12k switch deal in week 3 just by applying the sourcing frameworks and connecting with a buyer in the Discord."</p>
              <div>
                <div className="font-semibold text-white">Marcus T.</div>
                <div className="text-sm text-gray-500">Independent Broker</div>
              </div>
            </div>
            
            <div className="glass-panel p-8 rounded-2xl">
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg text-gray-300 mb-6 italic">"I run an MSP and we used to buy everything direct from distribution. The negotiation scripts and pricing intelligence saved us $45,000 on our last data center refresh. The ROI on this community is absurd."</p>
              <div>
                <div className="font-semibold text-white">Sarah L.</div>
                <div className="text-sm text-gray-500">MSP Owner</div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-brand opacity-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full bg-brand-blue/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Stop leaving money on the table.</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Get the blueprint, master the sourcing frameworks, and start brokering high-margin hardware today.</p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                Join Supply Signal <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-sm text-gray-400 mt-4 sm:mt-0 sm:ml-4">Instant access to Discord & Course.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-bg-surface border-t border-border-subtle pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 rounded bg-gradient-brand flex items-center justify-center">
                  <LogoIcon className="w-3 h-3 text-white" />
                </div>
                <span className="font-bold text-lg tracking-tight">Supply Signal</span>
              </div>
              <p className="text-gray-400 text-sm max-w-xs mb-6">
                The premier community and educational platform for the secondary IT hardware market.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#blueprint" className="hover:text-white transition-colors">The Blueprint</a></li>
                <li><Link to="/support" className="hover:text-white transition-colors">Discord Community</Link></li>
                <li><a href="#blueprint" className="hover:text-white transition-colors">Sourcing Frameworks</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#wins" className="hover:text-white transition-colors">Success Stories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><Link to="/support" className="hover:text-white transition-colors">Contact Support</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Earnings Disclaimer</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border-strong pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Supply Signal. All rights reserved.</p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>Source.</span>
              <span>Scale.</span>
              <span>Succeed.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Checkout() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'affirm' | 'klarna'>('card');
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-bg-base text-white selection:bg-brand-blue/30">
      {/* Minimal Header */}
      <header className="border-b border-border-subtle bg-bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
              <LogoIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Supply Signal</span>
          </div>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Left Column: Order Summary */}
          <div className="lg:col-span-5 lg:col-start-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl font-bold mb-2">Complete Your Order</h1>
              <p className="text-gray-400 mb-8">You're seconds away from joining the premier hardware brokering network.</p>

              <div className="glass-panel p-6 rounded-2xl mb-8">
                <h3 className="font-semibold text-lg mb-4 border-b border-border-subtle pb-4">What You're Getting Today:</h3>
                
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-white">The Module Blueprint</strong>
                        <span className="text-gray-400 text-sm">Full A-Z course on sourcing and flipping.</span>
                      </div>
                    </div>
                    <span className="text-gray-500 line-through text-sm">$997</span>
                  </li>
                  <li className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-white">Sourcing & Negotiation Playbook</strong>
                        <span className="text-gray-400 text-sm">Exact scripts to find and vet your own suppliers.</span>
                      </div>
                    </div>
                    <span className="text-gray-500 line-through text-sm">$1,997</span>
                  </li>
                  <li className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-white">Private Discord Access</strong>
                        <span className="text-gray-400 text-sm">Live deal desk and community support.</span>
                      </div>
                    </div>
                    <span className="text-gray-500 line-through text-sm">$497</span>
                  </li>
                </ul>

                <div className="border-t border-border-subtle pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Total Value</span>
                    <span className="text-gray-500 line-through">$3,491</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Today's Price</span>
                    <span className="text-3xl font-bold text-gradient">$600</span>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-4 text-sm text-gray-400 bg-bg-surface p-4 rounded-xl border border-border-subtle">
                <Shield className="w-8 h-8 text-brand-teal flex-shrink-0" />
                <p><strong>Secure Checkout.</strong> Your payment information is encrypted and securely processed via Stripe.</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Payment Form */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-bg-surface border border-border-strong p-6 md:p-8 rounded-3xl shadow-2xl"
            >
              <h2 className="text-xl font-bold mb-6">Payment Details</h2>
              
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="you@example.com" 
                    className="w-full bg-bg-base border border-border-strong rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1.5">We'll send your login details here.</p>
                </div>

                <div className="border-t border-border-subtle my-6" />

                {/* Payment Method Selector */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-3">Payment Method</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button 
                      type="button" 
                      onClick={() => setPaymentMethod('card')}
                      className={`border rounded-xl py-3 text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                        paymentMethod === 'card' 
                          ? 'border-brand-blue bg-brand-blue/10 text-white' 
                          : 'border-border-strong bg-bg-base hover:bg-bg-surface-hover text-gray-400 hover:text-white'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" /> Card
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setPaymentMethod('affirm')}
                      className={`border rounded-xl py-3 text-sm font-semibold transition-all flex items-center justify-center ${
                        paymentMethod === 'affirm' 
                          ? 'border-brand-blue bg-brand-blue/10 text-white' 
                          : 'border-border-strong bg-bg-base hover:bg-bg-surface-hover text-gray-400 hover:text-white'
                      }`}
                    >
                      Affirm
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setPaymentMethod('klarna')}
                      className={`border rounded-xl py-3 text-sm font-semibold transition-all flex items-center justify-center ${
                        paymentMethod === 'klarna' 
                          ? 'border-brand-blue bg-brand-blue/10 text-white' 
                          : 'border-border-strong bg-bg-base hover:bg-bg-surface-hover text-gray-400 hover:text-white'
                      }`}
                    >
                      Klarna
                    </button>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <>
                    {/* Card Info */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1.5">Card Information</label>
                      <div className="relative">
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input 
                          type="text" 
                          placeholder="0000 0000 0000 0000" 
                          className="w-full bg-bg-base border border-border-strong rounded-t-xl px-4 py-3 pl-12 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all relative z-10"
                          required
                        />
                      </div>
                      <div className="flex -mt-px">
                        <input 
                          type="text" 
                          placeholder="MM / YY" 
                          className="w-1/2 bg-bg-base border border-border-strong rounded-bl-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all relative z-10"
                          required
                        />
                        <input 
                          type="text" 
                          placeholder="CVC" 
                          className="w-1/2 bg-bg-base border border-border-strong border-l-0 rounded-br-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all relative z-10"
                          required
                        />
                      </div>
                    </div>

                    {/* Name on Card */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1.5">Name on Card</label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full bg-bg-base border border-border-strong rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                        required
                      />
                    </div>
                  </>
                )}

                {paymentMethod === 'affirm' && (
                  <div className="bg-bg-base border border-border-strong rounded-xl p-6 text-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-black font-bold text-xl">a</span>
                    </div>
                    <h3 className="text-white font-semibold mb-2">Pay over time with Affirm</h3>
                    <p className="text-sm text-gray-400">
                      You will be redirected to Affirm to securely complete your purchase. You can choose to pay in 4 interest-free payments or monthly installments.
                    </p>
                  </div>
                )}

                {paymentMethod === 'klarna' && (
                  <div className="bg-bg-base border border-border-strong rounded-xl p-6 text-center">
                    <div className="w-12 h-12 bg-[#FFB3C7] rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-black font-bold text-xl">K.</span>
                    </div>
                    <h3 className="text-white font-semibold mb-2">Pay later with Klarna</h3>
                    <p className="text-sm text-gray-400">
                      You will be redirected to Klarna to securely complete your purchase. You can split your purchase into 4 interest-free payments.
                    </p>
                  </div>
                )}

                {/* Submit Button */}
                <button 
                  type="submit"
                  className="w-full bg-gradient-brand text-white font-bold text-lg py-4 rounded-xl mt-8 hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-[0_0_30px_-10px_rgba(59,130,246,0.5)]"
                >
                  <Lock className="w-5 h-5" /> 
                  {paymentMethod === 'card' ? 'Pay $600.00' : `Pay with ${paymentMethod === 'affirm' ? 'Affirm' : 'Klarna'}`}
                </button>
                
                <p className="text-center text-xs text-gray-500 mt-4">
                  By confirming your purchase, you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            </motion.div>
          </div>

        </div>
      </main>
    </div>
  );
}

function Support() {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-bg-base text-white selection:bg-brand-blue/30">
      {/* Minimal Header */}
      <header className="border-b border-border-subtle bg-bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
              <LogoIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Supply Signal</span>
          </div>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">How can we help?</h1>
          <p className="text-xl text-gray-400">Get in touch with the Supply Signal team.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Email Support */}
          <a 
            href="mailto:team@supplysignals.io"
            className="glass-panel p-8 rounded-3xl group hover:bg-bg-surface-hover transition-colors text-center block"
          >
            <div className="w-16 h-16 mx-auto bg-brand-blue/10 border border-brand-blue/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-8 h-8 text-brand-blue" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Email Support</h3>
            <p className="text-gray-400 mb-6">For account issues, billing, or general inquiries.</p>
            <span className="text-brand-blue font-medium group-hover:underline">team@supplysignals.io</span>
          </a>

          {/* Discord Support */}
          <a 
            href="/checkout"
            onClick={(e) => {
              e.preventDefault();
              navigate('/checkout');
            }}
            className="glass-panel p-8 rounded-3xl group hover:bg-bg-surface-hover transition-colors text-center block"
          >
            <div className="w-16 h-16 mx-auto bg-brand-purple/10 border border-brand-purple/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8 text-brand-purple" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Discord Community</h3>
            <p className="text-gray-400 mb-6">For deal desk help, pricing checks, and networking.</p>
            <span className="text-brand-purple font-medium group-hover:underline">Join the Discord</span>
          </a>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </Router>
  );
}
