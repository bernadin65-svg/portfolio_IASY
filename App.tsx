import { useState, useEffect } from "react"
import avatarImg from "./assets/iasy.jpg"
const WEB3FORMS_KEY = "62f19032-2024-4fd3-b234-62c7cee06c5b"

const DATA = {
  name: "IASY Bernadin",
  role: "Développeur Full Stack",
  tagline: "Je crée des expériences web modernes, rapides et accessibles.",
  email: "ybernadin65@gmail.com",
  github: "https://github.com/bernadin65-svg",
  linkedin: "https://www.linkedin.com/in/bernadin-iasy-05599425a/",

  about: `Passionné par le développement web depuis plus de 2 ans, je me spécialise dans
    la création d'applications React performantes et bien conçues. J'aime résoudre des
    problèmes complexes et collaborer avec des équipes créatives pour donner vie à des
    projets ambitieux.`,

  skills: ["HTML", "CSS", "JavaScript", "React", "PHP", "Node.js", "Tailwind CSS", "MySQL", "Docker", "Git", "Figma"],

  Experiences: [
    {
      company: "Varotra Diego",
      role: "Développeur Frontend",
      period: "Janvier 2025 – Mars 2025",
      description: "Développement d'une plateforme e-commerce intuitive facilitant la mise en relation entre vendeurs et acheteurs. Création des interfaces responsive et implémentation des fonctionnalités clés du site.",
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      company: "Office du Tourisme",
      role: "Développeur Frontend",
      period: "Novembre 2024 – Janvier 2025",
      description: "Conception et développement du site web officiel de l'office du tourisme avec une attention particulière à l'expérience utilisateur et à l'affichage des informations touristiques.",
      tech: ["HTML", "CSS", "JavaScript", "PHP"],
    },
    {
      company: "École Supérieure Polytechnique Antsiranana",
      role: "Développeur Backend",
      period: "Novembre 2024 – Décembre 2024",
      description: "Développement d'une application de gestion scolaire avec authentification sécurisée, gestion des étudiants, tableaux de bord administratifs ainsi que le code Qr.",
      tech: ["PHP", "MySQL", "Python"],
    },
  ],

  projects: [
    {
      title: "BPO Externalisation",
      periode: "2026",
      description: "Création complète d'une plateforme web présentant les offres d'externalisation. Intégration d'une interface administrateur pour la gestion des contenus et des demandes de devis.",
      tech: ["React", "Tailwind CSS", "Node.js", "MySQL"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80",
    },
    {
      title: "Calculateur de matrice et Mini BlackJack",
      periode: "2023",
      description: "Calculateur de matrice permettant d'effectuer des opérations mathématiques de base. Le mini jeu Blackjack est inspiré du célèbre jeu de cartes pendant lequel le joueur affronte l'ordinateur.",
      tech: ["Python"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&q=80",
    },
  ],

  photos: [
    { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80", caption: "Programmation" },
    { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80", caption: "Conférence technique" },
    { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80", caption: "Hackathons" },
    { src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80", caption: "Travail en équipe et collaboration" },
  ],
}

// ── Styles globaux injectés ──────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --violet: #6C4EF6;
      --violet-light: #8B6FF9;
      --violet-pale: #EDE9FE;
      --violet-pale2: #F5F3FF;
      --white: #FFFFFF;
      --gray-50: #F9FAFB;
      --gray-100: #F3F4F6;
      --gray-200: #E5E7EB;
      --gray-400: #9CA3AF;
      --gray-600: #4B5563;
      --gray-800: #1F2937;
      --gray-900: #111827;
      --font-display: 'Syne', sans-serif;
      --font-body: 'DM Sans', sans-serif;
      --radius: 16px;
      --radius-sm: 10px;
      --shadow: 0 4px 24px rgba(108,78,246,0.10);
      --shadow-lg: 0 12px 48px rgba(108,78,246,0.18);
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: var(--font-body);
      background: var(--white);
      color: var(--gray-800);
      line-height: 1.6;
      overflow-x: hidden;
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--gray-100); }
    ::-webkit-scrollbar-thumb { background: var(--violet-light); border-radius: 99px; }

    /* Animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(32px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      33%       { transform: translateY(-12px) rotate(1deg); }
      66%       { transform: translateY(-6px) rotate(-1deg); }
    }
    @keyframes pulse-ring {
      0%   { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(108,78,246,0.4); }
      70%  { transform: scale(1);    box-shadow: 0 0 0 14px rgba(108,78,246,0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(108,78,246,0); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    @keyframes blob1 {
      0%,100% { border-radius:60% 40% 30% 70%/60% 30% 70% 40%; }
      50%     { border-radius:30% 60% 70% 40%/50% 60% 30% 60%; }
    }
    @keyframes blob2 {
      0%,100% { border-radius:40% 60% 60% 40%/70% 30% 70% 30%; }
      50%     { border-radius:60% 40% 40% 60%/30% 70% 30% 70%; }
    }

    .fade-up { animation: fadeUp 0.7s ease both; }
    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.2s; }
    .delay-3 { animation-delay: 0.3s; }
    .delay-4 { animation-delay: 0.4s; }
    .delay-5 { animation-delay: 0.5s; }

    /* Nav */
    .nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: rgba(255,255,255,0.92);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--gray-200);
      transition: box-shadow 0.3s;
    }
    .nav.scrolled { box-shadow: 0 2px 20px rgba(108,78,246,0.08); }
    .nav-inner {
      max-width: 1200px; margin: 0 auto;
      padding: 0 24px;
      height: 68px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .nav-logo {
      font-family: var(--font-display);
      font-weight: 800; font-size: 1.25rem;
      color: var(--gray-900);
      text-decoration: none;
      display: flex; align-items: center; gap: 8px;
    }
    .nav-logo span {
      color: var(--violet);
    }
    .nav-logo .dot {
      width: 8px; height: 8px; background: var(--violet);
      border-radius: 50%; display: inline-block;
      animation: pulse-ring 2s infinite;
    }
    .nav-links { display: flex; gap: 4px; }
    .nav-link {
      padding: 8px 14px; border-radius: 8px;
      font-size: 0.85rem; font-weight: 500;
      color: var(--gray-600); text-decoration: none;
      transition: all 0.2s; text-transform: capitalize;
      cursor: pointer; border: none; background: none;
    }
    .nav-link:hover { color: var(--violet); background: var(--violet-pale); }
    .nav-link.active { color: var(--violet); background: var(--violet-pale); font-weight: 600; }
    .nav-cta {
      padding: 10px 22px; border-radius: 99px;
      background: var(--violet); color: white;
      font-size: 0.85rem; font-weight: 600;
      text-decoration: none; transition: all 0.2s;
      box-shadow: 0 4px 14px rgba(108,78,246,0.35);
    }
    .nav-cta:hover { background: var(--violet-light); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(108,78,246,0.45); }
    .hamburger { display: none; background: none; border: none; font-size: 1.4rem; cursor: pointer; color: var(--gray-800); padding: 6px; }
    .mobile-menu {
      display: none;
      background: white;
      border-top: 1px solid var(--gray-200);
      padding: 12px 24px 20px;
    }
    .mobile-menu.open { display: block; }
    .mobile-link {
      display: block; padding: 13px 0;
      font-size: 0.95rem; font-weight: 500;
      color: var(--gray-700); text-decoration: none;
      border-bottom: 1px solid var(--gray-100);
      transition: color 0.2s; text-transform: capitalize;
      cursor: pointer; background: none; border: none;
      border-bottom: 1px solid var(--gray-100);
      width: 100%; text-align: left;
    }
    .mobile-link:last-child { border-bottom: none; }
    .mobile-link:hover, .mobile-link.active { color: var(--violet); }

    /* Section générique */
    .section { padding: 96px 24px; max-width: 1200px; margin: 0 auto; }
    .section-alt { background: var(--gray-50); }
    .section-alt .section { padding: 96px 24px; }
    .section-label {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em;
      text-transform: uppercase; color: var(--violet);
      background: var(--violet-pale); padding: 6px 14px;
      border-radius: 99px; margin-bottom: 16px;
    }
    .section-title {
      font-family: var(--font-display);
      font-size: clamp(1.8rem, 4vw, 2.75rem);
      font-weight: 800; color: var(--gray-900);
      line-height: 1.15; margin-bottom: 12px;
    }
    .section-sub {
      color: var(--gray-600); font-size: 1rem; max-width: 560px;
    }

    /* Hero */
    .hero {
      min-height: 100vh;
      display: flex; align-items: center;
      padding: 100px 24px 60px;
      position: relative; overflow: hidden;
      background: white;
    }
    .hero-bg {
      position: absolute; inset: 0; pointer-events: none;
    }
    .hero-blob-1 {
      position: absolute; width: 520px; height: 520px;
      background: linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%);
      border-radius: 60% 40% 30% 70%/60% 30% 70% 40%;
      top: -80px; right: -100px;
      animation: blob1 12s ease-in-out infinite;
      opacity: 0.7;
    }
    .hero-blob-2 {
      position: absolute; width: 320px; height: 320px;
      background: linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%);
      border-radius: 40% 60% 60% 40%/70% 30% 70% 30%;
      bottom: 60px; left: -60px;
      animation: blob2 14s ease-in-out infinite;
      opacity: 0.5;
    }
    .hero-inner {
      max-width: 1200px; margin: 0 auto; width: 100%;
      display: grid; grid-template-columns: 1fr 1fr;
      align-items: center; gap: 80px; position: relative; z-index: 1;
    }
    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--violet-pale); color: var(--violet);
      font-size: 0.78rem; font-weight: 700; letter-spacing: 0.12em;
      text-transform: uppercase; padding: 8px 16px; border-radius: 99px;
      margin-bottom: 24px; border: 1px solid #DDD6FE;
    }
    .hero-badge .blink { width:8px; height:8px; background:var(--violet); border-radius:50%; animation: pulse-ring 2s infinite; }
    .hero-title {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 5vw, 3.8rem);
      font-weight: 800; color: var(--gray-900);
      line-height: 1.1; margin-bottom: 12px;
    }
    .hero-title em {
      font-style: normal; color: var(--violet);
      position: relative;
    }
    .hero-title em::after {
      content: '';
      position: absolute; bottom: 4px; left: 0; right: 0; height: 6px;
      background: var(--violet-pale); border-radius: 3px; z-index: -1;
    }
    .hero-role {
      font-size: 1.1rem; color: var(--gray-600); font-weight: 400;
      margin-bottom: 20px;
    }
    .hero-desc {
      font-size: 1rem; color: var(--gray-600); line-height: 1.7;
      max-width: 460px; margin-bottom: 36px;
    }
    .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
    .btn-primary {
      padding: 14px 28px; border-radius: 99px;
      background: var(--violet); color: white;
      font-weight: 700; font-size: 0.9rem;
      text-decoration: none; transition: all 0.25s;
      box-shadow: 0 6px 24px rgba(108,78,246,0.40);
      display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(108,78,246,0.50); background: var(--violet-light); }
    .btn-secondary {
      padding: 14px 28px; border-radius: 99px;
      border: 2px solid var(--gray-200); color: var(--gray-700);
      font-weight: 600; font-size: 0.9rem;
      text-decoration: none; transition: all 0.25s;
      display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-secondary:hover { border-color: var(--violet); color: var(--violet); transform: translateY(-2px); background: var(--violet-pale2); }

    /* Hero photo */
    .hero-visual {
      display: flex; justify-content: center; align-items: center;
      position: relative;
    }
    .hero-photo-wrap {
      position: relative; width: 360px; height: 420px;
    }
    .hero-photo-bg {
      position: absolute; inset: 0; background: var(--violet-pale);
      border-radius: 40% 60% 60% 40% / 40% 40% 60% 60%;
      animation: blob1 10s ease-in-out infinite;
    }
    .hero-photo {
      position: absolute; inset: 0;
      width: 100%; height: 100%;
      object-fit: cover;
      border-radius: 40% 60% 60% 40% / 40% 40% 60% 60%;
      z-index: 1;
    }
    .hero-photo-placeholder {
      position: absolute; inset: 0; z-index: 1;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      border-radius: 40% 60% 60% 40% / 40% 40% 60% 60%;
      background: linear-gradient(135deg, #c4b5fd 0%, #8b5cf6 100%);
      color: white; font-size: 5rem; font-family: var(--font-display);
      font-weight: 800;
    }
    .hero-stat {
      position: absolute; background: white; border-radius: 14px;
      padding: 12px 18px; box-shadow: var(--shadow-lg);
      z-index: 2; animation: float 6s ease-in-out infinite;
    }
    .hero-stat.s1 { bottom: 24px; left: -20px; animation-delay: 0s; }
    .hero-stat.s2 { top: 32px; right: -20px; animation-delay: -3s; }
    .hero-stat-val { font-family: var(--font-display); font-size: 1.4rem; font-weight: 800; color: var(--violet); }
    .hero-stat-lbl { font-size: 0.7rem; color: var(--gray-500); font-weight: 500; }

    /* About */
    .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; margin-top: 56px; }
    .about-text { font-size: 1rem; color: var(--gray-600); line-height: 1.8; }
    .skills-title { font-family: var(--font-display); font-weight: 700; font-size: 1rem; color: var(--gray-800); margin-bottom: 18px; }
    .skills-grid { display: flex; flex-wrap: wrap; gap: 10px; }
    .skill-tag {
      padding: 8px 16px; border-radius: 99px;
      border: 1.5px solid var(--gray-200); background: white;
      font-size: 0.82rem; font-weight: 500; color: var(--gray-700);
      transition: all 0.2s; cursor: default;
    }
    .skill-tag:hover { border-color: var(--violet); color: var(--violet); background: var(--violet-pale); transform: translateY(-1px); box-shadow: var(--shadow); }

    /* Experience */
    .exp-timeline { position: relative; margin-top: 56px; }
    .exp-timeline::before {
      content: ''; position: absolute; left: 18px; top: 0; bottom: 0;
      width: 2px; background: linear-gradient(to bottom, var(--violet), transparent);
    }
    .exp-item { position: relative; padding-left: 56px; margin-bottom: 36px; }
    .exp-dot {
      position: absolute; left: 10px; top: 20px;
      width: 18px; height: 18px; border-radius: 50%;
      background: var(--violet); border: 3px solid white;
      box-shadow: 0 0 0 3px var(--violet-pale), var(--shadow);
    }
    .exp-card {
      background: white; border-radius: var(--radius);
      padding: 28px 32px; border: 1.5px solid var(--gray-200);
      transition: all 0.25s; position: relative; overflow: hidden;
    }
    .exp-card::before {
      content: ''; position: absolute; left: 0; top: 0; bottom: 0;
      width: 4px; background: var(--violet); border-radius: 4px 0 0 4px;
      transform: scaleY(0); transform-origin: top;
      transition: transform 0.3s;
    }
    .exp-card:hover { border-color: #DDD6FE; box-shadow: var(--shadow-lg); transform: translateX(4px); }
    .exp-card:hover::before { transform: scaleY(1); }
    .exp-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap; margin-bottom: 12px; }
    .exp-role { font-family: var(--font-display); font-weight: 700; font-size: 1.1rem; color: var(--gray-900); }
    .exp-company { font-size: 0.88rem; color: var(--violet); font-weight: 600; margin-top: 2px; }
    .exp-period {
      font-size: 0.75rem; color: var(--gray-500); font-weight: 500;
      background: var(--gray-100); border-radius: 99px; padding: 5px 12px;
      white-space: nowrap;
    }
    .exp-desc { font-size: 0.88rem; color: var(--gray-600); line-height: 1.7; margin-bottom: 16px; }
    .tech-tags { display: flex; flex-wrap: wrap; gap: 8px; }
    .tech-tag {
      font-size: 0.75rem; padding: 4px 12px; border-radius: 99px;
      background: var(--violet-pale); color: var(--violet); font-weight: 600;
    }

    /* Projects */
    .projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; margin-top: 56px; }
    .project-card {
      background: white; border-radius: 20px;
      border: 1.5px solid var(--gray-200); overflow: hidden;
      transition: all 0.3s; cursor: default;
    }
    .project-card:hover { border-color: #DDD6FE; box-shadow: var(--shadow-lg); transform: translateY(-6px); }
    .project-img { height: 200px; overflow: hidden; position: relative; }
    .project-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
    .project-card:hover .project-img img { transform: scale(1.06); }
    .project-img-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(108,78,246,0.2), transparent);
    }
    .project-body { padding: 24px 28px; }
    .project-year {
      font-size: 0.72rem; font-weight: 700; color: var(--violet);
      letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px;
    }
    .project-title { font-family: var(--font-display); font-weight: 700; font-size: 1.15rem; color: var(--gray-900); margin-bottom: 10px; }
    .project-desc { font-size: 0.85rem; color: var(--gray-600); line-height: 1.65; margin-bottom: 18px; }

    /* Interests */
    .photos-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 56px; }
    .photo-card {
      aspect-ratio: 1; border-radius: var(--radius); overflow: hidden;
      position: relative; cursor: pointer;
      border: 1.5px solid var(--gray-200);
      transition: all 0.3s;
    }
    .photo-card:hover { transform: translateY(-4px) scale(1.02); box-shadow: var(--shadow-lg); border-color: #DDD6FE; }
    .photo-card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
    .photo-card:hover img { transform: scale(1.1); }
    .photo-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(108,78,246,0.85), transparent);
      opacity: 0; transition: opacity 0.3s;
      display: flex; align-items: flex-end; padding: 16px;
    }
    .photo-card:hover .photo-overlay { opacity: 1; }
    .photo-caption { color: white; font-size: 0.85rem; font-weight: 600; }
    .lightbox {
      position: fixed; inset: 0; background: rgba(0,0,0,0.92);
      z-index: 999; display: flex; align-items: center; justify-content: center;
      padding: 24px; backdrop-filter: blur(8px);
    }
    .lightbox-inner { max-width: 600px; width: 100%; text-align: center; }
    .lightbox-inner img { width: 100%; border-radius: 20px; box-shadow: 0 24px 80px rgba(0,0,0,0.5); }
    .lightbox-caption { color: white; font-size: 1rem; font-weight: 600; margin-top: 16px; }
    .lightbox-hint { color: rgba(255,255,255,0.4); font-size: 0.8rem; margin-top: 6px; }

    /* Contact */
    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; margin-top: 56px; align-items: start; }
    .contact-info-title { font-family: var(--font-display); font-size: 1.5rem; font-weight: 800; color: var(--gray-900); margin-bottom: 12px; }
    .contact-info-sub { color: var(--gray-600); font-size: 0.95rem; line-height: 1.7; margin-bottom: 32px; }
    .contact-links { display: flex; flex-direction: column; gap: 14px; }
    .contact-link-item {
      display: flex; align-items: center; gap: 14px;
      padding: 14px 18px; border-radius: var(--radius-sm);
      border: 1.5px solid var(--gray-200); background: white;
      text-decoration: none; transition: all 0.2s;
    }
    .contact-link-item:hover { border-color: var(--violet); box-shadow: var(--shadow); transform: translateX(4px); }
    .contact-link-icon { width: 40px; height: 40px; border-radius: 10px; background: var(--violet-pale); display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
    .contact-link-text { font-size: 0.85rem; color: var(--gray-600); font-weight: 500; }
    .contact-link-label { font-size: 0.72rem; color: var(--gray-400); }

    /* Form */
    .form-card { background: white; border-radius: 20px; border: 1.5px solid var(--gray-200); padding: 36px; }
    .form-group { margin-bottom: 20px; }
    .form-label { display: block; font-size: 0.82rem; font-weight: 600; color: var(--gray-700); margin-bottom: 8px; }
    .form-input {
      width: 100%; padding: 12px 16px; border-radius: var(--radius-sm);
      border: 1.5px solid var(--gray-200); background: var(--gray-50);
      font-size: 0.9rem; font-family: var(--font-body);
      color: var(--gray-800); transition: all 0.2s; outline: none;
    }
    .form-input:focus { border-color: var(--violet); background: white; box-shadow: 0 0 0 4px rgba(108,78,246,0.08); }
    .form-input::placeholder { color: var(--gray-400); }
    .form-textarea { resize: vertical; min-height: 130px; }
    .form-submit {
      width: 100%; padding: 14px; border-radius: 99px;
      background: var(--violet); color: white; border: none;
      font-size: 0.9rem; font-weight: 700; font-family: var(--font-body);
      cursor: pointer; transition: all 0.25s;
      box-shadow: 0 6px 24px rgba(108,78,246,0.35);
    }
    .form-submit:hover:not(:disabled) { background: var(--violet-light); transform: translateY(-2px); box-shadow: 0 10px 32px rgba(108,78,246,0.45); }
    .form-submit:disabled { opacity: 0.65; cursor: not-allowed; }
    .form-error { background: #FEF2F2; border: 1px solid #FCA5A5; color: #DC2626; border-radius: 10px; padding: 12px 16px; font-size: 0.85rem; margin-bottom: 16px; }
    .form-success { text-align: center; padding: 48px 32px; }
    .form-success-icon { font-size: 3.5rem; margin-bottom: 16px; }
    .form-success-title { font-family: var(--font-display); font-size: 1.5rem; font-weight: 800; color: var(--gray-900); margin-bottom: 8px; }
    .form-success-sub { color: var(--gray-600); font-size: 0.9rem; }
    .form-reset { margin-top: 20px; background: none; border: none; color: var(--violet); font-size: 0.85rem; cursor: pointer; font-family: var(--font-body); text-decoration: underline; }

    /* Footer */
    footer {
      background: var(--gray-900); color: white;
      padding: 40px 24px;
      text-align: center;
    }
    .footer-name { font-family: var(--font-display); font-weight: 800; font-size: 1.2rem; margin-bottom: 6px; }
    .footer-sub { color: var(--gray-400); font-size: 0.82rem; }
    .footer-violet { color: var(--violet-light); }

    /* ═══════════════════════════════════════════════
       RESPONSIVE — SEUL CHANGEMENT PAR RAPPORT À TON CODE ORIGINAL :
       .hero-visual n'est plus display:none sur mobile,
       on réduit juste la taille de la photo.
    ═══════════════════════════════════════════════ */
    @media (max-width: 900px) {
      .hero-inner {
        grid-template-columns: 1fr;
        gap: 40px;
        text-align: center;
      }
      .hero-actions { justify-content: center; }

      /* ✅ FIX : photo visible sur mobile */
      .hero-visual {
        display: flex;
      }
      .hero-photo-wrap {
        width: 240px;
        height: 280px;
      }
      .hero-stat {
        padding: 8px 12px;
      }
      .hero-stat-val {
        font-size: 1.1rem;
      }
      .hero-stat.s1 { left: 0px; }
      .hero-stat.s2 { right: 0px; }

      .about-grid { grid-template-columns: 1fr; gap: 40px; }
      .projects-grid { grid-template-columns: 1fr; }
      .contact-grid { grid-template-columns: 1fr; gap: 40px; }
      .photos-grid { grid-template-columns: repeat(2, 1fr); }
      .nav-links, .nav-cta { display: none; }
      .hamburger { display: block; }
      .exp-timeline::before { left: 12px; }
      .exp-item { padding-left: 40px; }
      .exp-dot { left: 4px; }
    }

    @media (max-width: 480px) {
      .hero { padding: 88px 16px 48px; }
      .section { padding: 64px 16px; }
      .photos-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
      .hero-title { font-size: 2rem; }
      /* ✅ FIX : taille encore réduite sur très petit écran */
      .hero-photo-wrap {
        width: 190px;
        height: 220px;
      }
    }
  `}</style>
)

// ── NAVBAR ───────────────────────────────────────────────────
function Navbar({ active, setActive }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const links = ["accueil", "à propos", "expérience", "projet", "centre d'intérêt", "contact"]

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <a className="nav-logo" href="#accueil">
          <span className="dot" />
          IASY <span>.</span>
        </a>
        <ul className="nav-links" style={{ listStyle: "none" }}>
          {links.map(l => (
            <li key={l}>
              <a
                href={`#${l}`}
                className={`nav-link${active === l ? " active" : ""}`}
                onClick={() => setActive(l)}
              >{l}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="nav-cta" style={{ display: "none" }}>Contact</a>
        <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? "✕" : "☰"}
        </button>
      </div>
      <div className={`mobile-menu${open ? " open" : ""}`}>
        {links.map(l => (
          <a
            key={l}
            href={`#${l}`}
            className={`mobile-link${active === l ? " active" : ""}`}
            onClick={() => { setActive(l); setOpen(false) }}
          >{l}</a>
        ))}
      </div>
    </nav>
  )
}

