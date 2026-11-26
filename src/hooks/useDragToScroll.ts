"use client";

import { useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";

const DRAG_THRESHOLD_PX = 6;

export function useDragToScroll(trackRef: RefObject<HTMLDivElement | null>) {
  const [isDragging, setIsDragging] = useState(false);

  const pointerDownRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const didDragRef = useRef(false);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    // Mantém o scroll/momentum nativo em telas touch e caneta
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    const el = trackRef.current;
    if (!el) return;

    pointerDownRef.current = true;
    pointerIdRef.current = e.pointerId;
    startXRef.current = e.clientX;
    startScrollLeftRef.current = el.scrollLeft;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    didDragRef.current = false;
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!pointerDownRef.current || e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;

    const deltaX = e.clientX - startXRef.current;

    if (!didDragRef.current && Math.abs(deltaX) >= DRAG_THRESHOLD_PX) {
      didDragRef.current = true;
      setIsDragging(true);
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        // Ignora se pointer capture não estiver disponível
      }
    }

    if (didDragRef.current) {
      const now = performance.now();
      const dt = Math.max(1, now - lastTimeRef.current);
      velocityRef.current = (e.clientX - lastXRef.current) / dt;
      lastXRef.current = e.clientX;
      lastTimeRef.current = now;

      el.scrollLeft = startScrollLeftRef.current - deltaX;
    }
  }

  function finishDrag(e: PointerEvent<HTMLDivElement>) {
    if (!pointerDownRef.current) return;
    const el = trackRef.current;
    const wasDragging = didDragRef.current;
    const velocity = velocityRef.current;

    pointerDownRef.current = false;
    setIsDragging(false);

    if (el && pointerIdRef.current !== null) {
      try {
        if (el.hasPointerCapture(pointerIdRef.current)) {
          el.releasePointerCapture(pointerIdRef.current);
        }
      } catch {
        // Ignora se já liberado
      }
    }
    pointerIdRef.current = null;

    if (wasDragging && el && Math.abs(velocity) > 0.25) {
      const momentum = Math.max(-420, Math.min(420, -velocity * 180));
      el.scrollBy({ left: momentum, behavior: "smooth" });
    }

    if (wasDragging) {
      // Limpa o flag após o evento click sintético do browser
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 0);
    }

    // Evita warning de parâmetro não usado quando chamado por cancel/up
    void e;
  }

  function onClickCapture(e: MouseEvent<HTMLDivElement>) {
    if (didDragRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  function onDragStart(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
  }

  return {
    isDragging,
    dragHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onClickCapture,
      onDragStart,
    },
  };
}
