"use client"

import { useEffect, useRef, useState } from "react"
import { Instagram } from "lucide-react"

const CustomVideoPlayer = ({
  src,
  activeVideo,
  onPlay,
}: {
  src: string
  activeVideo: string | null
  onPlay: () => void
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (activeVideo !== src && isPlaying) {
      if (videoRef.current) {
        videoRef.current.pause()
      }
      setIsPlaying(false)
    }
  }, [activeVideo, src, isPlaying])

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
        setIsPlaying(false)
      } else {
        videoRef.current.play().catch((err) => console.log(err))
        setIsPlaying(true)
        onPlay()
      }
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime
      const duration = videoRef.current.duration
      if (duration) {
        setProgress((current / duration) * 100)
      }
    }
  }

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect()
      const clickX = e.clientX - rect.left
      const width = rect.width
      const percentage = clickX / width
      videoRef.current.currentTime = percentage * videoRef.current.duration
      setProgress(percentage * 100)
    }
  }

  return (
    <div
      className="video-card"
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "12px",
        border: "1px solid #222",
        cursor: "pointer",
        width: "100%",
        maxWidth: "280px",
        aspectRatio: "9 / 16",
      }}
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={src}
        playsInline
        loop
        muted={isMuted}
        onTimeUpdate={handleTimeUpdate}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Control Overlay */}
      <div
        className="video-overlay"
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)",
          opacity: 1,
          transition: "opacity 0.3s ease",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 20 }}>
          {/* Play/Pause Button */}
          <button
            style={{
              background: "rgba(255, 62, 0, 0.8)",
              border: "none",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              cursor: "pointer",
              transition: "transform 0.2s ease, background-color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--portfolio-accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 62, 0, 0.8)")}
            onClick={(e) => {
              e.stopPropagation()
              togglePlay()
            }}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginLeft: "2px" }}>
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </button>

          {/* Mute/Unmute Button */}
          <button
            style={{
              background: "rgba(0, 0, 0, 0.6)",
              border: "none",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              cursor: "pointer",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 62, 0, 0.3)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.6)")}
            onClick={toggleMute}
          >
            {isMuted ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            )}
          </button>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            height: "4px",
            background: "rgba(255,255,255,0.2)",
            borderRadius: "2px",
            marginTop: "15px",
            position: "relative",
            cursor: "pointer",
            width: "100%",
          }}
          onClick={handleProgressBarClick}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "var(--portfolio-accent)",
              borderRadius: "2px",
              transition: "width 0.1s linear",
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null)
  useEffect(() => {
    // Mouse Blob Follower
    const blob = document.getElementById("cursor-blob")
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY
      if (blob) {
        blob.style.transform = `translate(${x - 200}px, ${y - 200}px)`
      }
    }
    document.addEventListener("mousemove", handleMouseMove)

    // Parallax Effect
    const handleScroll = () => {
      const scroll = window.pageYOffset

      // Hero parallax
      const parallaxTexts = document.querySelectorAll(".parallax-text")
      parallaxTexts.forEach((text) => {
        const speed = text.getAttribute("data-speed")
        if (speed) {
          ;(text as HTMLElement).style.transform = `translateX(${scroll * Number.parseFloat(speed) * 0.1}px)`
        }
      })

      const heroImg = document.getElementById("hero-img")
      if (heroImg) {
        heroImg.style.transform = `translate(-50%, calc(-50% + ${scroll * 0.2}px)) scale(${1 + scroll * 0.0005})`
      }

      // Floating labels in project section
      const labels = document.querySelectorAll(".floating-label")
      labels.forEach((label, index) => {
        const direction = index % 2 === 0 ? 1 : -1
        ;(label as HTMLElement).style.transform = `translateY(${scroll * 0.1 * direction}px)`
      })
    }
    window.addEventListener("scroll", handleScroll)

    // Simple reveal on enter (Intersection Observer)
    const observerOptions = {
      threshold: 0.1,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active")
        }
      })
    }, observerOptions)

    document.querySelectorAll(".reveal-text").forEach((text) => {
      observer.observe(text)
    })

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const href = (this as HTMLAnchorElement).getAttribute("href")
        if (href) {
          document.querySelector(href)?.scrollIntoView({
            behavior: "smooth",
          })
        }
      })
    })

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div className="blob" id="cursor-blob"></div>

      <nav>
        <div className="logo">SELINA ©26</div>
        <ul className="nav-links">
          <li>
            <a href="#work">Work</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section id="hero">
          <img
            src="/image/Hero.png"
            alt="Selina Kunwar"
            className="hero-img"
            id="hero-img"
          />
          <div className="hero-title-container container">
            <span className="huge-type parallax-text" data-speed="-2">
              SELINA
            </span>
            <span className="huge-type outline-text parallax-text" data-speed="2" style={{ paddingLeft: "200px" }}>
              KUNWAR
            </span>
          </div>
        </section>

        {/* INTRO */}
        <section id="about">
          <div className="container">
            <div style={{ maxWidth: "800px" }}>
              <h2
                style={{
                  fontSize: "3rem",
                  fontFamily: "var(--syne)",
                  marginBottom: "40px",
                }}
              >
                FREELANCER. FRONTEND DEVELOPER. CONTENT CREATOR.
              </h2>
              <p
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 300,
                  color: "#888",
                  marginBottom: "30px",
                }}
              >
                I bring brands to life through creative content, digital marketing, and modern web development.
                Good communication skills, confident on camera, and passionate about visual storytelling.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "20px" }}>
                {["Frontend Developer", "Content Creator", "Digital Marketing", "Basic Editing", "Good with Camera", "Communication Skills"].map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: "8px 20px",
                      border: "1px solid var(--portfolio-accent)",
                      borderRadius: "30px",
                      fontFamily: "var(--syne)",
                      fontSize: "0.85rem",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      color: "var(--portfolio-accent)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="scrolling-marquee">
          <div className="marquee-inner">
            <span className="huge-type outline-text">SELINA KUNWAR — FREELANCER — CONTENT CREATOR — FRONTEND DEV — </span>
            <span className="huge-type outline-text">SELINA KUNWAR — FREELANCER — CONTENT CREATOR — FRONTEND DEV — </span>
          </div>
        </div>

        {/* WORK SECTION */}
        <section id="work" className="container">
          <div className="sticky-type">BRANDS</div>

          {/* Brand Collaborations */}
          <div className="project-row">
            <div className="project-info">
              <span style={{ fontFamily: "var(--syne)", color: "var(--portfolio-accent)" }}>001 / COLLABORATIONS</span>
              <h3 className="huge-type" style={{ fontSize: "5rem", margin: "20px 0" }}>
                BRAND WORK
              </h3>
              <p>
                Content creation, digital marketing, and brand collaboration with leading names across fashion, lifestyle, and trade.
              </p>
              <div className="divider"></div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "15px" }}>
                {["Newmew", "Dulla", "Raj Traders", "InStyle"].map((brand) => {
                  const isImage = brand === "Newmew" || brand === "Dulla"
                  const imgSrc = brand === "Newmew" ? "/image/newmew logo.png" : "/image/dulla.png"
                  return (
                    <a
                      href="#"
                      key={brand}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "6px 16px",
                        border: "1px solid #333",
                        height: "44px",
                        textDecoration: "none",
                        transition: "all 0.3s ease",
                      }}
                      className="brand-link"
                    >
                      {isImage ? (
                        <img
                          src={imgSrc}
                          alt={brand}
                          style={{
                            height: "28px",
                            width: "auto",
                            objectFit: "contain",
                          }}
                        />
                      ) : (
                        <span
                          style={{
                            fontFamily: "var(--syne)",
                            fontSize: "0.9rem",
                            textTransform: "uppercase",
                            letterSpacing: "2px",
                            color: "#fff",
                          }}
                        >
                          {brand}
                        </span>
                      )}
                    </a>
                  )
                })}
              </div>
            </div>
            <div className="project-media">
              <img
                src="/image/image.png"
                alt="Brand Collaborations"
                className="project-image"
              />
              <div className="floating-label huge-type outline-text" style={{ fontSize: "8rem" }}>
                CREATE
              </div>
            </div>
          </div>

          {/* More Brands */}
          <div className="project-row" style={{ flexDirection: "row-reverse" }}>
            <div className="project-info">
              <span style={{ fontFamily: "var(--syne)", color: "var(--portfolio-accent)" }}>002 / LIFESTYLE & TRADE</span>
              <h3 className="huge-type" style={{ fontSize: "5rem", margin: "20px 0" }}>
                MORE BRANDS
              </h3>
              <p>
                Expanding creative reach across lifestyle brands and international trade — building digital presence and compelling visual narratives.
              </p>
              <div className="divider"></div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "15px" }}>
                {["NepaliRika", "Ultima Lifestyle", "Grace International"].map((brand) => (
                  <a
                    href="#"
                    key={brand}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "6px 16px",
                      border: "1px solid #333",
                      height: "44px",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                    }}
                    className="brand-link"
                  >
                    <span
                      style={{
                        fontFamily: "var(--syne)",
                        fontSize: "0.9rem",
                        textTransform: "uppercase",
                        letterSpacing: "2px",
                        color: "#fff",
                      }}
                    >
                      {brand}
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <div className="project-media">
              <img
                src="/image/image1.png"
                alt="Lifestyle & Trade Brands"
                className="project-image"
              />
              <div
                className="floating-label huge-type outline-text"
                style={{ fontSize: "8rem", right: "auto", left: "-100px" }}
              >
                IMPACT
              </div>
            </div>
          </div>

          {/* NepaliRika Hotel Featured Work */}
          <div className="project-row-full" style={{ marginTop: "100px", marginBottom: "100px" }}>
            <div className="project-info" style={{ paddingTop: "0", marginBottom: "40px" }}>
              <span style={{ fontFamily: "var(--syne)", color: "var(--portfolio-accent)" }}>003 / FEATURED WORK</span>
              <h3 className="huge-type" style={{ fontSize: "5rem", margin: "20px 0" }}>
                NEPALI-RIKA
              </h3>
              <p style={{ maxWidth: "800px" }}>
                Developed visual marketing content and managed digital campaigns for NepaliRika Hotel, showcasing their premium hospitality experience to a wider digital audience.
              </p>
            </div>
            <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
              <img
                src="/image/brand work nepalrika.png"
                alt="NepaliRika Hotel Work"
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "cover",
                  aspectRatio: "16 / 9",
                  filter: "grayscale(1)",
                  transition: "filter 0.5s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.filter = "grayscale(0)")}
                onMouseLeave={(e) => (e.currentTarget.style.filter = "grayscale(1)")}
              />
              <div
                className="floating-label huge-type outline-text"
                style={{ fontSize: "8rem", right: "50px", bottom: "-40px" }}
              >
                HOTEL
              </div>
            </div>
          </div>

          {/* Brand Video Collaborations */}
          <div className="project-row-full" style={{ marginTop: "100px", marginBottom: "100px" }}>
            <div className="project-info" style={{ paddingTop: "0", marginBottom: "40px" }}>
              <span style={{ fontFamily: "var(--syne)", color: "var(--portfolio-accent)" }}>004 / VIDEO REELS</span>
              <h3 className="huge-type" style={{ fontSize: "5rem", margin: "20px 0" }}>
                VIDEO COLLABS
              </h3>
              <p style={{ maxWidth: "800px" }}>
                A collection of short-form video collaborations, reels, and promotional campaign content developed for brand partners.
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "30px",
                justifyContent: "center",
                width: "100%",
              }}
            >
              <CustomVideoPlayer
                src="/video/692f3ee0-9df8-4e9a-b49e-af7adcb45ad1.MP4"
                activeVideo={activeVideo}
                onPlay={() => setActiveVideo("/video/692f3ee0-9df8-4e9a-b49e-af7adcb45ad1.MP4")}
              />
              <CustomVideoPlayer
                src="/video/d5629328-7eed-44cf-9ece-4ce4a14fae61.MP4"
                activeVideo={activeVideo}
                onPlay={() => setActiveVideo("/video/d5629328-7eed-44cf-9ece-4ce4a14fae61.MP4")}
              />
              <CustomVideoPlayer
                src="/video/61852973-1906-4c6f-a168-502d4ca6dd26.MP4"
                activeVideo={activeVideo}
                onPlay={() => setActiveVideo("/video/61852973-1906-4c6f-a168-502d4ca6dd26.MP4")}
              />
            </div>
          </div>
        </section>

        {/* OVERLAPPING COMPOSITION SECTION */}
        <section>
          <div className="container composition">
            <div className="comp-item-1">
              <img
                src="/image/image copy.png"
                className="comp-image"
                alt="Layer 1"
              />
            </div>
            <div className="comp-item-2">
              <img
                src="/image/image copy 2.png"
                className="comp-image"
                alt="Layer 2"
              />
            </div>
            <div className="comp-item-3">
              <div
                style={{
                  background: "var(--portfolio-accent)",
                  padding: "40px",
                  color: "white",
                }}
              >
                <h4 style={{ fontFamily: "var(--syne)", fontSize: "2rem" }}>CREATIVE VISION</h4>
                <p style={{ marginTop: "20px" }}>
                  From digital marketing workshops to frontend development — I combine technical skill with creative
                  instinct to craft compelling brand experiences.
                </p>
              </div>
            </div>
            <div className="comp-item-4">
              <img
                src="/image/image.png"
                className="comp-image"
                alt="Layer 3"
              />
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer id="contact">
          <div className="container">
            <div className="footer-cta">
              <a href="mailto:kunwarselina39@gmail.com">LET&apos;S — WORK</a>
            </div>
            <div style={{ textAlign: "center", margin: "20px 0 40px", fontFamily: "var(--syne)", fontSize: "1rem", color: "#888", letterSpacing: "2px" }}>
              <a href="tel:9804905338" style={{ color: "#888", textDecoration: "none" }}>+977 9804905338</a>
              {" "} — {" "}
              <a href="mailto:kunwarselina39@gmail.com" style={{ color: "#888", textDecoration: "none" }}>kunwarselina39@gmail.com</a>
            </div>
            <div className="divider"></div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "var(--syne)",
                fontSize: "0.8rem",
                textTransform: "uppercase",
                color: "#555",
              }}
            >
              <div>© 2026 SELINA KUNWAR</div>
              <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
                <a
                  href="https://www.instagram.com/selinakunwar"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "inherit",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--portfolio-accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
                >
                  <Instagram size={14} />
                  <span>INSTAGRAM</span>
                </a>
                <a
                  href="http://www.tiktok.com/@selinakunwar1"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "inherit",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--portfolio-accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
                >
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.09-1.51-.71-.53-1.3-1.22-1.74-2v7.02c.08 2.03-.49 4.12-1.8 5.64-1.52 1.78-3.9 2.7-6.2 2.51-2.22-.1-4.43-1.21-5.63-3.12-1.41-2.13-1.37-5.17.08-7.2 1.22-1.8 3.38-2.87 5.56-2.84 0 1.39-.02 2.78-.02 4.17-1.21-.06-2.52.42-3.16 1.48-.71 1.09-.5 2.66.49 3.52 1 .9 2.58.91 3.54-.04.75-.86.79-2.12.78-3.23V.02z" />
                  </svg>
                  <span>TIKTOK</span>
                </a>
              </div>
              <div>FREELANCER — NEPAL</div>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
