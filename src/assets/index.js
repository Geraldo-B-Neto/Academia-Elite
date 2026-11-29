/*
 * Resolve imagens de src/assets/images por chave, sem precisar editar código.
 * Ex.: img('team/maicon') encontra team/maicon.jpg | .png | .webp | .avif | .svg.
 * Arquivo ausente => retorna null e o componente <Media> mostra um placeholder
 * com a mesma proporção (sem layout shift).
 */
const files = import.meta.glob('./images/**/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
  import: 'default',
});

const byKey = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path.replace(/^\.\/images\//, '').replace(/\.[^.]+$/, ''),
    url,
  ]),
);

export function img(key) {
  return byKey[key] ?? null;
}