// ── HERO ─────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero-bg">
        <div className="hero-blob-1" />
        <div className="hero-blob-2" />
      </div>
      <div className="hero-inner">
        <div>
          <div className="hero-badge fade-up">
            <span className="blink" /> Disponible pour participer à des projets collaboratifs et innovants.
          </div>
          <h1 className="hero-title fade-up delay-1">
            Bonjour, je suis<br /><em>{DATA.name}</em>
          </h1>
          <p className="hero-role fade-up delay-2">{DATA.role} · Madagascar</p>
          <p className="hero-desc fade-up delay-3">{DATA.tagline}</p>
          <div className="hero-actions fade-up delay-4">
            <a href="#projet" className="btn-primary">Voir mes projets →</a>
            <a href="#contact" className="btn-secondary">Me contacter</a>
          </div>
        </div>

        <div className="hero-visual fade-up delay-3">
          <div className="hero-photo-wrap">
            <div className="hero-photo-bg" />
            <img src={avatarImg} alt="IASY Bernadin" className="hero-photo" />
            <div className="hero-stat s1">
              <div className="hero-stat-val">2+</div>
              <div className="hero-stat-lbl">ans d'expérience</div>
            </div>
            <div className="hero-stat s2">
              <div className="hero-stat-val"></div>
              <div className="hero-stat-lbl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── À PROPOS ─────────────────────────────────────────────────
