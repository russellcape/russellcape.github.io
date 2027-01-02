// Development tool: press L to outline and name every component on the page.
// It reads React's internal tree, which can change between versions, so main.tsx
// only loads it in development and it's never part of the published site.

interface Fiber {
  type: unknown;
  stateNode: unknown;
  child: Fiber | null;
  sibling: Fiber | null;
}

const SECTIONS = ['Header', 'Hero', 'Projects', 'ProjectIntro', 'About', 'Contact'];
// These cover the whole page, so a label would only add clutter.
const SKIPPED = ['App', 'HomePage', 'ProjectPage'];
const SECTION_COLOR = '#b3005e';
const COMPONENT_COLOR = '#0a6b3d';

const overlay = document.createElement('div');
overlay.id = 'component-labels';
overlay.hidden = true;
overlay.setAttribute('aria-hidden', 'true');
overlay.style.cssText = 'position:absolute;top:0;left:0;pointer-events:none;z-index:9999';
document.body.append(overlay);

function children(fiber: Fiber): Fiber[] {
  const list: Fiber[] = [];
  for (let child = fiber.child; child; child = child.sibling) list.push(child);
  return list;
}

/** The outermost page elements a component renders. */
function elementsOf(fiber: Fiber): Element[] {
  return children(fiber).flatMap((child) =>
    child.stateNode instanceof Element ? [child.stateNode] : elementsOf(child),
  );
}

function draw() {
  overlay.replaceChildren();
  if (overlay.hidden) return;

  const root = document.getElementById('root')!;
  const key = Object.keys(root).find((name) => name.startsWith('__reactContainer$'));
  if (!key) return;

  const container = (root as unknown as Record<string, Fiber>)[key];
  const placed: DOMRect[] = [];

  function visit(fiber: Fiber) {
    const name = typeof fiber.type === 'function' ? fiber.type.name : '';
    if (name && !SKIPPED.includes(name)) label(name, elementsOf(fiber));
    children(fiber).forEach(visit);
  }

  function label(name: string, elements: Element[]) {
    if (elements.length === 0) return;
    const rects = elements.map((element) => element.getBoundingClientRect());
    const left = Math.min(...rects.map((r) => r.left)) + window.scrollX;
    const top = Math.min(...rects.map((r) => r.top)) + window.scrollY;
    const right = Math.max(...rects.map((r) => r.right)) + window.scrollX;
    const bottom = Math.max(...rects.map((r) => r.bottom)) + window.scrollY;
    const color = SECTIONS.includes(name) ? SECTION_COLOR : COMPONENT_COLOR;

    const box = document.createElement('div');
    box.style.cssText = `position:absolute;box-sizing:border-box;left:${left}px;top:${top}px;width:${right - left}px;height:${bottom - top}px;outline:2px dashed ${color};outline-offset:-2px`;

    const tag = document.createElement('span');
    tag.textContent = name;
    tag.style.cssText = `position:absolute;z-index:1;padding:1px 6px;background:${color};color:white;font:600 12px/16px system-ui,sans-serif;white-space:nowrap`;
    overlay.append(box, tag);

    // Components often start at the same corner, so move a label right, then down, until it fits.
    const { width, height } = tag.getBoundingClientRect();
    const pageWidth = document.documentElement.clientWidth;
    const startX = Math.max(0, Math.min(left, pageWidth - width));
    let x = startX;
    let y = Math.max(0, top - height / 2);
    let hit: DOMRect | undefined;
    while (
      (hit = placed.find((p) => x < p.right && x + width > p.left && y < p.bottom && y + height > p.top))
    ) {
      x = hit.right + 2;
      if (x + width > pageWidth) {
        x = startX;
        y += height + 2;
      }
    }
    tag.style.left = `${x}px`;
    tag.style.top = `${y}px`;
    placed.push(new DOMRect(x, y, width, height));
  }

  visit((container.stateNode as { current: Fiber }).current);
}

// Redraw when the page changes size, or when React updates it (such as the project filter).
new ResizeObserver(draw).observe(document.body);
new MutationObserver(draw).observe(document.getElementById('root')!, { childList: true, subtree: true });
document.fonts.ready.then(draw);

window.addEventListener('keydown', (event) => {
  if (event.key.toLowerCase() === 'l' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    overlay.hidden = !overlay.hidden;
    draw();
  }
});

export {};
