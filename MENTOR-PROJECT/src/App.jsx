import { useState, useEffect } from "react";
import "./App.css";
import Auth from "./Auth";
import { supabase } from "./supabaseClient";

const mentors = [
  {
    name: "Sarah Ahmed",
    role: "UI/UX Designer",
    category: "Design",
    exp: "5 Years Experience",
    rating: "4.9",
    price: "$25",
    color: "pink",
    initials: "SA",
  },
  {
    name: "Ali Hassan",
    role: "Full Stack Developer",
    category: "Development",
    exp: "7 Years Experience",
    rating: "5.0",
    price: "$30",
    color: "green",
    initials: "AH",
  },
  {
    name: "Ayesha Khan",
    role: "Digital Marketing Expert",
    category: "Marketing",
    exp: "4 Years Experience",
    rating: "4.8",
    price: "$20",
    color: "purple",
    initials: "AK",
  },
  {
    name: "Usman Malik",
    role: "Business Consultant",
    category: "Business",
    exp: "8 Years Experience",
    rating: "4.9",
    price: "$35",
    color: "orange",
    initials: "UM",
  },
];

const categories = [
  { icon: "⌘", name: "Development", count: "120+ Mentors" },
  { icon: "✦", name: "Design", count: "85+ Mentors" },
  { icon: "◈", name: "Business", count: "90+ Mentors" },
  { icon: "◎", name: "Marketing", count: "65+ Mentors" },
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- LOGIN CHECK - YAHAN MERGE KIYA HAI ---
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const filteredMentors = mentors.filter((mentor) => {
    const matchesSearch =
      mentor.name.toLowerCase().includes(search.toLowerCase()) ||
      mentor.role.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "All" || mentor.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>Loading...</div>
    );
  }

  // --- AGAR LOGIN NAHI HAI TO SIRF LOGIN PAGE ---
  if (!user) {
    return <Auth onClose={() => {}} />;
  }

  // --- AGAR LOGIN HAI TO TUMHARI POORI WEBSITE ---
  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="logo">
          ✦ Mentor<span>Match</span>
        </a>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#mentors">Find Mentors</a>
          <a href="#categories">Categories</a>
          <a href="#about">About Us</a>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "14px" }}>{user.email}</span>
          <button className="nav-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="tag">✦ YOUR FUTURE STARTS HERE</span>

          <h1>
            Learn from the best.
            <span> Become your best.</span>
          </h1>

          <p>
            Connect with experienced mentors, discover new skills and turn your
            dreams into reality.
          </p>

          <div className="hero-buttons">
            <a href="#mentors" className="primary-btn">
              Find Your Mentor →
            </a>
            <a href="#categories" className="secondary-btn">
              Explore More
            </a>
          </div>

          <div className="hero-trust">
            <div className="avatar-stack">
              <span>SA</span>
              <span>AH</span>
              <span>AK</span>
            </div>
            <div>
              <strong>2,000+ Learners</strong>
              <small>Growing their future with us</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle"></div>

          <div className="floating-card top-card">
            <span>⭐</span>
            <div>
              <strong>4.9/5</strong>
              <small>Average Rating</small>
            </div>
          </div>

          <div className="main-visual-card">
            <div className="visual-icon">🎓</div>
            <h2>Grow with guidance</h2>
            <p>Your success story starts with the right mentor.</p>
            <div className="visual-bottom">
              <span>✓ Expert Guidance</span>
              <span>✦ Learn & Grow</span>
            </div>
          </div>

          <div className="floating-card bottom-card">
            <span>🎯</span>
            <div>
              <strong>Find Your Path</strong>
              <small>Achieve your goals</small>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div>
          <strong>500+</strong>
          <span>Expert Mentors</span>
        </div>
        <div>
          <strong>2,000+</strong>
          <span>Happy Learners</span>
        </div>
        <div>
          <strong>1,500+</strong>
          <span>Sessions Completed</span>
        </div>
        <div>
          <strong>4.9/5</strong>
          <span>Average Rating</span>
        </div>
      </section>

      <section className="categories section" id="categories">
        <div className="section-heading">
          <span className="tag">EXPLORE YOUR INTERESTS</span>
          <h2>What do you want to learn?</h2>
          <p>Choose your interest and discover the right experts.</p>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <button
              className="category-card"
              key={item.name}
              onClick={() => {
                setCategory(item.name);
                document
                  .getElementById("mentors")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="category-icon">{item.icon}</span>
              <h3>{item.name}</h3>
              <p>{item.count}</p>
              <span className="category-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mentors section" id="mentors">
        <div className="section-heading">
          <span className="tag">MEET YOUR GUIDES</span>
          <h2>
            Learn from <span>industry experts</span>
          </h2>
          <p>Discover mentors who can help you reach your goals.</p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search mentors or skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={() => setCategory("All")}>Search</button>
        </div>

        <div className="filter-buttons">
          {["All", "Development", "Design", "Business", "Marketing"].map(
            (item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item === "All" ? "All Mentors" : item}
              </button>
            ),
          )}
        </div>

        <div className="mentor-grid">
          {filteredMentors.map((mentor) => (
            <div className="mentor-card" key={mentor.name}>
              <div className="mentor-top">
                <span className="available">● Available</span>
                <span className="rating">★ {mentor.rating}</span>
              </div>

              <div className={`mentor-avatar ${mentor.color}`}>
                {mentor.initials}
              </div>

              <h3>{mentor.name}</h3>
              <p>{mentor.role}</p>
              <small>{mentor.exp}</small>

              <div className="mentor-bottom">
                <strong>
                  {mentor.price}
                  <small> / session</small>
                </strong>
                <button onClick={() => alert("Mentor profile coming soon!")}>
                  View Profile →
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredMentors.length === 0 && (
          <p className="empty-message">No mentors found. Try another search.</p>
        )}
      </section>

      <section className="about-section" id="about">
        <div>
          <span className="tag">YOUR SUCCESS, OUR MISSION</span>
          <h2>Great things happen with the right guidance.</h2>
          <p>
            Start learning, connect with professionals and build a better future
            with MentorMatch.
          </p>
          <a href="#mentors" className="primary-btn">
            Start Your Journey →
          </a>
        </div>
        <div className="about-icon">🌱</div>
      </section>

      <footer>
        <a href="#" className="logo">
          ✦ Mentor<span>Match</span>
        </a>
        <p>Learn. Grow. Succeed.</p>
        <small>© 2026 MentorMatch. All rights reserved.</small>
      </footer>

      {showAuth && <Auth onClose={() => setShowAuth(false)} />}
    </div>
  );
}

export default App;
