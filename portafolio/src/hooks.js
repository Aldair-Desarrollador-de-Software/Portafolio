import { useCallback, useEffect, useState } from "react";

const reducido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Tema claro/oscuro: respeta el sistema y recuerda la elección. Usa View Transitions si existen. */
export function useTema() {
  const [oscuro, setOscuro] = useState(() => {
    const el = document.documentElement;
    return el.dataset.theme
      ? el.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const alternar = useCallback(() => {
    const siguiente = !oscuro;
    const aplicar = () => {
      document.documentElement.dataset.theme = siguiente ? "dark" : "light";
      setOscuro(siguiente);
    };
    try { localStorage.setItem("tema", siguiente ? "dark" : "light"); } catch { /* sin almacenamiento */ }
    if (document.startViewTransition && !reducido()) document.startViewTransition(aplicar);
    else aplicar();
  }, [oscuro]);

  return [oscuro, alternar];
}

/** Repositorios públicos (sin forks) desde la API de GitHub. Falla en silencio. */
export function useRepos(usuario, excluir = []) {
  const [estado, setEstado] = useState({ repos: [], total: null });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${usuario}/repos?per_page=100&sort=updated`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        const propios = d.filter((r) => !r.fork && !excluir.includes(r.name));
        setEstado({ repos: propios.slice(0, 8), total: d.length });
      })
      .catch(() => {});
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario]);

  return estado;
}

/** Id de la sección visible, para resaltar el enlace activo del menú. */
export function useSeccionActiva(ids) {
  const [activa, setActiva] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.map((id) => document.getElementById(id)).filter(Boolean).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return activa;
}
