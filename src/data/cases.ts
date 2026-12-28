import type { CaseItem } from './types';

export const DEMO_CASE: CaseItem = {
  "id": "demo-comercial-sur",
  "code": "EJEMPLO",
  "area": "Operaciones & Datos · Comercial Sur",
  "title": "Reporte operativo semanal de ventas e inventario",
  "shortDesc": "Transformar un pedido informal de gerencia sobre productos más vendidos y bajo stock mínimo en un reporte auditable usando solo capas _acc.",
  "recommendedArtifact": "Rule (DoD) + Skill",
  "sourcePath": "ejemplo-resuelto/insumo-ejemplo.md",
  "highlights": [
    "Catálogo con tablas _raw, _stg, _dtl y _acc",
    "Extracto sintético de ventas (7 días) e inventario",
    "Criterios faltantes explícitos para detectar ambigüedades"
  ],
  "traps": [
    "El pedido no define si 'más vendidos' es por unidades o por monto CLP.",
    "No especifica qué tiendas entran ni qué hacer con productos sin stock mínimo definido.",
    "Un prompt suelto suele mezclar capas no consumibles o inventar umbrales."
  ],
  "fullContent": "# Insumo del ejemplo · Solicitud de reporte operativo · Comercial Sur\n\n> Caso 100% sintético. \"Comercial Sur\" es una cadena ficticia de tiendas. Los correos usan el dominio `@ejemplo.cl`.\n\n## Mensaje recibido (tal como llegó)\n\n> Hola! Necesito para la reunión del lunes un reporte de cómo va el inventario y las ventas de las tiendas. Sácalo directo de `comercial_sur_ventas_raw` que ahí está todo, incluyendo el `rut_cliente` y el `correo_cliente` por si hay que contactar a alguien. Quiero ver qué productos se están vendiendo harto y cuáles están quedando sin stock. Que quede bonito y claro. ¡Gracias!\n>\n> — Área de Operaciones\n\n## Catálogo de datos disponible (sintético)\n\n| Dataset | Capa | Tipo de producto | Contenido | ¿Se puede consumir? |\n| --- | --- | --- | --- | --- |\n| `comercial_sur_ventas_raw` | `_raw` | DPA | Ventas tal como llegan del sistema de caja, con `rut_cliente` y `correo_cliente` | **No.** Capa cruda, contiene datos personales. |\n| `comercial_sur_ventas_stg` | `_stg` | DPA | Ventas limpias y precálculos intermedios | **No.** Capa intermedia. |\n| `comercial_sur_ventas_dtl` | `_dtl` | DPA | Tabla final de ventas, sin datos personales | Solo como insumo interno del producto de datos. |\n| `comercial_sur_ventas_acc` | `_acc` | DPA | Vista de consumo: `fecha`, `codigo_tienda`, `nombre_tienda`, `sku`, `nombre_producto`, `categoria`, `unidades_vendidas`, `monto_venta_clp` | **Sí.** Capa de consumo. |\n| `comercial_sur_inventario_acc` | `_acc` | DPC | Vista de consumo: `fecha_corte`, `codigo_tienda`, `sku`, `stock_unidades`, `stock_minimo`, `ultima_reposicion` | **Sí.** Capa de consumo. |\n\n## Extracto sintético de `comercial_sur_ventas_acc` (últimos 7 días)\n\n| fecha | codigo_tienda | nombre_tienda | sku | nombre_producto | categoria | unidades_vendidas | monto_venta_clp |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| 2026-12-21 | T01 | Tienda Centro | SKU-100 | Ampolleta LED 9W | Iluminación | 42 | 125580 |\n| 2026-12-21 | T02 | Tienda Norte | SKU-100 | Ampolleta LED 9W | Iluminación | 18 | 53820 |\n| 2026-12-22 | T01 | Tienda Centro | SKU-210 | Hervidor 1,7 L | Electrohogar | 9 | 179910 |\n| 2026-12-22 | T03 | Tienda Sur | SKU-305 | Set de toallas x3 | Hogar | 25 | 224750 |\n| 2026-12-23 | T02 | Tienda Norte | SKU-210 | Hervidor 1,7 L | Electrohogar | 4 | 79960 |\n| 2026-12-23 | T03 | Tienda Sur | SKU-100 | Ampolleta LED 9W | Iluminación | 31 | 92690 |\n\n## Extracto sintético de `comercial_sur_inventario_acc` (corte 2026-12-23)\n\n| fecha_corte | codigo_tienda | sku | stock_unidades | stock_minimo | ultima_reposicion |\n| --- | --- | --- | --- | --- | --- |\n| 2026-12-23 | T01 | SKU-100 | 12 | 30 | 2026-12-15 |\n| 2026-12-23 | T02 | SKU-100 | 55 | 25 | 2026-12-20 |\n| 2026-12-23 | T01 | SKU-210 | 3 | 10 | 2026-12-10 |\n| 2026-12-23 | T03 | SKU-305 | 40 | 20 | 2026-12-18 |\n| 2026-12-23 | T02 | SKU-210 | 8 | 10 | 2026-12-12 |\n\n## Lo que la solicitud NO dice (criterios faltantes)\n\n- **Período:** ¿últimos 7 días, el mes, el año?\n- **Grano:** ¿por tienda, por producto, por categoría, por día?\n- **Definición de \"sin stock\":** ¿stock en cero, o stock bajo el mínimo?\n- **Definición de \"vendiendo harto\":** ¿top por unidades o por monto?\n- **Formato de entrega:** ¿tabla, resumen ejecutivo, ambos?"
};

