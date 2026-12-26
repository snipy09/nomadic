import { shell, type MenuItemConstructorOptions } from 'electron';

/** The Linux menu bar: File (quit), Edit (copy/paste shortcuts), View and Help. */
export function linuxMenuTemplate(appName: string): MenuItemConstructorOptions[] {
  return [
    {
      label: 'File',
      submenu: [{ role: 'quit' }],
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    {
      role: 'help',
      submenu: [
        { label: 'Nomadic website', click: () => void shell.openExternal('https://nomadicai.vercel.app') },
        { type: 'separator' },
        { role: 'about', label: `About ${appName}` },
      ],
    },
  ];
}
