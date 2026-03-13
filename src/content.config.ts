import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const fuenteSchema = z.object({
  texto: z.string(),
  url: z.string().url(),
});

const candidatos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/candidatos' }),
  schema: z.object({
    nombre: z.string(),
    slug: z.string(),
    fechaNacimiento: z.string(),
    lugarNacimiento: z.string(),
    partido: z.string(),
    coalicion: z.string().optional(),
    formulaVicepresidencial: z.string().optional(),
    foto: z.string(),
    resumen: z.string(),
    educacion: z.array(z.object({
      titulo: z.string(),
      institucion: z.string(),
      fuente: fuenteSchema,
    })),
    cargos: z.array(z.object({
      cargo: z.string(),
      periodo: z.string(),
      entidad: z.string(),
      fuente: fuenteSchema,
    })),
    posiciones: z.record(z.string(), z.object({
      resumen: z.string(),
      detalles: z.array(z.object({
        punto: z.string(),
        fuente: fuenteSchema,
      })),
      fuente: fuenteSchema,
    })),
    redesSociales: z.object({
      twitter: z.string().url().optional(),
      instagram: z.string().url().optional(),
      facebook: z.string().url().optional(),
      sitioWeb: z.string().url().optional(),
    }).optional(),
    ultimaActualizacion: z.string(),
  }),
});

const propuestas = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/propuestas' }),
  schema: z.object({
    candidatoSlug: z.string(),
    propuestas: z.array(z.object({
      titulo: z.string(),
      tipo: z.string(),
      estado: z.enum(['aprobado', 'archivado', 'en tramite', 'retirado', 'pendiente']),
      categoria: z.string(),
      legislatura: z.string(),
      descripcion: z.string(),
      coautores: z.array(z.string()).optional(),
      fuente: fuenteSchema,
    })),
  }),
});

const lineaTiempo = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/linea-tiempo' }),
  schema: z.object({
    candidatoSlug: z.string(),
    eventos: z.array(z.object({
      fecha: z.string(),
      tipo: z.enum(['personal', 'politico', 'legislativo']),
      titulo: z.string(),
      descripcion: z.string(),
      fuente: fuenteSchema,
    })),
  }),
});

export const collections = { candidatos, propuestas, 'linea-tiempo': lineaTiempo };
