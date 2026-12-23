const OPTIONS = [['music', 'Música'], ['sfx', 'Efectos'], ['vibrate', 'Vibración (Android)'], ['fps', 'Mostrar fps']];

export function openSettings({ panel, save, persist, done }) {
  panel.show({
    title: 'Ajustes',
    actions: [
      ...OPTIONS.map(([key, label]) => ({
        label: `${label}: ${save.settings[key] ? 'sí' : 'no'}`,
        run: () => {
          save.settings[key] = !save.settings[key];
          persist();
          openSettings({ panel, save, persist, done });
        },
      })),
      { label: 'Volver al mapa', run: done },
    ],
  });
}
