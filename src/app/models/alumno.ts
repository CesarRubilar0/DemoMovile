export type Nivel = 'Basico' | 'Intermedio' | 'Avanzado';

export interface Alumno {
  id?: number;
  nombre: string;
  nivel: Nivel;
  fotoPerfil: string; // base64 string captured via Camera
  latitud: number;
  longitud: number;
}
