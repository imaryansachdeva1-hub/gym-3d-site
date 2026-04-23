import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, Float, Sparkles } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import "./App.css";

const WHATSAPP_LINK = "https://wa.me/919999999999?text=Hi%20I%20want%20to%20know%20more%20about%20the%20gym";

function DumbbellModel() {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.7;
    groupRef.current.rotation.x = Math.sin(t * 1.3) * 0.14;
    groupRef.current.rotation.z = Math.cos(t * 1.1) * 0.08;
    groupRef.current.position.y = Math.sin(t * 1.8) * 0.18;
  });

  return (
    <group ref={groupRef} scale={1.08}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 3.4, 32]} />
        <meshStandardMaterial color="#d9d9d9" metalness={1} roughness={0.15} />
      </mesh>

      {[-1.45, 1.45].map((x) => (
        <mesh key={`outer-${x}`} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.82, 0.82, 0.22, 48]} />
          <meshStandardMaterial color="#020617" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}

      {[-1.75, 1.75].map((x) => (
        <mesh key={`mid-${x}`} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.64, 0.64, 0.18, 48]} />
          <meshStandardMaterial color="#0f172a" metalness={0.88} roughness={0.28} />
        </mesh>
      ))}

      {[-2.0, 2.0].map((x) => (
        <mesh key={`small-${x}`} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.48, 0.48, 0.15, 48]} />
          <meshStandardMaterial color="#1e293b" metalness={0.84} roughness={0.32} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingRings() {
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (ring1.current) {
      ring1.current.rotation.z = t * 0.7;
      ring1.current.rotation.x = Math.sin(t * 0.8) * 0.45;
    }

    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.9;
      ring2.current.rotation.y = Math.cos(t * 0.9) * 0.35;
    }
  });

  return (
    <>
      <mesh ref={ring1} position={[0, 0, -1.4]}>
        <torusGeometry args={[2.8, 0.06, 16, 120]} />
        <meshStandardMaterial
          color="#22c55e"
          emissive="#22c55e"
          emissiveIntensity={1.8}
          metalness={0.9}
          roughness={0.12}
        />
      </mesh>

      <mesh ref={ring2} position={[0, 0, -2.1]} rotation={[Math.PI / 2.8, 0, 0]}>
        <torusGeometry args={[3.3, 0.045, 16, 120]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={1.5}
          metalness={0.9}
          roughness={0.12}
        />
      </mesh>
    </>
  );
}

function FloatingOrb() {
  const orbRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!orbRef.current) return;
    orbRef.current.position.x = Math.sin(t * 0.9) * 1.2;
    orbRef.current.position.y = 1.3 + Math.cos(t * 1.3) * 0.3;
    orbRef.current.rotation.y = t;
  });

  return (
    <mesh ref={orbRef} position={[1.1, 1.3, 0.8]}>
      <sphereGeometry args={[0.26, 32, 32]} />
      <meshStandardMaterial
        color="#60a5fa"
        emissive="#60a5fa"
        emissiveIntensity={1.35}
        metalness={0.95}
        roughness={0.08}
      />
    </mesh>
  );
}

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
      <color attach="background" args={["#050816"]} />
      <fog attach="fog" args={["#050816", 7, 14]} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 4, 4]} intensity={2.3} />
      <pointLight position={[-4, -2, 2]} intensity={2.2} color="#22c55e" />
      <pointLight position={[4, 2, 2]} intensity={2} color="#3b82f6" />

      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1}>
        <DumbbellModel />
      </Float>

      <FloatingRings />
      <FloatingOrb />
      <Sparkles count={120} scale={8} size={2.3} speed={0.5} color="#ffffff" />
      <Environment preset="city" />
      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}

function SmallScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 42 }}>
      <ambientLight intensity={1.2} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#22c55e" />
      <pointLight position={[-3, 2, 2]} intensity={1.7} color="#3b82f6" />
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1}>
        <mesh>
          <torusKnotGeometry args={[1, 0.25, 180, 24]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.8}
            metalness={1}
            roughness={0.12}
          />
        </mesh>
      </Float>
      <Sparkles count={80} scale={6} size={2} speed={0.4} color="#ffffff" />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.3} />
    </Canvas>
  );
}

function ReviewCard({ name, role, text, image, rating }) {
  return (
    <div className="glass-card review-card">
      <div className="review-top">
        <img src={image} alt={name} />
        <div>
          <h4>{name}</h4>
          <p>{role}</p>
          <div className="stars">
            {"★".repeat(rating)}
            <span className="stars-dim">{"★".repeat(5 - rating)}</span>
          </div>
        </div>
      </div>
      <p className="review-text">{text}</p>
    </div>
  );
}