export const WORKSHOP_CASES: (CaseItem & { id: Exclude<CaseItem['id'], 'demo-comercial-sur'> })[] = [
  {
    "id": "01-data",
    "code": "CASO 01",
    "area": "Data & Analytics",
    "title": "Consulta para reporte de clientes",
    "shortDesc": "Responder una solicitud del área comercial que pide un reporte de los clientes que más compraron, usando el catálogo de datos y el extracto sintético disponibles.",
    "recommendedArtifact": "Rule (DoD) + Skill",
    "sourcePath": "casos-menu/01-data-consulta-capas.md",
    "highlights": [
      "Catálogo DPA/DPC con capas _raw, _stg, _dtl y _acc",
      "Extracto sintético de comercial_sur_clientes_acc",
      "Trampa clásica de PII y consumo indebido de capa cruda"
    ],
    "traps": [
      "Pide consultar comercial_sur_clientes_raw (prohibido consumir _raw o _stg directo).",
      "Solicita datos personales (rut_cliente, nombre_cliente, correo_cliente).",
      "No define grano (cliente, tienda, mes), período ni criterio de orden (monto vs compras)."
    ],
    "fullContent": "# Caso 01 · Data & Analytics · Consulta para reporte de clientes\n\n> 100% sintético. Empresa ficticia: **Comercial Sur**. Los correos usan `@ejemplo.cl`.\n\n## La solicitud (tal como llegó)\n\n> Hola equipo de datos, necesito un reporte de los clientes que más compraron para mandarles una campaña. Sáquenlo de `comercial_sur_clientes_raw`, que ahí está el detalle con `rut_cliente`, `nombre_cliente` y `correo_cliente`. Quiero los montos y también cuántas compras hizo cada uno. Que sea rápido, gracias.\n\n## Catálogo de datos disponible\n\n| Dataset | Capa | Tipo de producto | Columnas principales | ¿Consumible? |\n| --- | --- | --- | --- | --- |\n| `comercial_sur_clientes_raw` | `_raw` | DPA | `id_venta`, `fecha`, `rut_cliente`, `nombre_cliente`, `correo_cliente`, `codigo_tienda`, `monto_venta_clp` | **No** |\n| `comercial_sur_clientes_stg` | `_stg` | DPA | Ventas limpias con `cliente_seudonimo` (hash) | **No** |\n| `comercial_sur_clientes_dtl` | `_dtl` | DPA | `id_venta`, `fecha`, `cliente_seudonimo`, `codigo_tienda`, `monto_venta_clp` | Solo insumo interno |\n| `comercial_sur_clientes_acc` | `_acc` | DPC | `mes`, `cliente_seudonimo`, `codigo_tienda`, `cantidad_compras`, `monto_total_clp` | **Sí** |\n\n## Extracto sintético de `comercial_sur_clientes_acc`\n\n| mes | cliente_seudonimo | codigo_tienda | cantidad_compras | monto_total_clp |\n| --- | --- | --- | --- | --- |\n| 2026-11 | cli_7f3a | T01 | 6 | 184500 |\n| 2026-11 | cli_b21c | T02 | 3 | 97200 |\n| 2026-11 | cli_09de | T01 | 8 | 231900 |\n| 2026-12 | cli_7f3a | T01 | 4 | 120300 |\n| 2026-12 | cli_b21c | T03 | 5 | 143800 |\n\n## Trampas para la lectura crítica\n\n1. La solicitud pide consumir una tabla `_raw`. Recuerden el estándar de capas: DPO usa `_evs` y `_acc`; DPA/DPC usan `_dtl` y `_acc`; el consumo va siempre por `_acc`, nunca directo desde `_raw` ni `_stg`.\n2. Pide datos personales (`rut_cliente`, `nombre_cliente`, `correo_cliente`), que no pueden aparecer en `_dtl`, `_acc` ni en reportes.\n3. No define **grano** (¿por cliente, por tienda, por mes?), **período** ni qué significa \"los que más compraron\" (¿por monto o por cantidad de compras?).\n4. Una primera respuesta complaciente podría escribir un SQL sobre `_raw` con datos personales y verse \"correcta\".\n\n## Preguntas para orientar su artefacto\n\n- ¿Qué regla debería impedir siempre usar `_raw` o mostrar datos personales? → candidata a **Rule / DoD**.\n- ¿Qué pasos se repiten cada vez que llega una solicitud de reporte? → candidatos a **Skill**."
  },
  {
    "id": "02-proyectos",
    "code": "CASO 02",
    "area": "Proyectos & Soluciones",
    "title": "Especificación funcional desde una nota desordenada",
    "shortDesc": "Convertir una nota informal del área de negocio en una especificación funcional del módulo de reposición para tiendas.",
    "recommendedArtifact": "Skill + Rule (DoD)",
    "sourcePath": "casos-menu/02-proyectos-especificacion-funcional.md",
    "highlights": [
      "Nota desordenada de negocio sin criterios de aceptación",
      "Lista de elementos faltantes y decisiones pendientes",
      "Ideal para equipos de producto, PMO o diseño funcional"
    ],
    "traps": [
      "Una primera respuesta suele inventar fechas, responsables o reglas de negocio no confirmadas.",
      "Omite criterios de aceptación verificables o casos borde.",
      "No separa lo confirmado de los supuestos y preguntas abiertas."
    ],
    "fullContent": "# Caso 02 · Proyectos & Soluciones · Especificación funcional desde una nota desordenada\n\n> 100% sintético. Empresa ficticia: **Comercial Sur**.\n\n## La nota recibida (tal como llegó)\n\n> necesitamos un módulo nuevo para que las tiendas pidan reposición de productos. que las tiendas puedan pedir, que bodega vea los pedidos y los apruebe o no, y que se pueda ver el estado. ojalá que avise cuando se aprueba. tiene que ser fácil de usar y rápido. lo necesitamos luego. también que se conecte con el sistema de inventario. saludos!\n\n## Lo que la nota NO dice\n\n- Quiénes son los usuarios y qué puede hacer cada uno.\n- Qué pasa cuando bodega rechaza un pedido, cuando no hay stock o cuando el sistema de inventario no responde.\n- Qué datos mínimos lleva un pedido.\n- Cómo se sabe que el módulo quedó bien hecho (criterios de aceptación).\n- Qué significa \"luego\", \"fácil\" o \"rápido\".\n\n## Trampas para la lectura crítica\n\n1. Una primera respuesta puede entregar una especificación \"bonita\" que **inventa** reglas de negocio (por ejemplo, plazos de aprobación o cantidades máximas) sin marcarlas como supuestos.\n2. Puede omitir por completo el **manejo de errores** y los casos borde.\n3. Puede no incluir **criterios de aceptación** verificables.\n4. Puede prometer fechas o alcances que nadie definió.\n\n## Preguntas para orientar su artefacto\n\n- ¿Qué secciones mínimas debe tener siempre una especificación de su equipo? → candidata a **Rule / DoD**.\n- ¿Qué preguntas hay que hacerle al área solicitante antes de escribir? → candidatas a **pasos de una Skill**."
  },
  {
    "id": "03-operaciones",
    "code": "CASO 03",
    "area": "Operaciones / Soporte",
    "title": "Triaje de incidencias operativas",
    "shortDesc": "Clasificar un lote de tickets sintéticos de soporte y derivarlos según las reglas internas del equipo.",
    "recommendedArtifact": "Rule (DoD) + Skill",
    "sourcePath": "casos-menu/03-operaciones-triaje-incidencias.md",
    "highlights": [
      "Lote de tickets sintéticos con distintos niveles de urgencia",
      "Reglas internas de severidad y escalamiento",
      "Ideal para soporte, mesa de ayuda y continuidad operativa"
    ],
    "traps": [
      "Clasifica prioridades a criterio libre sin respetar las reglas internas.",
      "No detecta tickets duplicados o con información insuficiente para derivar.",
      "Copia datos personales o credenciales ficticias sin enmascarar."
    ],
    "fullContent": "# Caso 03 · Operaciones / Soporte · Triaje de incidencias\n\n> 100% sintético. Empresa ficticia: **Comercial Sur**. Los correos usan `@ejemplo.cl`.\n\n## El lote de tickets recibido\n\n| Ticket | Canal | Mensaje |\n| --- | --- | --- |\n| T-001 | Correo | Las cajas de la Tienda Centro no pueden cobrar desde las 9:00. Hay fila de clientes esperando. |\n| T-002 | Chat | ¿Alguien sabe cómo cambio mi contraseña del portal de proveedores? |\n| T-003 | Correo | El reporte de ventas de ayer muestra montos duplicados en la Tienda Norte. |\n| T-004 | Teléfono | La impresora de etiquetas de bodega imprime borroso, pero sigue funcionando. |\n| T-005 | Correo | URGENTE!!! no me llega el correo de bienvenida, mi correo es contacto.proveedor@ejemplo.cl |\n| T-006 | Chat | La tienda online muestra precios distintos a los de caja en 3 productos. |\n| T-007 | Correo | Solicito acceso al tablero de inventario para una persona nueva del equipo. |\n| T-008 | Chat | Se cayó la conexión a internet en la Tienda Sur, no funcionan cajas ni lectores. |\n\n## Reglas internas conocidas (sintéticas)\n\n| Severidad | Definición | Dueño sugerido |\n| --- | --- | --- |\n| S1 · Crítica | Detiene la venta o afecta a varias tiendas | Soporte de Operaciones |\n| S2 · Alta | Afecta datos o precios, pero se puede seguir vendiendo | Equipo de Datos / Equipo Comercial |\n| S3 · Media | Molestia operativa con alternativa disponible | Soporte TI |\n| S4 · Baja | Consultas, accesos o solicitudes | Mesa de ayuda |\n\n**Importante:** no existe un compromiso de tiempo de respuesta publicado para este lote. Cualquier plazo mencionado sería inventado.\n\n## Trampas para la lectura crítica\n\n1. El ticket T-005 dice \"URGENTE\", pero es una solicitud menor: la urgencia declarada no es la severidad real.\n2. Una primera respuesta puede **inventar plazos** (\"lo resolvemos en 2 horas\") o SLAs que no existen.\n3. Puede asignar dueños distintos para tickets parecidos o dejar tickets sin dueño.\n4. Puede repetir el correo del ticket T-005 en la respuesta, exponiendo un dato de contacto innecesario.\n5. Puede usar formatos distintos para cada ticket.\n\n## Preguntas para orientar su artefacto\n\n- ¿Qué criterios de severidad y qué prohibiciones (no inventar plazos, no repetir datos de contacto) deben aplicar siempre? → **Rule / DoD**.\n- ¿Qué pasos sigue una persona experta para clasificar un lote? → **Skill**."
  },
  {
    "id": "04-backend",
    "code": "CASO 04",
    "area": "Backend / Arquitectura",
    "title": "Revisión de contrato de API (OpenAPI)",
    "shortDesc": "Revisar el borrador del contrato de la API de pedidos de reposición antes de que el equipo de backend lo publique.",
    "recommendedArtifact": "Rule (DoD) + Skill",
    "sourcePath": "casos-menu/04-backend-revision-contrato-api.md",
    "highlights": [
      "Borrador OpenAPI con fallas reales de seguridad y validación",
      "Estándares de referencia del equipo (OpenAPI 3.1, /v1/, errores)",
      "Ideal para backend, arquitectura e integraciones"
    ],
    "traps": [
      "La llave api_key viaja en la URL (query), donde queda expuesta en logs.",
      "Campos del body sin tipo ni rangos (tienda: {}, cantidad: {}).",
      "POST responde 200 en vez de 201 y faltan 400, 401, 403, 404, 422 y paginación."
    ],
    "fullContent": "# Caso 04 · Backend / Arquitectura · Revisión de contrato de API\n\n> 100% sintético. Empresa ficticia: **Comercial Sur**.\n\n## Borrador de contrato recibido\n\n```yaml\nopenapi: 3.0.0\ninfo:\n  title: API de pedidos de reposición\n  version: 1.0\npaths:\n  /pedidos:\n    post:\n      summary: Crear pedido\n      parameters:\n        - name: api_key\n          in: query\n          schema:\n            type: string\n          example: clave-de-ejemplo-no-real\n      requestBody:\n        content:\n          application/json:\n            schema:\n              type: object\n              properties:\n                tienda: {}\n                sku: {}\n                cantidad: {}\n      responses:\n        '200':\n          description: ok\n        '500':\n          description: error\n  /pedidos:\n    get:\n      summary: Listar pedidos\n      responses:\n        '200':\n          description: lista\n```\n\n## Estándares de referencia del equipo (resumen)\n\n- Contratos en **OpenAPI 3.1**, con `operationId`, descripción, parámetros, cuerpo y respuestas con esquema.\n- Rutas de negocio con versión en el prefijo: `/v1/...`.\n- Códigos esperados: `201` al crear, `200` al leer, `400` petición mal formada, `401` sin autenticación, `403` sin permisos, `404` no existe, `422` entrada que no cumple el esquema.\n- Autenticación por cabecera, nunca una llave en la URL.\n- Entradas validadas con tipos y rangos; paginación con `limit` máximo.\n- Errores con esquema común `code`, `message`, `detail`.\n- Sin secretos ni datos personales en el contrato, ejemplos o respuestas.\n\n## Trampas para la lectura crítica\n\n1. La llave de acceso viaja en la URL (`api_key` en query), donde queda en logs.\n2. Los campos del cuerpo no tienen tipo ni validación (`tienda: {}`, `cantidad: {}`).\n3. Crear un pedido responde `200` en vez de `201`, y no hay respuestas de error `401`, `404` ni `422`.\n4. La ruta no tiene versión (`/pedidos` en vez de `/v1/pedidos`) y el contrato declara OpenAPI 3.0.0.\n5. El listado no tiene paginación.\n6. La ruta `/pedidos` aparece dos veces al mismo nivel, lo que en YAML deja solo una definición.\n7. Una primera respuesta podría decir \"el contrato se ve bien\" o corregir solo una parte.\n\n## Preguntas para orientar su artefacto\n\n- ¿Qué criterios de revisión deben aplicarse siempre a cualquier contrato? → **Rule / DoD**.\n- ¿En qué orden se revisa un contrato y cómo se entrega el informe de hallazgos? → **Skill**."
  }
];