function About() {
  return (
    <div className="section-alt">
      <section id="à propos" className="section">
        <div className="fade-up">
          <span className="section-label">✦ Qui suis-je ?</span>
          <h2 className="section-title">À propos de moi</h2>
        </div>
        <div className="about-grid">
          <p className="about-text fade-up delay-1">{DATA.about}</p>
          <div className="fade-up delay-2">
            <p className="skills-title">⚡ Compétences techniques</p>
            <div className="skills-grid">
              {DATA.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// ── EXPÉRIENCE ───────────────────────────────────────────────
function Experience() {
  return (
    <section id="expérience" className="section">
      <div className="fade-up">
        <span className="section-label">✦ Parcours</span>
        <h2 className="section-title">Mes Expériences</h2>
        <p className="section-sub">Des projets concrets, des compétences solides.</p>
      </div>
      <div className="exp-timeline">
        {DATA.Experiences.map((exp, i) => (
          <div key={i} className="exp-item fade-up" style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="exp-dot" />
            <div className="exp-card">
              <div className="exp-header">
                <div>
                  <div className="exp-role">{exp.role}</div>
                  <div className="exp-company">{exp.company}</div>
                </div>
                <span className="exp-period">📅 {exp.period}</span>
              </div>
              <p className="exp-desc">{exp.description}</p>
              <div className="tech-tags">
                {exp.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── PROJETS ──────────────────────────────────────────────────
function Projects() {
  return (
    <div className="section-alt">
      <section id="projet" className="section">
        <div className="fade-up">
          <span className="section-label">✦ Réalisations</span>
          <h2 className="section-title">Mes Projets</h2>
          <p className="section-sub">Des projets universitaires et personnels qui témoignent de mes compétences.</p>
        </div>
        <div className="projects-grid">
          {DATA.projects.map((p, i) => (
            <div key={i} className="project-card fade-up" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="project-img">
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="project-img-overlay" />
              </div>
              <div className="project-body">
                <div className="project-year">{p.periode}</div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <div className="tech-tags">
                  {p.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

// ── CENTRE D'INTÉRÊT ─────────────────────────────────────────
function Photos() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="centre d'intérêt" className="section">
      <div className="fade-up">
        <span className="section-label">✦ Ma vie</span>
        <h2 className="section-title">Centre d'intérêt</h2>
      </div>
      <div className="photos-grid">
        {DATA.photos.map((photo, i) => (
          <div key={i} className="photo-card fade-up" style={{ animationDelay: `${i * 0.1}s` }} onClick={() => setSelected(photo)}>
            <img src={photo.src} alt={photo.caption} loading="lazy" />
            <div className="photo-overlay">
              <span className="photo-caption">{photo.caption}</span>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <div className="lightbox-inner">
            <img src={selected.src} alt={selected.caption} />
            <p className="lightbox-caption">{selected.caption}</p>
            <p className="lightbox-hint">Cliquez pour fermer</p>
          </div>
        </div>
      )}
    </section>
  )
}

// ── CONTACT ──────────────────────────────────────────────────
function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError("")
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: form.name, email: form.email, message: form.message,
          subject: `Nouveau message de ${form.name} — Portfolio`,
          from_name: "Portfolio IASY Bernadin", replyto: form.email,
        }),
      })
      const data = await res.json()
      if (data.success) { setSent(true); setForm({ name: "", email: "", message: "" }) }
      else setError(data.message || "Erreur inconnue.")
    } catch { setError("Erreur réseau. Vérifie ta connexion.") }
    finally { setLoading(false) }
  }

  return (
    <div className="section-alt">
      <section id="contact" className="section">
        <div className="fade-up">
          <span className="section-label">✦ Travaillons ensemble</span>
          <h2 className="section-title">Me contacter</h2>
          <p className="section-sub"></p>
        </div>
        <div className="contact-grid">
          <div className="fade-up delay-1">
            <h3 className="contact-info-title"></h3>
            <p className="contact-info-sub"></p>
            <div className="contact-links">
              <a href={`mailto:${DATA.email}`} className="contact-link-item">
                <div className="contact-link-icon">📧</div>
                <div>
                  <div className="contact-link-text">{DATA.email}</div>
                  <div className="contact-link-label">Email</div>
                </div>
              </a>
              <a href={DATA.github} target="_blank" rel="noreferrer" className="contact-link-item">
                <div className="contact-link-icon">🐙</div>
                <div>
                  <div className="contact-link-text">@bernadin65-svg</div>
                  <div className="contact-link-label">GitHub</div>
                </div>
              </a>
              <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="contact-link-item">
                <div className="contact-link-icon">💼</div>
                <div>
                  <div className="contact-link-text">Bernadin IASY</div>
                  <div className="contact-link-label">LinkedIn</div>
                </div>
              </a>
            </div>
          </div>

          <div className="fade-up delay-2">
            <div className="form-card">
              {sent ? (
                <div className="form-success">
                  <div className="form-success-icon">✅</div>
                  <div className="form-success-title">Message envoyé !</div>
                  <div className="form-success-sub">Je te répondrai dans les plus brefs délais.</div>
                  <button className="form-reset" onClick={() => setSent(false)}>Envoyer un autre message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Nom complet</label>
                    <input type="text" required className="form-input" placeholder="Ton nom complet"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Adresse email</label>
                    <input type="email" required className="form-input" placeholder="ton@email.com"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea required className="form-input form-textarea" placeholder="Décris ton projet..."
                      rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                  </div>
                  {error && <div className="form-error">⚠️ {error}</div>}
                  <button type="submit" className="form-submit" disabled={loading}>
                    {loading ? "⏳ Envoi en cours..." : "Envoyer le message →"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// ── FOOTER ───────────────────────────────────────────────────
function Footer() {
  return (
    <footer>
      <div className="footer-name">{DATA.name} <span className="footer-violet">.</span></div>
      <div className="footer-sub">© {new Date().getFullYear()} · Développeur Full Stack · <span className="footer-violet">Madagascar</span></div>
    </footer>
  )
}

// ── APP ──────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("accueil")

  return (
    <>
      <GlobalStyles />
      <div style={{ background: "white", minHeight: "100vh" }}>
        <Navbar active={active} setActive={setActive} />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Photos />
        <Contact />
        <Footer />
      </div>
    </>
  )
}