function TrainerCard({ name, gender, age, experience, image, packageText }) {
  return (
    <div className="glass-card trainer-card">
      <img src={image} alt={name} className="trainer-image" />
      <h3>{name}</h3>
      <p><strong>Gender:</strong> {gender}</p>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Experience:</strong> {experience}</p>
      <p><strong>Package:</strong> {packageText}</p>
      <button className="secondary-btn trainer-btn">Book PT</button>
    </div>
  );
}

function Modal({ title, subtitle, children, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box glass-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <p className="section-tag">FORM</p>
        <h2>{title}</h2>
        <p className="modal-subtitle">{subtitle}</p>
        {children}
      </div>
    </div>
  );
}

function RegistrationForm({ onClose }) {
  return (
    <Modal
      title="Register Now"
      subtitle="Fill this form to start your fitness journey."
      onClose={onClose}
    >
      <form className="modern-form">
        <input type="text" placeholder="Full Name" />
        <input type="tel" placeholder="Phone Number" />
        <input type="email" placeholder="Email Address" />
        <select defaultValue="">
          <option value="" disabled>Select Your Goal</option>
          <option>Muscle Gain</option>
          <option>Fat Loss</option>
          <option>Body Recomposition</option>
          <option>General Fitness</option>
        </select>
        <textarea placeholder="Tell us about your fitness goal"></textarea>
        <button type="button" className="primary-btn">Submit Registration</button>
      </form>
    </Modal>
  );
}

function TrialForm({ onClose }) {
  return (
    <Modal
      title="2-Day Free Trial"
      subtitle="Submit your details for a 2-day free trial session."
      onClose={onClose}
    >
      <form className="modern-form">
        <input type="text" placeholder="Full Name" />
        <input type="tel" placeholder="Phone Number" />
        <input type="email" placeholder="Email Address" />
        <select defaultValue="">
          <option value="" disabled>Preferred Time Slot</option>
          <option>Morning</option>
          <option>Afternoon</option>
          <option>Evening</option>
        </select>
        <textarea placeholder="Anything you'd like us to know?"></textarea>
        <button type="button" className="primary-btn">Claim Free Trial</button>
      </form>
    </Modal>
  );
}

function AboutPage({ onBack }) {
  return (
    <section className="page-view">
      <div className="page-topbar">
        <button className="secondary-btn" onClick={onBack}>← Back Home</button>
      </div>

      <div className="page-view-grid">
        <div className="page-view-content">
          <p className="section-tag">ABOUT IRON PULSE</p>
          <h1>More than a gym. It is an experience.</h1>
          <p>
            Iron Pulse is built for people who want a premium, modern, and
            high-energy training space. We focus on transformation, aesthetics,
            performance, and a luxury workout environment.
          </p>
          <p>
            Our gym combines elite coaching, stylish interiors, advanced
            equipment, strong community support, and a futuristic brand vibe.
          </p>

          <div className="about-points">
            <div className="glass-card point-box">
              <h3>Premium Equipment</h3>
              <p>Top machines, free weights, and strength zones designed for serious results.</p>
            </div>
            <div className="glass-card point-box">
              <h3>Transformation Focus</h3>
              <p>Programs for muscle gain, fat loss, body recomposition, and personal coaching.</p>
            </div>
            <div className="glass-card point-box">
              <h3>Luxury Vibe</h3>
              <p>Dark neon interior feel, stylish training zones, and a brand people remember.</p>
            </div>
          </div>
        </div>

<div className="page-view-scene glass-panel">
  <video autoPlay loop muted playsInline className="about-video">
    <source src="/video/gym.mp4" type="video/mp4" />
  </video>
</div>
      </div>
    </section>
  );
}

