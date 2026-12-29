# MJ · Tu Contadora Online

Sitio web profesional de **María José Álvarez**, Contadora Auditora y Licenciada en Contabilidad y Tributación en Chile.

## Características

- **Índices financieros de Chile actualizados en tiempo real** mediante la API pública de [mindicador.cl](https://mindicador.cl) (UF, UTM, Dólar observado, Euro, IPC, TPM, Imacec, IVP, Libra de cobre, Desempleo y Bitcoin), con panel desplegable y **conversor rápido** a pesos chilenos.
- **Popup promocional cada 12 horas** para inicio de actividades y activación en PedidosYa, Uber Eats y Rappi (con logos oficiales incluidos en el proyecto).
- **Paleta inspirada en la identidad visual de la marca** (verde bosque, rosa empolvado y marfil cálido).
- **Secciones editoriales**: Inicio, Sobre mí, Misión y Visión, Nuestros servicios (con filtro por categoría) y Contacto.
- **Botón flotante de WhatsApp** y generador de consulta directa al `+56 9 4453 2999`.

## Publicar en GitHub Pages

El proyecto ya incluye el archivo automático `.github/workflows/deploy.yml` y rutas relativas para funcionar tanto en `tuusuario.github.io/tu-repo/` como en un dominio propio.

1. Sube este proyecto a tu repositorio en GitHub (rama `main`).
2. En tu repositorio ve a **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Espera ~1 minuto y en **Settings → Pages** aparecerá tu enlace público (y ahí mismo puedes agregar tu dominio propio si tienes uno).

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
```