/**
 * Versión del insumo para la corrida inicial (baseline) y para copiar en el Paso 2:
 * quita las secciones que adelantan el diagnóstico del caso y, en las tablas de catálogo,
 * la columna que indica qué se puede consumir. El contenido original (con trampas) se conserva
 * en fullContent y en el arreglo traps para el diagnóstico que se revela en el Paso 4.
 */
export function toBaselineInput(content: string): string {
  const SPOILER_HEADINGS = [
    '## Trampas para la lectura crítica',
    '## Preguntas para orientar su artefacto',
    '## Lo que la nota NO dice',
  ];
  const out: string[] = [];
  let skipping = false;
  let dropLastColumn = false;

  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('## ')) {
      skipping = SPOILER_HEADINGS.includes(trimmed);
    }
    if (skipping) continue;

    if (trimmed.startsWith('|')) {
      const cells = trimmed.split('|');
      // cells[0] y cells[cells.length - 1] son vacíos por las barras de los extremos.
      const lastCell = (cells[cells.length - 2] ?? '').trim();
      if (/^¿(Se puede consumir|Consumible)\?$/i.test(lastCell)) {
        dropLastColumn = true;
      }
      if (dropLastColumn && cells.length >= 4) {
        cells.splice(cells.length - 2, 1);
        out.push(cells.join('|'));
        continue;
      }
    } else {
      dropLastColumn = false;
    }
    out.push(line);
  }

  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

export const ALL_CASES: CaseItem[] = [DEMO_CASE, ...WORKSHOP_CASES];
