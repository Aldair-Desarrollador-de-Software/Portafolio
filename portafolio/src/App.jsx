import { useEffect, useState } from "react";
import { perfil, stack, proyectos, formacion, experiencia } from "./data.js";

function Seccion({ id, titulo, children }) {
  return (
    <section id={id}>
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

export default function App() {
  const [repos, setRepos] = useState([]);
  const [total, setTotal] = useState(46);
  const [tema, setTema] = useState(() => {
    try { return localStorage.getItem("tema"); } catch { return null; }
  });

  useEffect(() => {
    if (!tema) return;
    document.documentElement.dataset.theme = tema;
    try { localStorage.setItem("tema", tema); } catch { /* sin almacenamiento */ }
  }, [tema]);

  useEffect(() => {
    fetch(`https://api.github.com/users/${perfil.usuario}/repos?per_page=100&sort=updated`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setTotal(d.length);
        setRepos(d.filter((r) => !r.fork).slice(0, 9));
      })
      .catch(() => {});
  }, []);

  const alternarTema = () => {
    const oscuro = document.documentElement.dataset.theme
      ? document.documentElement.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    setTema(oscuro ? "light" : "dark");
  };

  return (
    <>
      <div className="w">
        <nav>
          <b>{perfil.nombre.split(" ")[0]}<span className="pt">.dev</span></b>
          <div>
            <a href="#proyectos">Proyectos</a>
            <a href="#stack">Stack</a>
            <a href="#trayectoria">Trayectoria</a>
            <a href="#contacto">Contacto</a>
            <button className="tg" onClick={alternarTema} aria-label="Cambiar tema">Tema</button>
          </div>
        </nav>

        <header>
          <span className="tag">● Disponible para trabajar</span>
          <h1>{perfil.nombre}</h1>
          <p className="rol">{perfil.rol}</p>
          <p className="lead">{perfil.resumen}</p>
          <div className="btns">
            <a className="b p" href="#contacto">Contáctame</a>
            <a className="b" href={perfil.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="b" href={perfil.youtube} target="_blank" rel="noreferrer">YouTube</a>
          </div>
          <div className="stats">
            <div className="card"><div className="n">{total}</div><div className="l">repositorios en GitHub</div></div>
            <div className="card"><div className="n">3</div><div className="l">áreas: desarrollo, redes y ciberseguridad</div></div>
            <div className="card"><div className="n">B1+</div><div className="l">inglés intermedio</div></div>
          </div>
        </header>

        <Seccion id="proyectos" titulo="Proyectos">
          <div className="grid">
            {proyectos.map((p) => (
              <article key={p.nombre} className={"card" + (p.destacado ? " dest" : "")}>
                {p.destacado && <span className="tag sm">Destacado</span>}
                <h3>{p.nombre}</h3>
                <p>{p.desc}</p>
                <div className="chips">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                <a href={p.repo} target="_blank" rel="noreferrer">Ver código →</a>
              </article>
            ))}
          </div>
        </Seccion>

        <Seccion id="stack" titulo="Stack">
          {Object.entries(stack).map(([grupo, techs]) => (
            <div key={grupo} className="grp">
              <span className="gl">{grupo}</span>
              <div className="chips">{techs.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            </div>
          ))}
        </Seccion>

        <Seccion id="trayectoria" titulo="Trayectoria">
          <div className="dos">
            <div>
              <h3 className="sub">Formación</h3>
              <div className="tl">
                {formacion.map((f) => (
                  <div className="it" key={f.t}><b>{f.t}</b><span>{f.d}</span></div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="sub">Experiencia laboral</h3>
              <div className="tl">
                {experiencia.map((e) => (
                  <div className="it" key={e.t}><b>{e.t}</b><span>{e.f} · {e.d}</span></div>
                ))}
              </div>
              <p className="nota">Mi experiencia en ventas y caja me da una visión real del negocio que hoy automatizo con software.</p>
            </div>
          </div>
        </Seccion>

        {repos.length > 0 && (
          <Seccion id="repos" titulo="Últimos repositorios">
            <div className="repos">
              {repos.map((r) => (
                <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="repo">
                  <b>{r.name}</b>
                  <span>{r.language || "—"}</span>
                </a>
              ))}
            </div>
          </Seccion>
        )}

        <Seccion id="contacto" titulo="Contacto">
          <div className="card cta">
            <p className="big">¿Tienes una vacante de desarrollo fullstack?</p>
            <p className="mut">Escríbeme y conversamos. Con gusto comparto código, pruebas técnicas y referencias de mis proyectos.</p>
            <div className="btns">
              <a className="b p" href={`mailto:${perfil.correo}?subject=${encodeURIComponent("Oportunidad · Desarrollador Fullstack")}`}>{perfil.correo}</a>
              <a className="b" href={perfil.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="b" href={perfil.youtube} target="_blank" rel="noreferrer">YouTube</a>
            </div>
          </div>
        </Seccion>

        <footer>
          <span>© {new Date().getFullYear()} {perfil.nombre}</span>
          <span>Hecho con React + Vite · Publicado con GitHub Pages</span>
        </footer>
      </div>
    </>
  );
}
