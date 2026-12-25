import { describe, expect, it, vi } from 'vitest';

vi.mock('electron', () => ({ shell: { openExternal: vi.fn() } }));

describe('Linux menu', () => {
  it('has the File, Edit, View and Help menus, so Ctrl shortcuts work', async () => {
    const { linuxMenuTemplate } = await import('../menu');
    const menu = linuxMenuTemplate('Nomadic');
    expect(menu.map((m) => m.label ?? m.role)).toEqual(['File', 'editMenu', 'View', 'help']);
    const fileMenu = menu[0].submenu as { role?: string }[];
    expect(fileMenu.map((i) => i.role)).toEqual(['quit']);
  });
});
