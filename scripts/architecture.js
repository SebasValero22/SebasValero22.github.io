/* ==========================================================================
   Interactive Architecture Explorer
   Desktop: Aspect-preserved 1000x560 SVG edge layer + HTML accessible nodes.
   Mobile (<760px): Clean ordered vertical flow stack.
   ========================================================================== */

import { ARCHITECTURES } from './data.js';

const VIEWBOX_W = 1000;
const VIEWBOX_H = 560;
const TRACE_INTERVAL_MS = 1850;

let state = {
  systemId: 'nyra',
  selectedNodeId: ARCHITECTURES.nyra.nodes[0].id,
  traceTimer: null,
  traceIndex: -1
};

let dom = {};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function getSystem() {
  return ARCHITECTURES[state.systemId];
}

function getNeighbors(system, nodeId) {
  const neighbors = new Set();
  for (const edge of system.edges) {
    if (edge.from === nodeId) neighbors.add(edge.to);
    if (edge.to === nodeId) neighbors.add(edge.from);
  }
  return neighbors;
}

function getNodeById(system, nodeId) {
  return system.nodes.find((n) => n.id === nodeId) || system.nodes[0];
}

function stopTrace() {
  if (state.traceTimer) {
    clearInterval(state.traceTimer);
    state.traceTimer = null;
  }
  state.traceIndex = -1;
  if (dom.traceBtn) {
    dom.traceBtn.classList.remove('is-tracing');
    dom.traceBtn.setAttribute('aria-pressed', 'false');
    dom.traceBtn.textContent = 'Trace Request Flow';
  }
}

