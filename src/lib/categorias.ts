export interface Categoria {
  clave: string;
  label: string;
  descripcion: string;
}

export const CATEGORIAS: Categoria[] = [
  { clave: 'economia', label: 'Economía', descripcion: 'Política económica, empleo y desarrollo' },
  { clave: 'seguridad', label: 'Seguridad', descripcion: 'Seguridad nacional y orden público' },
  { clave: 'salud', label: 'Salud', descripcion: 'Sistema de salud y bienestar' },
  { clave: 'educacion', label: 'Educación', descripcion: 'Educación pública y formación' },
  { clave: 'medioAmbiente', label: 'Medio Ambiente', descripcion: 'Política ambiental y recursos naturales' },
  { clave: 'paz', label: 'Paz y Reconciliación', descripcion: 'Proceso de paz y justicia transicional' },
  { clave: 'gobernanza', label: 'Gobernanza', descripcion: 'Reforma del Estado y transparencia' },
  { clave: 'tierras', label: 'Reforma Agraria', descripcion: 'Distribución de tierras y desarrollo rural' },
];

export const CATEGORIAS_MAP = Object.fromEntries(
  CATEGORIAS.map((c) => [c.clave, c])
);
