export function validateLayout(layout) {
  if (!layout) {
    throw new Error('Layout is null or undefined');
  }
  if (!Array.isArray(layout.rootNodes)) {
    throw new Error('layout.rootNodes must be an array');
  }
  if (typeof layout.nodes !== 'object' || layout.nodes === null) {
    throw new Error('layout.nodes must be an object');
  }
  if (layout.rootNodes.length === 0) {
    throw new Error('layout.rootNodes is empty');
  }

  const rootId = layout.rootNodes[0];
  if (!layout.nodes[rootId]) {
    throw new Error(`Root node "${rootId}" not found in nodes`);
  }

  return true;
}