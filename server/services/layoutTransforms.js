// Deep clone helper — never mutate input
function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// Get the artboard node from layout
function getArtboard(layout) {
  const rootId = layout.rootNodes[0];
  return layout.nodes[rootId];
}

// Resize the entire artboard and recompute all children positions
export function resizeArtboard(layout, newWidth, newHeight) {
  const updated = clone(layout);
  const rootId = updated.rootNodes[0];
  const artboard = updated.nodes[rootId];

  artboard.width = newWidth;
  artboard.height = newHeight;

  if (artboard.children && artboard.children.length > 0) {
    artboard.children.forEach((childId) => {
      const node = updated.nodes[childId];
      if (!node) return;

      node.x = node.nx * newWidth;
      node.y = node.ny * newHeight;
      node.width = node.nw * newWidth;
      node.height = node.nh * newHeight;
    });
  }

  return updated;
}

// Move a node by semantic position name
export function moveNode(layout, nodeId, position) {
  const updated = clone(layout);
  const artboard = getArtboard(updated);
  const node = updated.nodes[nodeId];

  if (!node) return updated;

  const aW = artboard.width;
  const aH = artboard.height;

  switch (position) {
    case 'top':
      node.ny = 0.05;
      node.y = node.ny * aH;
      break;
    case 'bottom':
      node.ny = 0.85;
      node.y = node.ny * aH;
      break;
    case 'center':
      node.nx = 0.5 - node.nw / 2;
      node.ny = 0.5 - node.nh / 2;
      node.x = node.nx * aW;
      node.y = node.ny * aH;
      break;
    case 'left':
      node.nx = 0.05;
      node.x = node.nx * aW;
      break;
    case 'right':
      node.nx = 0.95 - node.nw;
      node.x = node.nx * aW;
      break;
    default:
      break;
  }

  return updated;
}

// Scale a node's size up or down
export function resizeNode(layout, nodeId, scaleFactor) {
  const updated = clone(layout);
  const artboard = getArtboard(updated);
  const node = updated.nodes[nodeId];

  if (!node) return updated;

  node.width = node.width * scaleFactor;
  node.height = node.height * scaleFactor;
  node.nw = node.width / artboard.width;
  node.nh = node.height / artboard.height;

  // If text node, scale font size too
  if (node.type === 'text' && node.style?.visual?.fontSize) {
    node.style.visual.fontSize = Math.round(
      node.style.visual.fontSize * scaleFactor
    );
  }

  return updated;
}