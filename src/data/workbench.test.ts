import { expect, it } from 'vitest';
import { edges, tasks, tiers } from './workbench';

const nodeIds = tiers.flatMap((t) => t.zones.flatMap((z) => z.nodes.map((n) => n.id)));

it('draws lines only between zones of neighbouring tiers', () => {
  expect(edges).toHaveLength(tiers.length - 1);
  edges.forEach((group, i) => {
    for (const edge of group) {
      const [from, to] = edge.split('--');
      expect(tiers[i].zones.map((z) => z.id), edge).toContain(from);
      expect(tiers[i + 1].zones.map((z) => z.id), edge).toContain(to);
    }
  });
});

it('gives every task only nodes and lines that are on the map', () => {
  expect(new Set(nodeIds).size).toBe(nodeIds.length);
  for (const task of tasks) {
    for (const id of task.steps.flatMap((s) => s.nodes)) expect(nodeIds, `${task.id} ${id}`).toContain(id);
    for (const edge of task.edges) expect(edges.flat(), `${task.id} ${edge}`).toContain(edge);
  }
});

it('lets Claude cloud sessions reach only the cloud MCP servers', () => {
  expect(edges.flat().filter((e) => e.startsWith('claude-cloud--'))).toEqual(['claude-cloud--cloudflare']);
});

it('publishes no ports, local addresses or private hosts', () => {
  expect(JSON.stringify([tiers, tasks])).not.toMatch(/localhost|127\.0\.0\.1|host\.docker|workers\.dev|:\d{4}/);
});
