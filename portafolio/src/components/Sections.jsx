export function Seccion({ id, titulo, children }) {
  return (
    <section className="seccion wrap" id={id} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`}>{titulo}</h2>
      {children}
    </section>
  );
}

export function Proyectos({ proyectos }) {
  return (
    <Seccion id="proyectos" titulo="Proyectos destacados">
      <ul className="proyectos">
        {proyectos.map((p) => (
          <li key={p.nombre} className={p.destacado ? "proyecto dest" : "proyecto"}>
            <a href={p.repo} target="_blank" rel="noreferrer">
              {p.destacado && <span className="insignia">Proyecto principal</span>}
              <h3>{p.nombre}</h3>
              <p>{p.desc}</p>
              <ul className="chips" aria-label="Tecnologías">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <span className="ver">Ver código en GitHub</span>
            </a>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}

export function Stack({ stack }) {
  return (
    <Seccion id="stack" titulo="Stack tecnológico">
      <dl className="stack">
        {Object.entries(stack).map(([grupo, techs]) => (
          <div key={grupo}>
            <dt>{grupo}</dt>
            <dd><ul className="chips">{techs.map((t) => <li key={t}>{t}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </Seccion>
  );
}

export function Trayectoria({ formacion, experiencia }) {
  return (
    <Seccion id="trayectoria" titulo="Trayectoria">
      <div className="dos">
        <div>
          <h3>Formación</h3>
          <ol className="linea-t">
            {formacion.map((f) => <li key={f.t}><b>{f.t}</b><span>{f.d}</span></li>)}
          </ol>
        </div>
        <div>
          <h3>Experiencia laboral</h3>
          <ol className="linea-t">
            {experiencia.map((e) => <li key={e.t}><b>{e.t}</b><span>{e.f}. {e.d}</span></li>)}
          </ol>
          <p className="nota">Venir del mostrador me da una visión real del negocio que hoy automatizo con software.</p>
        </div>
      </div>
    </Seccion>
  );
}

export function Repos({ repos, total, perfil }) {
  if (!repos.length) return null;
  return (
    <Seccion id="repos" titulo={total ? `Más código (${total} repositorios)` : "Más código"}>
      <ul className="repos">
        {repos.map((r) => (
          <li key={r.id}>
            <a href={r.html_url} target="_blank" rel="noreferrer"><b>{r.name}</b><span>{r.language || "Sin lenguaje"}</span></a>
          </li>
        ))}
      </ul>
      <a className="ver-todo" href={`${perfil.github}?tab=repositories`} target="_blank" rel="noreferrer">Ver todos en GitHub</a>
    </Seccion>
  );
}

export function Contacto({ perfil }) {
  const asunto = encodeURIComponent("Oportunidad de desarrollador fullstack");
  return (
    <Seccion id="contacto" titulo="Contacto">
      <p className="contacto-t">¿Tienes una vacante fullstack? Conversemos.</p>
      <a className="correo" href={`mailto:${perfil.correo}?subject=${asunto}`}>{perfil.correo}</a>
      <p className="contacto-s">
        También en <a href={perfil.github} target="_blank" rel="noreferrer">GitHub</a> y{" "}
        <a href={perfil.youtube} target="_blank" rel="noreferrer">YouTube</a>. Comparto código y pruebas técnicas cuando las necesites.
      </p>
    </Seccion>
  );
}
