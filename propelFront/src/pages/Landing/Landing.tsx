// File: src/pages/LandingPage.tsx
import React, { useEffect, useState } from "react";
import "./Landing.css";
import ContactForm from "../ContactForm/ContactForm"; // ✅ import your form

// Mock data (same as before)
const COURSES = [
    { id: 1, title: "Transformación Digital para Líderes Sociales", desc: "Estrategias prácticas para digitalizar proyectos comunitarios.", duration: "6 semanas", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=60" },
    { id: 2, title: "Comunicación Estratégica en la Era Digital", desc: "Conecta con tu audiencia y moviliza apoyo.", duration: "4 semanas", img: "https://images.unsplash.com/photo-1520975914154-6c0f1f8e2a2b?w=800&q=60" },
    { id: 3, title: "Gestión de Proyectos con Tecnología Colaborativa", desc: "Herramientas y metodologías para escalar iniciativas.", duration: "8 semanas", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=60" },
    { id: 4, title: "Innovación Social con Inteligencia Artificial", desc: "Cómo aprovechar IA para resolver problemas sociales.", duration: "5 semanas", img: "https://images.unsplash.com/photo-1531497865146-74c2b2a7b0c6?w=800&q=60" },
    { id: 5, title: "Recaudación de Fondos en Línea", desc: "Campañas digitales efectivas para financiar proyectos.", duration: "3 semanas", img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=60" }
];

const TESTIMONIOS = [
    { id: 1, name: "María Torres", org: "Red de Mujeres", quote: "Gracias a la plataforma logramos triplear nuestra audiencia en 3 meses.", photo: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 2, name: "Juan Pérez", org: "Jóvenes Con Futuro", quote: "Las herramientas prácticas nos ayudaron a automatizar procesos clave.", photo: "https://randomuser.me/api/portraits/men/46.jpg" },
    { id: 3, name: "Ana Quilca", org: "Comunidad Andina", quote: "Mentores comprometidos y contenidos aplicables desde el día uno.", photo: "https://randomuser.me/api/portraits/women/65.jpg" }
];

export default function LandingPage() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [submissions, setSubmissions] = useState<any[]>([]); // 👈 store db data

    useEffect(() => {
        // 👇 fetch submissions
        fetch("http://localhost:3000/api/submissions")
            .then((res) => res.json())
            .then((data) => {
                if (data.success) setSubmissions(data.submissions);
            })
            .catch((err) => console.error("❌ fetch error:", err));
    }, []);


    useEffect(() => {
        const t = setInterval(() => {
            setActiveSlide((s) => (s + 1) % TESTIMONIOS.length);
        }, 4500);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="page">
            <div className="header">
                <div className="logo">EscalaImpacto</div>
                <div className="nav">
                    <a href="#cursos">Cursos</a>
                    <a href="#por-que">Por qué</a>
                    <a href="#impacto">Impacto</a>
                    <a href="#contacto">Contacto</a> {/* ✅ new link */}
                    <button className="btnGhost">Iniciar sesión</button>
                </div>
            </div>

            {/* --- HERO --- */}
            <div className="hero">
                <div className="heroContent">
                    <h1>Aprende a escalar tu impacto con tecnología</h1>
                    <p className="subtitle">La plataforma creada para líderes sociales visionarios.</p>
                    <div className="heroActions">
                        <a href="#cursos" className="ctaMain">Explorar Cursos</a>
                        <a href="#comunidad" className="ctaAlt">Conoce la comunidad</a>
                    </div>
                </div>
                <div className="heroGraphic">
                    <div className="cardStack">
                        {COURSES.slice(0, 3).map((c) => (
                            <div key={c.id} className="previewCard">
                                <img src={c.img} alt="" />
                                <div className="previewMeta">
                                    <strong>{c.title}</strong>
                                    <small>{c.duration}</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- WHY US --- */}
            <div id="por-que" className="whyUs">
                <h2>¿Por qué elegirnos?</h2>
                <div className="featuresGrid">
                    <FeatureCard title="Comunidad de líderes" body="Red de pares, intercambio y colaboración." icon="🤝" />
                    <FeatureCard title="Herramientas prácticas" body="Plantillas, guías y software recomendado." icon="🛠️" />
                    <FeatureCard title="Mentores expertos" body="Mentoría y feedback personalizado." icon="🎓" />
                </div>
            </div>

            {/* --- COURSES --- */}
            <div id="cursos" className="courses">
                <div className="sectionHeader">
                    <h2>Cursos destacados</h2>
                    <p>Aprende con cursos diseñados para aplicar desde el primer día.</p>
                </div>
                <div className="courseGrid">
                    {COURSES.map((c) => (
                        <CourseCard key={c.id} course={c} />
                    ))}
                </div>
            </div>

            {/* --- IMPACT --- */}
            <div id="impacto" className="impactSection">
                <h2>Historias de impacto</h2>
                <div className="carousel">
                    <div className="carouselInner" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
                        {TESTIMONIOS.map((t) => (
                            <div key={t.id} className="testimonial">
                                <img src={t.photo} alt={`${t.name}`} />
                                <p className="quote">“{t.quote}”</p>
                                <div>{t.name} — {t.org}</div>
                            </div>
                        ))}
                    </div>
                    <div className="dots">
                        {TESTIMONIOS.map((_, i) => (
                            <button key={i} onClick={() => setActiveSlide(i)} className={i === activeSlide ? "dotActive" : "dot"} />
                        ))}
                    </div>
                </div>
            </div>

            {/* --- CTA --- */}
            <div className="ctaBand">
                <div>
                    <h3>Únete hoy y escala tu impacto</h3>
                    <p>Comienza gratis y descubre las herramientas para potenciar tu liderazgo.</p>
                </div>
                <div>
                    <a className="ctaBandBtn">Comenzar gratis</a>
                </div>
            </div>

            {/* --- CONTACT FORM --- */}
            <div id="contacto" className="contactSection">
                <h2>Contáctanos</h2>
                <p>Déjanos tus datos y te responderemos pronto.</p>
                <ContactForm /> {/* ✅ loads the form */}
            </div>

            <div className="submissionsSection">
                <h2>Mensajes Recibidos</h2>
                {submissions.length === 0 ? (
                    <p>No hay mensajes todavía.</p>
                ) : (
                    <ul>
                        {submissions.map((s) => (
                            <li key={s.id}>
                                <strong>{s.name}</strong> ({s.email}) <br />
                                <em>{s.subject}</em> — {s.message} <br />
                                {s.phone && <span>📞 {s.phone}</span>}
                                <div className="date">{new Date(s.created_at).toLocaleString()}</div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>


            {/* --- FOOTER --- */}
            <div className="footer">
                <div>© {new Date().getFullYear()} EscalaImpacto • Hecho para líderes sociales</div>
                <div className="footerLinks"><a>Privacidad</a><a>Contacto</a></div>
            </div>
        </div>
    );
}

function FeatureCard({ title, body, icon }: { title: string; body: string; icon: string }) {
    return (
        <div className="featureCard">
            <div className="icon">{icon}</div>
            <h4>{title}</h4>
            <p>{body}</p>
        </div>
    );
}

function CourseCard({ course }: { course: { id: number; title: string; desc: string; duration: string; img: string } }) {
    return (
        <div className="courseCard">
            <img src={course.img} alt="" />
            <div className="courseBody">
                <h3>{course.title}</h3>
                <p className="courseDesc">{course.desc}</p>
                <div className="courseFooter">
                    <span className="duration">{course.duration}</span>
                    <button className="enrollBtn">Inscribirme</button>
                </div>
            </div>
        </div>
    );
}
