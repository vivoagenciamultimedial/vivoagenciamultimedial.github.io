import { useReducedMotion } from 'framer-motion';
import React, { useEffect, useId, useRef, useState } from 'react';

export default function Project3DMedia({ project }) {
  const reduceMotion = useReducedMotion();
  const [animatePreview, setAnimatePreview] = useState(false);
  const [status, setStatus] = useState('preview');
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('');
  const container = useRef(null), runtime = useRef(null), request = useRef(null);
  const exploreButton = useRef(null), cancelButton = useRef(null), errorMessage = useRef(null);
  const helpId = useId();

  function stop() {
    request.current?.abort();
    request.current = null;
    runtime.current?.dispose();
    runtime.current = null;
  }
  useEffect(() => () => stop(), []);
  useEffect(() => {
    if (status === 'loading') cancelButton.current?.focus({ preventScroll: true });
    if (status === 'ready') {
      container.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
      container.current?.querySelector('canvas')?.focus({ preventScroll: true });
    }
    if (status === 'error') errorMessage.current?.focus({ preventScroll: true });
  }, [status]);

  function showPreview() {
    stop(); setStatus('preview');
    requestAnimationFrame(() => exploreButton.current?.focus({ preventScroll: true }));
  }
  async function explore() {
    stop();
    const controller = new AbortController();
    request.current = controller;
    setStatus('loading'); setProgress(0); setMessage('');
    const fail = (error) => {
      if (controller.signal.aborted) return;
      stop();
      setMessage(error.message || 'No pudimos abrir el visor 3D. La animación sigue disponible.');
      setStatus('error');
    };
    try {
      const { createModelViewer } = await import('../../lib/modelViewer.js');
      if (controller.signal.aborted) return;
      runtime.current = createModelViewer({
        container: container.current, url: project.modelSrc, direction: project.modelDirection,
        label: project.title, helpId, signal: controller.signal,
        onProgress: (value) => { if (!controller.signal.aborted) setProgress(value); },
        onFailure: fail,
      });
      await runtime.current.ready;
      if (!controller.signal.aborted) setStatus('ready');
    } catch (error) { fail(error); }
  }
  const active = status === 'loading' || status === 'ready';
  return (
    <div className="vivo-model-media">
      <div className="vivo-model-stage" aria-busy={status === 'loading'}>
        {!active && <img src={reduceMotion && !animatePreview ? project.thumbnail : project.mediaSrc} alt={`${reduceMotion && !animatePreview ? "Vista estática" : "Vista animada en 360°"} de ${project.title}`} className="vivo-model-gif" />}
        <div ref={container} className="vivo-model-canvas" hidden={!active} onKeyDown={(event) => {
          if (event.key === 'Escape') { event.preventDefault(); showPreview(); }
        }} />
        {status === 'loading' && <p className="vivo-model-loading" role="status">{progress ? `Cargando modelo… ${progress}%` : 'Preparando visor 3D…'}</p>}
      </div>
      {status === 'error' && <p ref={errorMessage} tabIndex={-1} role="alert" className="vivo-model-error">{message}</p>}
      <div className="vivo-model-toolbar">
        {!active ? <button ref={exploreButton} type="button" className="vivo-model-primary" onClick={explore}>Explorar en 3D</button> : <>
          {status === 'ready' && <button type="button" onClick={() => runtime.current?.reset()}>Restablecer vista</button>}
          <button ref={cancelButton} type="button" onClick={showPreview}>{status === 'loading' ? 'Cancelar y ver animación' : 'Volver a la animación'}</button>
        </>}
        {!active && reduceMotion && <button type="button" onClick={() => setAnimatePreview((value) => !value)}>{animatePreview ? "Usar imagen estática" : "Ver animación"}</button>}
        <p id={helpId} className="vivo-model-help">{active ? 'Arrastrá para rotar. Rueda o dos dedos para acercar y alejar. Con foco en el modelo: flechas para girar, + / − para zoom, Inicio para restablecer y Esc para salir.' : 'La animación se mantiene disponible. Activá el visor para recorrer el modelo a tu ritmo.'}</p>
      </div>
      {project.id === '3d-ruinas' && <p className="vivo-model-note">Esta escena tiene muchos detalles. Si la interacción resulta lenta en tu equipo, volvé a la animación.</p>}
    </div>
  );
}
