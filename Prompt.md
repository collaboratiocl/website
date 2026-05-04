

> **Actúa como un experto en Astro 4.x, TypeScript y Arquitectura Web3.**
>
> **Contexto del Proyecto:**
> Estoy transformando mi sitio `collaboratio.cl` (actualmente en Astro + Tailwind + Firebase Hosting) en una plataforma de contenido bilingüe (ES/EN) para publicar mi libro de forma secuencial. El sitio debe permitir:
> 1. Registro de usuarios y comentarios vinculados a capítulos.
> 2. Una sección de compra para el token CL3 (BEP-20 en BSC: 0x10b95De3C7537d615036dFA9c6409f6B029c9011).
> 3. Capacidad de donaciones en CLP (Chile), USD y Cripto.
>
> **Tu Tarea:**
> 1. **Arquitectura de Datos:** Diseña el esquema SQL para Supabase (PostgreSQL) que gestione: `profiles` (usuarios), `chapters` (metadatos del libro) y `comments` (soporte para hilos y relación bilingüe).
> 2. **Estructura de Astro:** Define la estructura de carpetas óptima usando `src/content/config.ts` con Zod para manejar los capítulos del libro en español e inglés como colecciones de contenido.
> 3. **Lógica de Web3:** Proporciona un ejemplo de un componente de Astro que use una "isla" de React con `viem` para conectar la wallet y mostrar el balance del token CL3 del usuario.
> 4. **SEO & i18n:** Explica cómo configurar la estrategia de rutas para que el cambio de idioma sea fluido y mantenga el estado de la lectura.
>
> **Restricciones Técnicas:**
> - Usa TypeScript estricto.
> - Estilos con Tailwind CSS.
> - Prioriza el rendimiento (islas de interactividad mínimas).
> - No uses librerías pesadas si hay alternativas nativas o ligeras.
>
> **Resultado esperado:** Una guía paso a paso con bloques de código limpios y explicaciones técnicas de alto nivel.

---

### Tips adicionales para Gemini CLI:

*   **Si usas la salida en la terminal:** Puedes añadir al final: *"Formatea la respuesta en Markdown claro y evita explicaciones introductorias innecesarias para lectura rápida en CLI."*
*   **Para el Token:** Como el contrato es real (BSC), Gemini puede incluso sugerirte cómo llamar a la función `balanceOf` o `transfer` del contrato si le pides el ABI básico.

