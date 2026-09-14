import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getProjectBySlug, getProjectMedia } from '@/services/projects';

describe('Setterlun screenshot case study', () => {
  it('resolves a private archive entry with valid optimized assets and capability references', async () => {
    const project = await getProjectBySlug('setterlun-university');
    expect(project).toBeDefined();
    if (!project) return;
    expect(project.access).toBe('restricted');
    expect(project.featured).toBe(false);
    expect(project.live_url).toBeUndefined();
    expect(project.repo_url).toBeUndefined();
    expect(project.demo_video_url).toBeUndefined();
    const media = await getProjectMedia(project.id);
    expect(media.length).toBeGreaterThanOrEqual(18);
    expect(new Set(media.map(item => item.id)).size).toBe(media.length);
    expect(media.map(item => item.sort_order)).toEqual(media.map(item => item.sort_order).sort((a,b)=>a-b));
    for (const item of media) {
      expect(item.alt).toBeTruthy();
      expect(item.caption).toBeTruthy();
      expect(item.width).toBeGreaterThan(0);
      expect(item.height).toBeGreaterThan(0);
      for (const url of [item.url, item.thumbnail_url]) {
        expect(url).toMatch(/^\/assets\/projects\/setterlun\//);
        expect(existsSync(path.join(process.cwd(), 'public', url!))).toBe(true);
      }
    }
    expect(project.capabilities!.length).toBeGreaterThanOrEqual(11);
    for (const capability of project.capabilities!) {
      for (const id of capability.media_ids ?? []) expect(media.some(item=>item.id===id)).toBe(true);
    }
  });
});
