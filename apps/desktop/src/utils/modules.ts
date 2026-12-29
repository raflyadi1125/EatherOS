const names = [
  'Performance', 'Processes', 'Hardware', 'Storage', 'Network', 'Services', 'Startup',
  'Alerts', 'History', 'Automation', 'Plugins', 'Terminal', 'Diagnostics', 'Benchmarks',
  'Events', 'Background', 'Reports', 'Profiles', 'Settings',
]

export const pendingModules = names.map((label) => ({ path: label.toLowerCase(), label }))

export const modules = [{ path: '', label: 'Overview' }, ...pendingModules]