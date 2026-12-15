// Placeholder for screens we have not built yet.
export const todo = (title, step, fixes) => ({
  tab: null,
  topbar: { type: 'title', title, back: true },
  render: () => `
    <section class="screen todo">
      <strong>${title}</strong>
      <p>الخطوة ${step} · قيد البناء</p>
      <p style="margin-top:12px;font-size:13px">${fixes}</p>
    </section>`,
});