function buildCurvedPath(a, b) {
  const x1 = (a.x / 100) * VIEWBOX_W;
  const y1 = (a.y / 100) * VIEWBOX_H;
  const x2 = (b.x / 100) * VIEWBOX_W;
  const y2 = (b.y / 100) * VIEWBOX_H;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const cx1 = x1 + dx * 0.42;
  const cy1 = y1 + dy * 0.08;
  const cx2 = x2 - dx * 0.42;
  const cy2 = y2 - dy * 0.08;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function renderSvgEdges(system, activeNodeId, neighbors, tracePair) {
  const svg = dom.svg;
  svg.replaceChildren();

  const svgNS = 'http://www.w3.org/2000/svg';
  const defs = document.createElementNS(svgNS, 'defs');

  const createMarker = (id, color) => {
    const marker = document.createElementNS(svgNS, 'marker');
    marker.setAttribute('id', id);
    marker.setAttribute('viewBox', '0 0 10 10');
    marker.setAttribute('refX', '9');
    marker.setAttribute('refY', '5');
    marker.setAttribute('markerWidth', '5.5');
    marker.setAttribute('markerHeight', '5.5');
    marker.setAttribute('orient', 'auto-start-reverse');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M 0 1.5 L 9 5 L 0 8.5 z');
    path.setAttribute('fill', color);
    marker.appendChild(path);
    return marker;
  };

  defs.appendChild(createMarker('arrow-muted', 'rgba(224,214,201,0.32)'));
  defs.appendChild(createMarker('arrow-accent', 'rgba(222,141,74,0.92)'));
  svg.appendChild(defs);

  system.edges.forEach((edge, i) => {
    const a = getNodeById(system, edge.from);
    const b = getNodeById(system, edge.to);
    const d = buildCurvedPath(a, b);
    const isTraceEdge =
      tracePair &&
      ((edge.from === tracePair.from && edge.to === tracePair.to) ||
        (edge.to === tracePair.from && edge.from === tracePair.to));
    const isConnected = edge.from === activeNodeId || edge.to === activeNodeId;

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('id', `edge-${system.id}-${i}`);
    path.setAttribute('d', d);
    path.setAttribute(
      'class',
      `arch-edge${isTraceEdge ? ' is-trace-active' : isConnected ? ' is-connected' : activeNodeId ? ' is-dimmed' : ''}`
    );
    if (isTraceEdge || isConnected) {
      path.setAttribute('marker-end', 'url(#arrow-accent)');
    } else {
      path.setAttribute('marker-end', 'url(#arrow-muted)');
    }
    svg.appendChild(path);

    if (isTraceEdge) {
      const pulse = document.createElementNS(svgNS, 'circle');
      pulse.setAttribute('r', '4.2');
      pulse.setAttribute('fill', '#E8A468');
      const motion = document.createElementNS(svgNS, 'animateMotion');
      motion.setAttribute('dur', '1.4s');
      motion.setAttribute('repeatCount', 'indefinite');
      motion.setAttribute('path', d);
      pulse.appendChild(motion);
      svg.appendChild(pulse);
    }
  });
}

function renderDesktopNodes(system, activeNodeId, neighbors) {
  dom.nodesLayer.replaceChildren();
  system.nodes.forEach((node) => {
    const btn = el('button', 'arch-node');
    btn.type = 'button';
    btn.id = `arch-node-${system.id}-${node.id}`;
    btn.style.left = `${node.x}%`;
    btn.style.top = `${node.y}%`;
    btn.setAttribute('aria-pressed', node.id === activeNodeId ? 'true' : 'false');

    if (node.id === activeNodeId) {
      btn.classList.add('is-selected');
    } else if (neighbors.has(node.id)) {
      btn.classList.add('is-neighbor');
    } else if (activeNodeId) {
      btn.classList.add('is-dimmed');
    }

    btn.appendChild(el('span', 'arch-node-layer', node.layer));
    btn.appendChild(el('span', 'arch-node-title', node.title));
    btn.appendChild(el('span', 'arch-node-sub', node.sub));

    btn.addEventListener('click', () => {
      stopTrace();
      state.selectedNodeId = node.id;
      render();
    });

    dom.nodesLayer.appendChild(btn);
  });
}

function renderMobileFlow(system, activeNodeId, neighbors) {
  dom.mobileFlow.replaceChildren();
  const orderedIds = system.traceOrder || system.nodes.map((n) => n.id);
  const ordered = orderedIds.map((id) => getNodeById(system, id));

  ordered.forEach((node, idx) => {
    const stepWrap = el('div', 'mobile-flow-step');
    const btn = el('button', 'mobile-flow-btn');
    btn.type = 'button';
    btn.setAttribute('aria-pressed', node.id === activeNodeId ? 'true' : 'false');
    if (node.id === activeNodeId) btn.classList.add('is-selected');
    else if (neighbors.has(node.id)) btn.classList.add('is-neighbor');

    btn.appendChild(el('span', 'arch-node-layer', node.layer));
    btn.appendChild(el('span', 'arch-node-title', node.title));
    btn.appendChild(el('span', 'arch-node-sub', node.sub));

    btn.addEventListener('click', () => {
      stopTrace();
      state.selectedNodeId = node.id;
      render();
    });

    stepWrap.appendChild(btn);
    if (idx < ordered.length - 1) {
      stepWrap.appendChild(el('div', 'mobile-flow-connector', '↓ Connected layer'));
    }
    dom.mobileFlow.appendChild(stepWrap);
  });
}

function renderInspector(system, activeNode, neighbors) {
  dom.inspectorBadge.textContent = activeNode.layer;
  dom.inspectorTitle.textContent = activeNode.title;
  dom.inspectorSummary.textContent = activeNode.role;

  const isTracing = state.traceIndex >= 0;
  if (isTracing) {
    dom.inspectorStep.hidden = false;
    dom.inspectorStep.textContent = `Step ${state.traceIndex + 1} of ${system.traceOrder.length}`;
    dom.inspectorTraceNote.hidden = false;
    dom.inspectorTraceNote.textContent = activeNode.traceNote;
  } else {
    dom.inspectorStep.hidden = true;
    dom.inspectorTraceNote.hidden = true;
  }

  dom.inspectorTech.replaceChildren();
  activeNode.tech.forEach((t) => {
    dom.inspectorTech.appendChild(el('span', 'stack-chip', t));
  });

  dom.inspectorLinks.replaceChildren();
  [...neighbors].forEach((nid) => {
    const target = getNodeById(system, nid);
    const hop = el('button', 'inspector-hop-btn', `${target.title} →`);
    hop.type = 'button';
    hop.addEventListener('click', () => {
      stopTrace();
      state.selectedNodeId = target.id;
      render();
    });
    dom.inspectorLinks.appendChild(hop);
  });

  dom.inspectorFooter.textContent = system.footerNote;
  dom.canvasCaption.textContent = system.caption;
}

function render() {
  const system = getSystem();
  const activeNode = getNodeById(system, state.selectedNodeId);
  const neighbors = getNeighbors(system, activeNode.id);

  let tracePair = null;
  if (state.traceIndex > 0) {
    tracePair = {
      from: system.traceOrder[state.traceIndex - 1],
      to: system.traceOrder[state.traceIndex]
    };
  }

  dom.tabs.forEach((tab) => {
    const selected = tab.dataset.system === state.systemId;
    tab.setAttribute('aria-selected', selected ? 'true' : 'false');
    tab.setAttribute('tabindex', selected ? '0' : '-1');
  });

  renderSvgEdges(system, activeNode.id, neighbors, tracePair);
  renderDesktopNodes(system, activeNode.id, neighbors);
  renderMobileFlow(system, activeNode.id, neighbors);
  renderInspector(system, activeNode, neighbors);
}

function advanceTrace() {
  const system = getSystem();
  state.traceIndex = (state.traceIndex + 1) % system.traceOrder.length;
  state.selectedNodeId = system.traceOrder[state.traceIndex];
  render();
}

export function toggleTrace() {
  if (state.traceTimer) {
    stopTrace();
    render();
    return;
  }
  const system = getSystem();
  state.traceIndex = 0;
  state.selectedNodeId = system.traceOrder[0];
  dom.traceBtn.classList.add('is-tracing');
  dom.traceBtn.setAttribute('aria-pressed', 'true');
  dom.traceBtn.textContent = 'Stop Trace';
  render();
  state.traceTimer = setInterval(advanceTrace, TRACE_INTERVAL_MS);
}

export function selectSystem(systemId, scrollIntoView = false) {
  if (!ARCHITECTURES[systemId]) return;
  stopTrace();
  state.systemId = systemId;
  state.selectedNodeId = ARCHITECTURES[systemId].nodes[0].id;
  render();
  if (scrollIntoView) {
    const section = document.getElementById('architecture');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

export function initArchitectureExplorer() {
  const root = document.getElementById('architecture');
  if (!root) return;

  dom = {
    tabs: [...root.querySelectorAll('.arch-tab')],
    traceBtn: document.getElementById('arch-trace-btn'),
    resetBtn: document.getElementById('arch-reset-btn'),
    canvasCaption: document.getElementById('arch-canvas-caption'),
    svg: document.getElementById('arch-svg'),
    nodesLayer: document.getElementById('arch-nodes-layer'),
    mobileFlow: document.getElementById('arch-mobile-flow'),
    inspectorBadge: document.getElementById('inspector-badge'),
    inspectorStep: document.getElementById('inspector-step'),
    inspectorTitle: document.getElementById('inspector-title'),
    inspectorSummary: document.getElementById('inspector-summary'),
    inspectorTraceNote: document.getElementById('inspector-trace-note'),
    inspectorTech: document.getElementById('inspector-tech'),
    inspectorLinks: document.getElementById('inspector-links'),
    inspectorFooter: document.getElementById('inspector-footer')
  };

  dom.tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      selectSystem(tab.dataset.system, false);
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = dom.tabs[(idx + dir + dom.tabs.length) % dom.tabs.length];
        next.focus();
        selectSystem(next.dataset.system, false);
      }
    });
  });

  if (dom.traceBtn) {
    dom.traceBtn.addEventListener('click', toggleTrace);
  }

  if (dom.resetBtn) {
    dom.resetBtn.addEventListener('click', () => {
      stopTrace();
      state.selectedNodeId = getSystem().nodes[0].id;
      render();
    });
  }

  render();
}