function TrainersPage({ onBack }) {
  const trainers = [
    {
      name: "Aryan Mehta",
      gender: "Male",
      age: "28",
      experience: "6 Years",
      packageText: "₹4,999/month Personal Training",
      image:
        "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Karan Verma",
      gender: "Male",
      age: "31",
      experience: "8 Years",
      packageText: "₹6,499/month Strength Coaching",
      image:
        "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Riya Sethi",
      gender: "Female",
      age: "26",
      experience: "5 Years",
      packageText: "₹4,499/month Fat Loss Coaching",
      image:
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Aanya Kapoor",
      gender: "Female",
      age: "29",
      experience: "7 Years",
      packageText: "₹5,999/month Premium PT Package",
      image:
        "https://images.unsplash.com/photo-1604480133435-25b86862d276?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <section className="page-view">
      <div className="page-topbar">
        <button className="secondary-btn" onClick={onBack}>← Back Home</button>
      </div>

      <div className="section-head">
        <p className="section-tag">OUR TRAINERS</p>
        <h2>Meet 4 expert coaches.</h2>
        <p>
          2 male trainers and 2 female trainers with age, experience, and
          personal training packages.
        </p>
      </div>

      <div className="trainers-grid page-trainers-grid">
        {trainers.map((trainer) => (
          <TrainerCard key={trainer.name} {...trainer} />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [showRegistration, setShowRegistration] = useState(false);
  const [showTrial, setShowTrial] = useState(false);
  const [featurePulse, setFeaturePulse] = useState(false);
  const [plansAnimate, setPlansAnimate] = useState(false);

  const featuresRef = useRef(null);
  const plansRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    if (featurePulse) {
      const timer = setTimeout(() => setFeaturePulse(false), 1600);
      return () => clearTimeout(timer);
    }
  }, [featurePulse]);

  const goHome = () => {
    setCurrentPage("home");
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
  };

  const openFeatures = () => {
    setCurrentPage("home");
    setTimeout(() => {
      featuresRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setFeaturePulse(true);
    }, 70);
  };

  const openPlans = () => {
    setCurrentPage("home");
    setTimeout(() => {
      plansRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setPlansAnimate(false);
      setTimeout(() => setPlansAnimate(true), 100);
    }, 70);
  };

  const openContact = () => {
    setCurrentPage("home");
    setTimeout(() => {
      contactRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 70);
  };

  if (currentPage === "about") {
    return <AboutPage onBack={goHome} />;
  }

  if (currentPage === "trainers") {
    return <TrainersPage onBack={goHome} />;
  }

  const reviews = [
    {
      name: "Rohan Malhotra",
      role: "Member for 8 months",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      text: "Best gym vibe I have experienced. Trainers are supportive and the environment keeps me focused.",
    },
    {
      name: "Ayesha Kapoor",
      role: "Transformation Client",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
      text: "I lost fat, gained confidence, and actually started enjoying training because of the atmosphere here.",
    },
    {
      name: "Kabir Arora",
      role: "Strength Program Member",
      rating: 4,
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
      text: "Excellent equipment, premium feel, and structured support. Great choice for serious lifting.",
    },
  ];

  return (
    <>
      <div className="page">
        <div className="bg-blob blob-1"></div>
        <div className="bg-blob blob-2"></div>
        <div className="bg-blob blob-3"></div>

        <header className="navbar">
          <div className="logo-wrap">
            <div className="logo-dot"></div>
            <div className="logo">IRON PULSE</div>
          </div>

          <nav>
            <button className="nav-link" onClick={() => setCurrentPage("about")}>About</button>
            <button className="nav-link" onClick={openFeatures}>Features</button>
            <button className="nav-link" onClick={openPlans}>Plans</button>
            <button className="nav-link" onClick={() => setCurrentPage("trainers")}>Trainers</button>
            <button className="nav-link" onClick={openContact}>Contact</button>
          </nav>

          <button className="nav-btn" onClick={() => setShowRegistration(true)}>Join Now</button>
        </header>

        <section className="hero">
          <div className="hero-text">
            <div className="top-pill">GEN Z FITNESS EXPERIENCE</div>
            <h1>
              Train Hard.
              <span> Look Unreal.</span>
            </h1>
            <p className="hero-para">
              Futuristic gym website with glowing 3D visuals, separate pages,
              animated plans, registration forms, contact section, and direct
              WhatsApp connection.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn" onClick={() => setShowRegistration(true)}>
                Start Today
              </button>
              <button className="secondary-btn" onClick={openPlans}>
                Explore Plans
              </button>
            </div>

            <div className="hero-mini-cards">
              <div className="mini-card glass-card">
                <h4>4.9/5</h4>
                <p>Average rating</p>
              </div>
              <div className="mini-card glass-card">
                <h4>24/7</h4>
                <p>Access</p>
              </div>
              <div className="mini-card glass-card">
                <h4>5K+</h4>
                <p>Members</p>
              </div>
            </div>
          </div>

          <div className="hero-3d glass-panel">
            <HeroScene />
            <div className="hero-overlay-badge badge-1">⚡ Premium Energy</div>
            <div className="hero-overlay-badge badge-2">🔥 Next Level Results</div>
          </div>
        </section>

        <section className="brand-strip">
          <div className="brand-item">Elite Coaching</div>
          <div className="brand-item">Smart Training</div>
          <div className="brand-item">Aesthetic Space</div>
          <div className="brand-item">Luxury Fitness</div>
          <div className="brand-item">Power Programs</div>
        </section>

        <section className="about" ref={featuresRef}>
          <div className="section-head">
            <p className="section-tag">ABOUT THE BRAND</p>
            <h2>Built for the new generation of fitness lovers.</h2>
            <p>
              Iron Pulse is designed like a futuristic performance brand with
              strong design, premium environment, and a website that feels alive.
            </p>
          </div>
        </section>

        <section className={`features ${featurePulse ? "features-animate" : ""}`}>
          <div className="feature-card glass-card feature-3d-card">
            <div className="emoji-badge">💪</div>
            <h3>Strength Training</h3>
            <p>Heavy lifting zones, advanced machines, and serious growth environment.</p>
          </div>
          <div className="feature-card glass-card feature-3d-card">
            <div className="emoji-badge">⚡</div>
            <h3>HIIT & Fat Loss</h3>
            <p>Conditioning blocks and high-energy workouts for visible transformation.</p>
          </div>
          <div className="feature-card glass-card feature-3d-card">
            <div className="emoji-badge">🧠</div>
            <h3>Smart Coaching</h3>
            <p>Workout plans, tracking, guidance, and better fitness decisions.</p>
          </div>
        </section>

        <section className="plans" ref={plansRef}>
          <div className="section-head">
            <p className="section-tag">MEMBERSHIP OPTIONS</p>
            <h2>Choose your vibe. Choose your plan.</h2>
          </div>

          <div className={`plan-grid ${plansAnimate ? "plan-grid-animate" : ""}`}>
            <div className="plan-card glass-card">
              <h3>Starter</h3>
              <h2>₹999/mo</h2>
              <p>Beginner-friendly plan for those starting their fitness journey.</p>
              <ul className="plan-list">
                <li>✔ Full gym access</li>
                <li>✔ Basic guidance</li>
                <li>✔ Cardio zone access</li>
              </ul>
              <button>Choose Plan</button>
            </div>

            <div className="plan-card glass-card active-plan">
              <div className="plan-tag">Most Popular</div>
              <h3>Pro Muscle</h3>
              <h2>₹1999/mo</h2>
              <p>Perfect for body recomposition, strength, and muscle building.</p>
              <ul className="plan-list">
                <li>✔ Full gym access</li>
                <li>✔ Strength coaching</li>
                <li>✔ Better support</li>
              </ul>
              <button>Choose Plan</button>
            </div>

            <div className="plan-card glass-card">
              <h3>Elite Transform</h3>
              <h2>₹2999/mo</h2>
              <p>Premium coaching, nutrition support, and advanced transformation guidance.</p>
              <ul className="plan-list">
                <li>✔ Premium access</li>
                <li>✔ Diet guidance</li>
                <li>✔ Transformation support</li>
              </ul>
              <button>Choose Plan</button>
            </div>
          </div>
        </section>

        <section className="reviews-section">
          <div className="section-head">
            <p className="section-tag">REAL MEMBER FEEDBACK</p>
            <h2>People love the energy. And it shows.</h2>
          </div>

          <div className="reviews-grid">
            {reviews.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>
        </section>

        <section className="contact-section" ref={contactRef}>
          <div className="section-head">
            <p className="section-tag">CONTACT US</p>
            <h2>Get in touch with Iron Pulse.</h2>
            <p>
              Call, visit, or message us on WhatsApp for plans, trial, and coach support.
            </p>
          </div>

          <div className="contact-grid">
            <div className="glass-card contact-card">
              <h3>Contact Details</h3>
              <p><strong>Phone:</strong> +91 99999 99999</p>
              <p><strong>Email:</strong> info@ironpulsegym.com</p>
              <p><strong>Address:</strong> New Delhi, India</p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="primary-btn whatsapp-btn">
                Connect on WhatsApp
              </a>
            </div>

            <div className="glass-card contact-card">
              <h3>Quick Actions</h3>
              <div className="contact-action-list">
                <button className="primary-btn" onClick={() => setShowTrial(true)}>
                  Book Free Trial
                </button>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-btn full-btn-link"
                >
                  Talk to Coach
                </a>
              </div>
              <p className="trial-note">Free trial form is for a 2-day free trial only.</p>
            </div>
          </div>
        </section>
      </div>

      {showRegistration && <RegistrationForm onClose={() => setShowRegistration(false)} />}
      {showTrial && <TrialForm onClose={() => setShowTrial(false)} />}

      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
      >
        WhatsApp
      </a>
    </>
  );
}