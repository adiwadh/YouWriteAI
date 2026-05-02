// Landing.jsx — Beautiful landing page for YouWriteAI

import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { 
  PenLine, 
  Sparkles, 
  FileText, 
  Palette, 
  Download,
  Zap,
  ArrowRight
} from 'lucide-react'

export default function Landing() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="landing">
      {/* Navigation */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="/" className="nav-logo">
          <span className="nav-logo-icon">✍︎</span>
          <span className="nav-logo-text">YouWriteAI</span>
        </a>
        
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#how-it-works">How it Works</a></li>
        </ul>
        
        <div className="nav-cta">
          <Link to="/app" className="btn btn-primary">
            Start Writing <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              AI-Powered Handwriting
            </div>
            
            <h1>
              Transform Your Text Into<br />
              <span>Beautiful Handwriting</span>
            </h1>
            
            <p className="hero-subtitle">
              Create authentic-looking handwritten notes, letters, and documents 
              in seconds. Perfect for students, professionals, and creatives who 
              want that personal touch.
            </p>
            
            <div className="hero-actions">
              <Link to="/app" className="btn btn-primary">
                Try It Free <ArrowRight size={16} />
              </Link>
              <a href="#features" className="btn btn-secondary">
                See How It Works
              </a>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-paper">
                Dear Professor Smith,<br /><br />
                Thank you for the wonderful lecture yesterday. 
                The concepts about neural networks finally clicked!<br /><br />
                Best regards,<br />
                A Happy Student
              </div>
              <div className="hero-card-label">
                <Sparkles size={14} />
                Generated with YouWriteAI
              </div>
            </div>
            
            <div className="hero-floating hero-floating-1">
              <Palette size={16} />
              5+ ink colors
            </div>
            
            <div className="hero-floating hero-floating-2">
              <FileText size={16} />
              Multiple paper styles
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="section-header">
          <h2>Everything You Need</h2>
          <p>
            Powerful features that make creating handwritten content 
            effortless and enjoyable.
          </p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <PenLine size={24} />
            </div>
            <h3>Multiple Handwriting Styles</h3>
            <p>
              Choose from 5 unique handwriting fonts, from casual to elegant, 
              to match your personal style.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <Palette size={24} />
            </div>
            <h3>Custom Ink Colors</h3>
            <p>
              Select from preset colors or use any custom color to make 
              your notes truly yours.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <FileText size={24} />
            </div>
            <h3>Paper Variety</h3>
            <p>
              Ruled, grid, dotted, blank, or vintage paper styles to suit 
              any document type.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <Sparkles size={24} />
            </div>
            <h3>Natural Imperfections</h3>
            <p>
              Adjustable jitter and fatigue settings create authentic 
              human-like variations.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <Zap size={24} />
            </div>
            <h3>Real-Time Preview</h3>
            <p>
              See your handwritten text update instantly as you type and 
              adjust settings.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <Download size={24} />
            </div>
            <h3>PDF Export</h3>
            <p>
              Download your handwritten documents as high-quality PDF files 
              ready for printing.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Create beautiful handwritten content in three simple steps.</p>
        </div>
        
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Type Your Text</h3>
            <p>
              Enter or paste your text in the editor. 
              Works with any content from essays to letters.
            </p>
          </div>
          
          <div className="step">
            <div className="step-number">2</div>
            <h3>Customize Style</h3>
            <p>
              Choose your handwriting style, ink color, paper type, 
              and fine-tune the appearance.
            </p>
          </div>
          
          <div className="step">
            <div className="step-number">3</div>
            <h3>Export & Share</h3>
            <p>
              Download your handwritten document as a PDF 
              ready to print or share.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Start Writing?</h2>
        <p>Join thousands of users creating beautiful handwritten content.</p>
        <Link to="/app" className="btn btn-light">
          Get Started Free <ArrowRight size={16} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span>✍︎</span>
            <span>YouWriteAI</span>
          </div>
          <p className="footer-text">
            Crafted with care for writers everywhere.
          </p>
        </div>
      </footer>
    </div>
  )
}
