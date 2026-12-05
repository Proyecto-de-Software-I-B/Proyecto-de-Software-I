/* ==========================================================================
   DIVINA SELVA JÁSHNAN · Lógica JavaScript
   --------------------------------------------------------------------------
   Temas del curso que se aplican en este archivo:
   - Variables con const y let, tipos de datos y operadores
   - Estructuras de control (if / else, switch)
   - Arrays y sus métodos: forEach, map, filter, reduce, find, includes, push
   - Objetos literales, arrays de objetos, propiedades y métodos
   - JSON.stringify y JSON.parse (guardado en localStorage)
   - Manipulación del DOM: createElement, append, remove, classList, style
   - Eventos: addEventListener, objeto event, preventDefault, stopPropagation,
     delegación (bubbling), eventos de ratón, teclado y formularios
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. DATOS: array de objetos literales con la información de cada producto
   -------------------------------------------------------------------------- */
const CONTACTO = {
  whatsapp: '573208828738',
  correo: 'divinaselvaputumayo@gmail.com'
};

const CATEGORIAS = {
  todos: 'Todos',
  piel: 'Cuidado de la piel',
  ambiente: 'Ambientación',
  lista: 'Mi lista'
};

const PRODUCTOS = [
  {
    id: 'vela',
    nombre: 'Vela Aromática Ritual',
    nombreCorto: 'Vela aromática',
    imagen: 'img/vela-aromatica.jpeg',
    categoria: 'ambiente',
    gramaje: '90 g',
    momento: 'Durante el ritual',
    resumen: 'Vela artesanal a base de ceras naturales y esencia de manzanilla, creada para armonizar el ambiente durante tu ritual.',
    beneficios: [
      { titulo: 'Armonización', texto: 'Crea una atmósfera tranquila e íntima.' },
      { titulo: 'Aceite de manzanilla', texto: 'Favorece la reducción del estrés.' },
      { titulo: 'Quemado limpio', texto: 'Ceras puras sin toxinas ni humo denso.' }
    ],
    usoEnPasos: false,
    uso: [
      { titulo: 'Cuándo', texto: 'Mientras realizas el ritual de cuidado o en momentos de descanso personal.' },
      { titulo: 'Dónde', texto: 'En un espacio cómodo y ventilado.' }
    ],
    ingredientes: ['Cera vegetal', 'Cera de abeja', 'Aceite de manzanilla'],
    advertencia: 'No dejar encendida cerca de niños, mascotas ni materiales inflamables.',
    ritual: {
      paso: 1,
      fase: 'Ambientación',
      titulo: 'Armoniza con la Vela Aromática',
      texto: 'Enciende la vela de ceras vegetales y manzanilla en un lugar tranquilo. Prepara el espacio, reduce el estrés y abre los sentidos.',
      momento: 'Durante el ritual'
    }
  },
  {
    id: 'jabon',
    nombre: 'Jabón Exfoliante de Açaí',
    nombreCorto: 'Jabón exfoliante',
    imagen: 'img/jabon-acai.jpeg',
    categoria: 'piel',
    gramaje: '60 g',
    momento: 'Mañana y noche',
    resumen: 'Limpieza botánica suave que retira células muertas e impurezas, brindando nutrición e iluminación natural al rostro.',
    beneficios: [
      { titulo: 'Exfoliación vegetal', texto: 'Elimina suavemente impurezas acumuladas.' },
      { titulo: 'Antioxidante', texto: 'Protege del estrés oxidativo diario.' },
      { titulo: 'Textura tersa', texto: 'Sensación de suavidad y vitalidad.' }
    ],
    usoEnPasos: true,
    uso: [
      { texto: 'Lavar previamente las manos y generar abundante espuma.' },
      { texto: 'Masajear el rostro suavemente por 1 minuto.' },
      { texto: 'Dejar actuar 2 minutos y enjuagar con agua abundante.' },
      { texto: 'Aplicar hidratante y protector solar.' }
    ],
    ingredientes: ['Pulpa de açaí', 'Aceite de açaí', 'Manteca de cacao'],
    advertencia: 'Guardar en jabonera con buen drenaje, sin humedad excesiva.',
    ritual: {
      paso: 2,
      fase: 'Limpieza y exfoliación',
      titulo: 'Renueva con el Jabón de Açaí',
      texto: 'Genera espuma en tus manos, masajea el rostro circularmente durante 1 minuto y deja actuar 2 minutos antes de enjuagar con abundante agua.',
      momento: 'Mañana y noche'
    }
  },
  {
    id: 'unguento',
    nombre: 'Ungüento Mágico de Açaí',
    nombreCorto: 'Ungüento mágico',
    imagen: 'img/unguento-acai.jpeg',
    categoria: 'piel',
    gramaje: '30 g',
    momento: 'Solo en la noche',
    resumen: 'Fórmula nutritiva y regeneradora con alta concentración antioxidante (antocianinas, vitamina E y omega 9) para revitalizar la piel durante la noche.',
    beneficios: [
      { titulo: 'Regenerador celular', texto: 'Repara tejidos y retrasa el envejecimiento.' },
      { titulo: 'Hidratación profunda', texto: 'Mantiene la elasticidad.' },
      { titulo: 'Calmante y antiinflamatorio', texto: 'Alivia irritaciones y enrojecimiento.' },
      { titulo: 'Cicatrizante natural', texto: 'Recupera grietas y piel apagada.' }
    ],
    usoEnPasos: false,
    uso: [
      { titulo: 'Frecuencia', texto: 'Exclusivamente por las noches sobre piel limpia.' },
      { titulo: 'Cantidad', texto: 'Únicamente la punta de la palita incluida.' },
      { titulo: 'Zonas', texto: 'Rostro, contorno de ojos, cuello y manos.' }
    ],
    ingredientes: ['Aceite de açaí', 'Aceite de mango', 'Manteca de cacao'],
    advertencia: 'Evitar exposición prolongada al sol tras su uso. Conservar en sitio fresco.',
    ritual: {
      paso: 3,
      fase: 'Nutrición nocturna',
      titulo: 'Repara con el Ungüento Mágico',
      texto: 'Toma solo una pequeña porción con la punta de la palita y distribúyela suavemente sobre el rostro, el contorno de ojos, el cuello y las manos.',
      momento: 'Solo en la noche'
    }
  }
];

/* --------------------------------------------------------------------------
   2. UTILIDADES
   -------------------------------------------------------------------------- */
const $ = (selector, contexto = document) => contexto.querySelector(selector);
const $$ = (selector, contexto = document) => Array.from(contexto.querySelectorAll(selector));

/**
 * Crea un elemento del DOM con clase, texto, atributos e hijos.
 * Ejemplo: crear('p', { clase: 'small', texto: 'Hola' })
 */
function crear(etiqueta, opciones = {}, hijos = []) {
  const elemento = document.createElement(etiqueta);
  if (opciones.clase) elemento.className = opciones.clase;
  if (opciones.texto !== undefined) elemento.textContent = opciones.texto;
  if (opciones.atributos) {
    Object.entries(opciones.atributos).forEach(([nombre, valor]) => elemento.setAttribute(nombre, valor));
  }
  hijos.forEach((hijo) => {
    if (hijo) elemento.append(hijo);
  });
  return elemento;
}

const icono = (clases) => crear('i', { clase: clases, atributos: { 'aria-hidden': 'true' } });

// Quita tildes y pasa a minúsculas: "Açaí" -> "acai" (para buscar sin importar tildes)
const normalizar = (texto) => texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const buscarProducto = (id) => PRODUCTOS.find((producto) => producto.id === id);

const hayBootstrap = () => typeof window.bootstrap !== 'undefined';

// Arma un enlace de WhatsApp o correo con el texto ya escrito
const enlaceWhatsapp = (texto) => `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`;
const enlaceCorreo = (asunto, cuerpo) =>
  `mailto:${CONTACTO.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

/* --------------------------------------------------------------------------
   3. AVISOS FLOTANTES (crear y eliminar elementos del DOM)
   -------------------------------------------------------------------------- */
function mostrarAviso(texto, claseIcono = 'fa-solid fa-circle-check') {
  const zona = $('#zonaAvisos');
  if (!zona) return;

  // Máximo 3 avisos a la vez: si hay más, elimina el más antiguo
  if (zona.children.length >= 3) zona.firstElementChild.remove();

  const aviso = crear('div', { clase: 'aviso' }, [icono(claseIcono), crear('span', { texto })]);
  zona.append(aviso);

  setTimeout(() => {
    aviso.classList.add('saliendo');
    setTimeout(() => aviso.remove(), 300);
  }, 2800);
}

/* --------------------------------------------------------------------------
   4. MI LISTA DE INTERÉS (JSON + localStorage)
   -------------------------------------------------------------------------- */
const CLAVE_LISTA = 'divinaSelva:miLista';

const almacen = {
  leer(clave, valorPorDefecto) {
    try {
      const texto = localStorage.getItem(clave);
      return texto ? JSON.parse(texto) : valorPorDefecto; // texto JSON -> datos JS
    } catch (error) {
      return valorPorDefecto;
    }
  },
  guardar(clave, valor) {
    try {
      localStorage.setItem(clave, JSON.stringify(valor)); // datos JS -> texto JSON
    } catch (error) {
      /* Si el navegador bloquea localStorage, la lista funciona solo en memoria */
    }
  },
  borrar(clave) {
    try {
      localStorage.removeItem(clave);
    } catch (error) { /* sin acción */ }
  }
};

// Solo se conservan los id que existen en el catálogo
let miLista = almacen.leer(CLAVE_LISTA, []);
if (!Array.isArray(miLista)) miLista = [];
miLista = miLista.filter((id) => buscarProducto(id));

const estaEnLista = (id) => miLista.includes(id);

function alternarEnLista(id) {
  const producto = buscarProducto(id);
  if (!producto) return;

  if (estaEnLista(id)) {
    miLista = miLista.filter((item) => item !== id);
    mostrarAviso(`${producto.nombreCorto} se quitó de tu lista`, 'fa-regular fa-heart');
  } else {
    miLista.push(id);
    mostrarAviso(`${producto.nombreCorto} se agregó a tu lista`, 'fa-solid fa-heart');
  }

  almacen.guardar(CLAVE_LISTA, miLista);
  actualizarVistasLista(true);
}

function actualizarVistasLista(animar = false) {
  const cantidad = miLista.length;

  // Contador del menú
  $$('[data-contador-lista]').forEach((contador) => {
    contador.textContent = cantidad;
    contador.classList.toggle('vacio', cantidad === 0);
    if (animar) {
      contador.classList.remove('salta');
      void contador.offsetWidth; // reinicia la animación
      contador.classList.add('salta');
    }
  });

  // Botones de corazón (tarjetas y ventana de detalle)
  $$('[data-favorito]').forEach((boton) => {
    const activo = estaEnLista(boton.dataset.favorito);
    const producto = buscarProducto(boton.dataset.favorito);
    boton.classList.toggle('activo', activo);
    boton.setAttribute('aria-pressed', String(activo));

    const etiquetaTexto = $('span', boton);
    const i = $('i', boton);
    const margen = etiquetaTexto ? ' me-2' : '';
    if (i) i.className = (activo ? 'fa-solid fa-heart' : 'fa-regular fa-heart') + margen;

    if (etiquetaTexto) {
      etiquetaTexto.textContent = activo ? 'En mi lista' : 'Agregar a mi lista';
    } else if (producto) {
      boton.setAttribute('aria-label', activo
        ? `Quitar ${producto.nombreCorto} de mi lista`
        : `Agregar ${producto.nombreCorto} a mi lista`);
    }
  });

  renderizarPanelLista();

  // En el catálogo: se actualizan los contadores de los filtros y,
  // si se está viendo "Mi lista", se vuelve a dibujar
  if (estadoCatalogo.activo) {
    if (estadoCatalogo.categoria === 'lista') renderizarCatalogo();
    else renderizarFiltros();
  }
}

function renderizarPanelLista() {
  const contenedor = $('#listaItems');
  const resumen = $('#resumenLista');
  if (!contenedor || !resumen) return;

  contenedor.replaceChildren();

  if (miLista.length === 0) {
    contenedor.append(
      crear('div', { clase: 'lista-vacia' }, [
        icono('fa-regular fa-heart d-block'),
        crear('p', { clase: 'fw-semibold mb-1', texto: 'Tu lista está vacía' }),
        crear('p', { clase: 'small mb-3', texto: 'Toca el corazón de un producto para guardarlo aquí.' }),
        crear('a', { clase: 'btn btn-morado btn-sm', texto: 'Ir al catálogo', atributos: { href: 'galeria.html' } })
      ])
    );
    resumen.classList.add('d-none');
    return;
  }

  // map: convierte cada id en su objeto producto
  const productos = miLista.map(buscarProducto);

  productos.forEach((producto) => {
    const item = crear('div', { clase: 'item-lista' }, [
      crear('img', { atributos: { src: producto.imagen, alt: '', loading: 'lazy' } }),
      crear('div', {}, [
        crear('h4', { texto: producto.nombre }),
        crear('small', { texto: `${producto.gramaje} · Paso ${producto.ritual.paso} del ritual` })
      ]),
      crear('button', {
        clase: 'btn-quitar',
        atributos: { type: 'button', 'data-quitar': producto.id, 'aria-label': `Quitar ${producto.nombreCorto}` }
      }, [icono('fa-solid fa-xmark')])
    ]);
    contenedor.append(item);
  });

  // ¿Tiene el ritual completo? (filter + map sobre los pasos que faltan)
  const pasosEnLista = productos.map((producto) => producto.ritual.paso);
  const faltantes = PRODUCTOS.filter((producto) => !pasosEnLista.includes(producto.ritual.paso));
  const estado = $('#estadoRitual');
  if (faltantes.length === 0) {
    estado.innerHTML = '<i class="fa-solid fa-star text-morado me-1" aria-hidden="true"></i><strong>¡Tienes el ritual completo!</strong> Los 3 pasos están en tu lista.';
  } else {
    const nombres = faltantes.map((producto) => `paso ${producto.ritual.paso} (${producto.nombreCorto.toLowerCase()})`).join(' y ');
    estado.textContent = `Para completar el ritual te falta el ${nombres}.`;
  }

  // Mensaje listo para enviar
  const lineas = productos.map((producto) => `• ${producto.nombre} (${producto.gramaje})`).join('\n');
  const mensaje = `Hola, Divina Selva Jáshnan. Quisiera recibir información sobre:\n${lineas}\n\n¡Gracias!`;
  $('#listaWhatsapp').href = enlaceWhatsapp(mensaje);
  $('#listaCorreo').href = enlaceCorreo('Consulta de productos · Divina Selva Jáshnan', mensaje);

  resumen.classList.remove('d-none');
}

function iniciarListaInteres() {
  const vaciar = $('#vaciarLista');
  if (vaciar) {
    vaciar.addEventListener('click', () => {
      miLista = [];
      almacen.guardar(CLAVE_LISTA, miLista);
      actualizarVistasLista(true);
      mostrarAviso('Tu lista quedó vacía', 'fa-solid fa-trash-can');
    });
  }
  actualizarVistasLista(false);
}

/* --------------------------------------------------------------------------
   5. TARJETAS DE PRODUCTO (createElement)
   -------------------------------------------------------------------------- */
function crearTarjetaProducto(producto, columnas = 'col-md-6 col-lg-4') {
  const imagen = crear('img', {
    atributos: { src: producto.imagen, alt: producto.nombre, loading: 'lazy' }
  });
  // Si la imagen no carga, se muestra el logo
  imagen.addEventListener('error', () => {
    imagen.src = 'img/logo.png';
    imagen.style.objectFit = 'contain';
    imagen.style.padding = '2rem';
  }, { once: true });

  const etiqueta = crear('span', {
    clase: producto.categoria === 'piel' ? 'etiqueta' : 'etiqueta verde',
    texto: `Paso ${producto.ritual.paso} · ${producto.ritual.fase}`
  });

  const botonFavorito = crear('button', {
    clase: 'btn-favorito',
    atributos: { type: 'button', 'data-favorito': producto.id, 'aria-pressed': 'false', 'aria-label': `Agregar ${producto.nombreCorto} a mi lista` }
  }, [icono('fa-regular fa-heart')]);

  const zonaImagen = crear('div', {
    clase: 'producto-imagen',
    atributos: { 'data-ver-producto': producto.id, role: 'presentation', style: 'cursor:pointer' }
  }, [imagen, etiqueta, botonFavorito]);

  const datos = crear('div', { clase: 'datos-producto' }, [
    crear('span', { clase: 'dato' }, [icono('fa-solid fa-weight-hanging'), document.createTextNode(producto.gramaje)]),
    crear('span', { clase: 'dato verde' }, [icono('fa-regular fa-clock'), document.createTextNode(producto.momento)])
  ]);

  const acciones = crear('div', { clase: 'producto-acciones' }, [
    crear('button', {
      clase: 'btn btn-morado btn-sm',
      texto: 'Ver detalle',
      atributos: { type: 'button', 'data-ver-producto': producto.id }
    }),
    crear('a', {
      clase: 'btn btn-contorno-morado btn-sm',
      texto: 'Consultar',
      atributos: { href: `contacto.html?producto=${producto.id}` }
    })
  ]);

  const cuerpo = crear('div', { clase: 'producto-cuerpo' }, [
    crear('h3', { texto: producto.nombre }),
    crear('p', { texto: producto.resumen }),
    datos,
    acciones
  ]);

  const tarjeta = crear('article', { clase: 'producto' }, [zonaImagen, cuerpo]);
  return crear('div', { clase: columnas }, [tarjeta]);
}

/* Productos destacados en la página de inicio */
function iniciarDestacados() {
  const contenedor = $('#destacados');
  if (!contenedor) return;

  // Se ordenan según el paso del ritual (copia con [...] para no alterar el original)
  const ordenados = [...PRODUCTOS].sort((a, b) => a.ritual.paso - b.ritual.paso);
  ordenados.forEach((producto) => {
    const columna = crearTarjetaProducto(producto);
    columna.classList.add('revelar');
    contenedor.append(columna);
  });
}

/* --------------------------------------------------------------------------
   6. CATÁLOGO: búsqueda y filtros (filter, eventos input/keydown/click)
   -------------------------------------------------------------------------- */
const estadoCatalogo = {
  activo: false,
  categoria: 'todos',
  texto: ''
};

function coincideConBusqueda(producto, texto) {
  if (texto === '') return true;
  const contenido = normalizar([producto.nombre, producto.resumen, ...producto.ingredientes].join(' '));
  return contenido.includes(normalizar(texto));
}

function coincideConCategoria(producto, categoria) {
  switch (categoria) {
    case 'todos':
      return true;
    case 'lista':
      return estaEnLista(producto.id);
    default:
      return producto.categoria === categoria;
  }
}

function contarPorCategoria(categoria) {
  // reduce: suma 1 por cada producto que pertenece a la categoría
  return PRODUCTOS.reduce((total, producto) => (coincideConCategoria(producto, categoria) ? total + 1 : total), 0);
}

function renderizarFiltros() {
  const contenedor = $('#filtros');
  if (!contenedor) return;
  contenedor.replaceChildren();

  Object.entries(CATEGORIAS).forEach(([clave, nombre]) => {
    const boton = crear('button', {
      clase: clave === estadoCatalogo.categoria ? 'filtro activo' : 'filtro',
      atributos: { type: 'button', 'data-filtro': clave, 'aria-pressed': String(clave === estadoCatalogo.categoria) }
    });
    if (clave === 'lista') boton.append(icono('fa-solid fa-heart me-1'));
    boton.append(document.createTextNode(`${nombre} (${contarPorCategoria(clave)})`));
    contenedor.append(boton);
  });
}

function renderizarCatalogo() {
  const contenedor = $('#catalogo');
  if (!contenedor) return;

  const { categoria, texto } = estadoCatalogo;
  const resultado = PRODUCTOS.filter((producto) =>
    coincideConCategoria(producto, categoria) && coincideConBusqueda(producto, texto)
  );

  contenedor.replaceChildren();
  resultado.forEach((producto) => {
    const columna = crearTarjetaProducto(producto);
    columna.style.animation = 'aparecer .45s ease';
    contenedor.append(columna);
  });

  // Mensajes de resultado
  const info = $('#resultadoBusqueda');
  const vacio = $('#sinResultados');
  const textoVacio = $('#sinResultadosTexto');

  if (resultado.length === 0) {
    info.textContent = '';
    vacio.classList.remove('d-none');
    textoVacio.textContent = categoria === 'lista' && texto === ''
      ? 'Todavía no tienes productos en tu lista. Toca el corazón de un producto para guardarlo.'
      : `No encontramos productos para “${texto || CATEGORIAS[categoria]}”.`;
  } else {
    vacio.classList.add('d-none');
    const palabra = resultado.length === 1 ? 'producto' : 'productos';
    info.textContent = texto
      ? `${resultado.length} ${palabra} para “${texto}”`
      : `Mostrando ${resultado.length} de ${PRODUCTOS.length} productos`;
  }

  renderizarFiltros();
  actualizarBotonesFavorito();
}

// Actualiza solo los corazones (sin volver a dibujar todo)
function actualizarBotonesFavorito() {
  $$('[data-favorito]').forEach((boton) => {
    const activo = estaEnLista(boton.dataset.favorito);
    boton.classList.toggle('activo', activo);
    boton.setAttribute('aria-pressed', String(activo));
    const i = $('i', boton);
    const margen = $('span', boton) ? ' me-2' : '';
    if (i) i.className = (activo ? 'fa-solid fa-heart' : 'fa-regular fa-heart') + margen;
  });
}

function iniciarCatalogo() {
  const contenedor = $('#catalogo');
  if (!contenedor) return;
  estadoCatalogo.activo = true;

  const buscador = $('#buscador');

  // Evento input: se dispara cada vez que el usuario escribe o borra
  buscador.addEventListener('input', (evento) => {
    estadoCatalogo.texto = evento.target.value.trim();
    renderizarCatalogo();
  });

  // Evento de teclado: Escape limpia la búsqueda
  buscador.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
      buscador.value = '';
      estadoCatalogo.texto = '';
      renderizarCatalogo();
    }
  });

  // Delegación: un solo escuchador para todos los botones de filtro
  $('#filtros').addEventListener('click', (evento) => {
    const boton = evento.target.closest('[data-filtro]');
    if (!boton) return;
    estadoCatalogo.categoria = boton.dataset.filtro;
    renderizarCatalogo();
  });

  $('#limpiarFiltros').addEventListener('click', () => {
    buscador.value = '';
    estadoCatalogo.texto = '';
    estadoCatalogo.categoria = 'todos';
    renderizarCatalogo();
    buscador.focus();
  });

  renderizarCatalogo();

  // galeria.html?ver=jabon abre directamente el detalle del producto
  const parametro = new URLSearchParams(window.location.search).get('ver');
  if (parametro && buscarProducto(parametro)) abrirDetalle(parametro);
}

/* --------------------------------------------------------------------------
   7. VENTANA DE DETALLE CON PESTAÑAS
   -------------------------------------------------------------------------- */
const PESTANAS = [
  { id: 'beneficios', nombre: 'Beneficios' },
  { id: 'uso', nombre: 'Modo de uso' },
  { id: 'composicion', nombre: 'Composición' }
];

function contenidoPestana(producto, pestana) {
  const panel = document.createDocumentFragment();

  switch (pestana) {
    case 'beneficios': {
      const lista = crear('ul');
      producto.beneficios.forEach(({ titulo, texto }) => {
        lista.append(crear('li', {}, [crear('strong', { texto: `${titulo}: ` }), document.createTextNode(texto)]));
      });
      panel.append(lista);
      break;
    }
    case 'uso': {
      const lista = crear(producto.usoEnPasos ? 'ol' : 'ul');
      producto.uso.forEach(({ titulo, texto }) => {
        const li = crear('li');
        if (titulo) li.append(crear('strong', { texto: `${titulo}: ` }));
        li.append(document.createTextNode(texto));
        lista.append(li);
      });
      panel.append(lista);
      break;
    }
    case 'composicion': {
      panel.append(
        crear('p', { clase: 'mb-2' }, [crear('strong', { texto: 'Ingredientes: ' }), document.createTextNode(producto.ingredientes.join(', ') + '.')]),
        crear('p', { clase: 'mb-0' }, [crear('strong', { texto: 'Precaución: ' }), document.createTextNode(producto.advertencia)])
      );
      break;
    }
    default:
      break;
  }
  return panel;
}

function abrirDetalle(id) {
  const producto = buscarProducto(id);
  const ventana = $('#modalProducto');
  const cuerpo = $('#modalCuerpo');
  if (!producto) return;

  // Sin la ventana (o sin Bootstrap) se lleva al catálogo
  if (!ventana || !cuerpo || !hayBootstrap()) {
    window.location.href = `galeria.html?ver=${id}`;
    return;
  }

  // Pestañas
  const barra = crear('div', { clase: 'pestanas', atributos: { role: 'tablist', 'aria-label': 'Información del producto' } });
  const panel = crear('div', { clase: 'panel-pestana', atributos: { role: 'tabpanel', id: 'panelDetalle', tabindex: '0' } });

  const activarPestana = (pestanaId, darFoco = false) => {
    $$('.pestana', barra).forEach((boton) => {
      const activa = boton.dataset.pestana === pestanaId;
      boton.classList.toggle('activa', activa);
      boton.setAttribute('aria-selected', String(activa));
      boton.tabIndex = activa ? 0 : -1;
      if (activa && darFoco) boton.focus();
    });
    panel.replaceChildren(contenidoPestana(producto, pestanaId));
  };

  PESTANAS.forEach(({ id: pestanaId, nombre }) => {
    barra.append(crear('button', {
      clase: 'pestana',
      texto: nombre,
      atributos: { type: 'button', role: 'tab', 'data-pestana': pestanaId, 'aria-controls': 'panelDetalle' }
    }));
  });

  barra.addEventListener('click', (evento) => {
    const boton = evento.target.closest('.pestana');
    if (boton) activarPestana(boton.dataset.pestana);
  });

  // Flechas del teclado para moverse entre pestañas
  barra.addEventListener('keydown', (evento) => {
    if (evento.key !== 'ArrowRight' && evento.key !== 'ArrowLeft') return;
    evento.preventDefault();
    const ids = PESTANAS.map((p) => p.id);
    const actual = ids.indexOf($('.pestana.activa', barra).dataset.pestana);
    const paso = evento.key === 'ArrowRight' ? 1 : -1;
    const siguiente = (actual + paso + ids.length) % ids.length; // operador módulo
    activarPestana(ids[siguiente], true);
  });

  const botonLista = crear('button', {
    clase: 'btn btn-contorno-morado',
    atributos: { type: 'button', 'data-favorito': producto.id, 'aria-pressed': 'false' }
  }, [icono('fa-regular fa-heart me-2'), crear('span', { texto: 'Agregar a mi lista' })]);

  const info = crear('div', { clase: 'detalle-info' }, [
    crear('span', { clase: 'eyebrow', texto: `Paso ${producto.ritual.paso} · ${producto.ritual.fase}` }),
    crear('h2', { clase: 'mt-2', texto: producto.nombre, atributos: { id: 'modalTitulo' } }),
    crear('p', { clase: 'text-suave', texto: producto.resumen }),
    crear('div', { clase: 'datos-producto' }, [
      crear('span', { clase: 'dato' }, [icono('fa-solid fa-weight-hanging'), document.createTextNode(producto.gramaje)]),
      crear('span', { clase: 'dato verde' }, [icono('fa-regular fa-clock'), document.createTextNode(producto.momento)])
    ]),
    barra,
    panel,
    crear('div', { clase: 'd-flex flex-wrap gap-2 mt-4' }, [
      botonLista,
      crear('a', {
        clase: 'btn btn-morado',
        texto: 'Consultar este producto',
        atributos: { href: `contacto.html?producto=${producto.id}` }
      })
    ])
  ]);

  const fila = crear('div', { clase: 'row g-0' }, [
    crear('div', { clase: 'col-md-5 detalle-imagen' }, [
      crear('img', { atributos: { src: producto.imagen, alt: producto.nombre } })
    ]),
    crear('div', { clase: 'col-md-7' }, [info])
  ]);

  cuerpo.replaceChildren(fila);
  activarPestana('beneficios');
  actualizarVistasLista(false);

  window.bootstrap.Modal.getOrCreateInstance(ventana).show();
}

/* --------------------------------------------------------------------------
   8. DELEGACIÓN DE EVENTOS GLOBAL (el clic "burbujea" hasta document)
   -------------------------------------------------------------------------- */
function iniciarDelegacion() {
  document.addEventListener('click', (evento) => {
    // 1) Corazón: se evalúa primero para que NO abra también el detalle
    const favorito = evento.target.closest('[data-favorito]');
    if (favorito) {
      evento.preventDefault();
      evento.stopPropagation();
      alternarEnLista(favorito.dataset.favorito);
      return;
    }

    // 2) Quitar desde el panel "Mi lista"
    const quitar = evento.target.closest('[data-quitar]');
    if (quitar) {
      alternarEnLista(quitar.dataset.quitar);
      return;
    }

    // 3) Ver detalle (botón o imagen de la tarjeta)
    const ver = evento.target.closest('[data-ver-producto]');
    if (ver) abrirDetalle(ver.dataset.verProducto);
  });
}

/* --------------------------------------------------------------------------
   9. NOSOTROS: ingredientes agrupados con reduce
   -------------------------------------------------------------------------- */
function iniciarIngredientes() {
  const contenedor = $('#ingredientes');
  if (!contenedor) return;

  // reduce transforma el array de productos en un objeto:
  // { 'Aceite de açaí': ['Ungüento mágico', 'Jabón exfoliante'], ... }
  const mapa = PRODUCTOS.reduce((acumulado, producto) => {
    producto.ingredientes.forEach((ingrediente) => {
      if (!acumulado[ingrediente]) acumulado[ingrediente] = [];
      acumulado[ingrediente].push(producto.nombreCorto);
    });
    return acumulado;
  }, {});

  Object.entries(mapa)
    .sort((a, b) => b[1].length - a[1].length) // primero los más usados
    .forEach(([ingrediente, productos], indice) => {
      const tarjeta = crear('div', { clase: 'tarjeta h-100 py-4' }, [
        crear('span', { clase: indice % 2 === 0 ? 'icono-grande mb-3' : 'icono-grande verde mb-3' }, [icono('fa-solid fa-leaf')]),
        crear('h3', { clase: 'h5', texto: ingrediente }),
        crear('p', { clase: 'small mb-0', texto: `Presente en: ${productos.join(' y ')}` })
      ]);
      const columna = crear('div', { clase: 'col-6 col-md-4 col-lg-3 revelar' }, [tarjeta]);
      contenedor.append(columna);
    });
}

/* --------------------------------------------------------------------------
   10. EL RITUAL: pasos interactivos
   -------------------------------------------------------------------------- */
function iniciarPasosRitual() {
  const botones = $$('.paso[data-paso]');
  const detalle = $('#detallePaso');
  if (botones.length === 0 || !detalle) return;

  const mostrarPaso = (numero) => {
    const producto = PRODUCTOS.find((p) => p.ritual.paso === numero);
    if (!producto) return;
    const { ritual } = producto; // desestructuración del objeto

    botones.forEach((boton) => {
      const activo = Number(boton.dataset.paso) === numero;
      boton.classList.toggle('activo', activo);
      boton.setAttribute('aria-selected', String(activo));
    });

    const consejos = crear(producto.usoEnPasos ? 'ol' : 'ul', { clase: 'small text-suave ps-3' });
    producto.uso.forEach(({ titulo, texto }) => {
      const li = crear('li', { clase: 'mb-1' });
      if (titulo) li.append(crear('strong', { clase: 'text-dark', texto: `${titulo}: ` }));
      li.append(document.createTextNode(texto));
      consejos.append(li);
    });

    const siguiente = numero === PRODUCTOS.length ? 1 : numero + 1;

    const texto = crear('div', { clase: 'col-md-7 texto' }, [
      crear('span', { clase: 'eyebrow', texto: `Paso ${ritual.paso} · ${ritual.fase}` }),
      crear('h3', { clase: 'mt-2', texto: ritual.titulo }),
      crear('p', { clase: 'text-suave', texto: ritual.texto }),
      consejos,
      crear('div', { clase: 'd-flex flex-wrap gap-2 mt-3' }, [
        crear('a', { clase: 'btn btn-morado btn-sm', texto: 'Ver producto', atributos: { href: `galeria.html?ver=${producto.id}` } }),
        crear('button', {
          clase: 'btn btn-contorno-morado btn-sm',
          texto: siguiente === 1 ? 'Volver al paso 1' : `Siguiente: paso ${siguiente}`,
          atributos: { type: 'button', 'data-ir-paso': siguiente }
        })
      ])
    ]);

    const fila = crear('div', { clase: 'row g-0' }, [
      crear('div', { clase: 'col-md-5 foto' }, [crear('img', { atributos: { src: producto.imagen, alt: producto.nombre } })]),
      texto
    ]);

    detalle.replaceChildren(fila);
    detalle.classList.remove('cambio');
    void detalle.offsetWidth;
    detalle.classList.add('cambio');
  };

  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      mostrarPaso(Number(boton.dataset.paso));
      // En celulares el detalle queda debajo de las tarjetas: se lleva a la vista
      if (window.innerWidth < 768) detalle.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  detalle.addEventListener('click', (evento) => {
    const boton = evento.target.closest('[data-ir-paso]');
    if (!boton) return;
    const numero = Number(boton.dataset.irPaso);
    mostrarPaso(numero);
    botones[numero - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  mostrarPaso(1);
}

/* --------------------------------------------------------------------------
   11. EL RITUAL: temporizador del paso 2 (setInterval)
   -------------------------------------------------------------------------- */
function iniciarTemporizador() {
  const reloj = $('#reloj');
  if (!reloj) return;

  const FASES = [
    { nombre: 'Masaje circular', segundos: 60 },
    { nombre: 'Dejar actuar', segundos: 120 }
  ];
  const TOTAL = FASES.reduce((suma, fase) => suma + fase.segundos, 0); // 180 s

  const tiempo = $('#relojTiempo');
  const nombreFase = $('#relojFase');
  const etiquetasFase = $$('[data-fase]');
  const botonIniciar = $('#btnIniciar');
  const botonReiniciar = $('#btnReiniciar');

  let transcurrido = 0;   // segundos
  let intervalo = null;   // id de setInterval
  let terminado = false;

  const formato = (segundos) => {
    const m = String(Math.floor(segundos / 60)).padStart(2, '0');
    const s = String(segundos % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  // Devuelve la fase actual y los segundos que le quedan
  const faseActual = () => {
    let acumulado = 0;
    for (let i = 0; i < FASES.length; i++) {
      acumulado += FASES[i].segundos;
      if (transcurrido < acumulado) return { indice: i, restante: acumulado - transcurrido };
    }
    return { indice: FASES.length, restante: 0 };
  };

  const pintar = () => {
    const { indice, restante } = faseActual();
    reloj.style.setProperty('--progreso', ((transcurrido / TOTAL) * 100).toFixed(2));

    if (terminado) {
      tiempo.textContent = '¡Listo!';
      nombreFase.textContent = 'Enjuaga con agua';
    } else {
      tiempo.textContent = formato(restante);
      nombreFase.textContent = intervalo || transcurrido > 0 ? FASES[indice].nombre : 'Listo para iniciar';
    }

    etiquetasFase.forEach((etiqueta) => {
      const numero = Number(etiqueta.dataset.fase);
      etiqueta.classList.toggle('hecha', numero < indice);
      etiqueta.classList.toggle('activa', numero === indice && (intervalo !== null || transcurrido > 0));
    });
  };

  const cambiarBoton = (corriendo) => {
    $('i', botonIniciar).className = corriendo ? 'fa-solid fa-pause me-2' : 'fa-solid fa-play me-2';
    $('span', botonIniciar).textContent = corriendo ? 'Pausar' : transcurrido > 0 && !terminado ? 'Continuar' : 'Iniciar';
  };

  const detener = () => {
    clearInterval(intervalo);
    intervalo = null;
    cambiarBoton(false);
  };

  const tic = () => {
    const faseAntes = faseActual().indice;
    transcurrido += 1;
    const faseDespues = faseActual().indice;

    if (transcurrido >= TOTAL) {
      terminado = true;
      detener();
      mostrarAviso('¡Tiempo cumplido! Enjuaga con abundante agua.', 'fa-solid fa-droplet');
    } else if (faseDespues !== faseAntes) {
      mostrarAviso(`Ahora: ${FASES[faseDespues].nombre.toLowerCase()} (${FASES[faseDespues].segundos / 60} min)`, 'fa-regular fa-bell');
    }
    pintar();
  };

  botonIniciar.addEventListener('click', () => {
    if (intervalo) {
      detener();
      pintar();
      return;
    }
    if (terminado) {
      transcurrido = 0;
      terminado = false;
    }
    intervalo = setInterval(tic, 1000);
    cambiarBoton(true);
    pintar();
  });

  botonReiniciar.addEventListener('click', () => {
    detener();
    transcurrido = 0;
    terminado = false;
    cambiarBoton(false);
    pintar();
  });

  pintar();
}

/* --------------------------------------------------------------------------
   12. FORMULARIO DE CONTACTO: validación, contador y borrador (JSON)
   -------------------------------------------------------------------------- */
const CLAVE_BORRADOR = 'divinaSelva:borradorContacto';

function iniciarFormulario() {
  const formulario = $('#formContacto');
  if (!formulario) return;

  const campos = {
    nombre: $('#nombre'),
    correo: $('#correo'),
    producto: $('#producto'),
    mensaje: $('#mensaje')
  };

  // Opciones del select a partir del array de productos (map)
  PRODUCTOS
    .map((producto) => crear('option', { texto: `${producto.nombre} (${producto.gramaje})`, atributos: { value: producto.id } }))
    .forEach((opcion) => campos.producto.append(opcion));
  campos.producto.append(crear('option', { texto: 'El ritual completo (3 productos)', atributos: { value: 'ritual' } }));

  // Reglas de validación: cada una devuelve '' si es válido o el mensaje de error
  const reglas = {
    nombre: (valor) => {
      if (valor.trim() === '') return 'Escribe tu nombre.';
      if (valor.trim().length < 3) return 'El nombre debe tener al menos 3 letras.';
      if (/\d/.test(valor)) return 'El nombre no debe contener números.';
      return '';
    },
    correo: (valor) => {
      if (valor.trim() === '') return 'Escribe tu correo electrónico.';
      const patron = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      return patron.test(valor.trim()) ? '' : 'Escribe un correo válido, por ejemplo: nombre@gmail.com';
    },
    mensaje: (valor) => {
      if (valor.trim() === '') return 'Cuéntanos tu consulta.';
      if (valor.trim().length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
      return '';
    }
  };

  const tocados = new Set(); // campos que el usuario ya visitó

  const validarCampo = (nombre) => {
    const campo = campos[nombre];
    const error = reglas[nombre](campo.value);
    const caja = $(`#error${nombre.charAt(0).toUpperCase()}${nombre.slice(1)}`);
    campo.classList.toggle('is-invalid', error !== '');
    campo.classList.toggle('is-valid', error === '');
    campo.setAttribute('aria-invalid', String(error !== ''));
    if (caja) caja.textContent = error;
    return error === '';
  };

  // Contador de caracteres del mensaje
  const contador = $('#contadorMensaje');
  const maximo = Number(campos.mensaje.getAttribute('maxlength'));
  const actualizarContador = () => {
    const usados = campos.mensaje.value.length;
    contador.textContent = `${usados} / ${maximo}`;
    contador.classList.toggle('limite', usados >= maximo * 0.9);
  };

  // Borrador: se guarda como JSON mientras la persona escribe
  const guardarBorrador = () => {
    const datos = {
      nombre: campos.nombre.value,
      correo: campos.correo.value,
      producto: campos.producto.value,
      mensaje: campos.mensaje.value
    };
    almacen.guardar(CLAVE_BORRADOR, datos);
  };

  const borrador = almacen.leer(CLAVE_BORRADOR, null);
  if (borrador && typeof borrador === 'object') {
    Object.keys(campos).forEach((clave) => {
      if (typeof borrador[clave] === 'string' && borrador[clave] !== '') campos[clave].value = borrador[clave];
    });
  }

  // contacto.html?producto=jabon selecciona el producto automáticamente
  const productoUrl = new URLSearchParams(window.location.search).get('producto');
  if (productoUrl && $(`option[value="${CSS.escape(productoUrl)}"]`, campos.producto)) {
    campos.producto.value = productoUrl;
  }

  actualizarContador();

  // Eventos de formulario: blur (pierde el foco) e input (cada tecla)
  Object.keys(reglas).forEach((nombre) => {
    campos[nombre].addEventListener('blur', () => {
      tocados.add(nombre);
      validarCampo(nombre);
    });
    campos[nombre].addEventListener('input', () => {
      if (tocados.has(nombre)) validarCampo(nombre);
    });
  });

  formulario.addEventListener('input', () => {
    actualizarContador();
    guardarBorrador();
  });
  campos.producto.addEventListener('change', guardarBorrador);

  // Envío: preventDefault evita que la página se recargue
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nombres = Object.keys(reglas);
    nombres.forEach((nombre) => tocados.add(nombre));
    const validos = nombres.map(validarCampo);           // [true, false, true]
    const todoBien = validos.every((valido) => valido);

    if (!todoBien) {
      const primero = nombres[validos.indexOf(false)];
      campos[primero].focus();
      mostrarAviso('Revisa los campos marcados en rojo', 'fa-solid fa-triangle-exclamation');
      return;
    }

    // Objeto con la consulta
    const opcion = campos.producto.options[campos.producto.selectedIndex];
    const consulta = {
      nombre: campos.nombre.value.trim(),
      correo: campos.correo.value.trim(),
      producto: opcion.textContent,
      mensaje: campos.mensaje.value.trim()
    };

    const texto = `Hola, Divina Selva Jáshnan. Soy ${consulta.nombre} (${consulta.correo}).\n`
      + `Producto de interés: ${consulta.producto}.\n\n${consulta.mensaje}`;

    $('#nombreEnviado').textContent = consulta.nombre.split(' ')[0];
    $('#enviarWhatsapp').href = enlaceWhatsapp(texto);
    $('#enviarCorreo').href = enlaceCorreo(`Consulta: ${consulta.producto}`, texto);

    const panel = $('#mensajeEnviado');
    panel.classList.remove('d-none');
    panel.focus();

    formulario.reset();
    almacen.borrar(CLAVE_BORRADOR);
    tocados.clear();
    Object.values(campos).forEach((campo) => campo.classList.remove('is-valid', 'is-invalid'));
    actualizarContador();
  });

  // Botón "Limpiar formulario"
  formulario.addEventListener('reset', () => {
    almacen.borrar(CLAVE_BORRADOR);
    tocados.clear();
    // Se espera un instante: el navegador vacía los campos después del evento reset
    setTimeout(() => {
      Object.values(campos).forEach((campo) => {
        campo.classList.remove('is-valid', 'is-invalid');
        campo.removeAttribute('aria-invalid');
      });
      actualizarContador();
    }, 0);
  });
}

/* --------------------------------------------------------------------------
   13. NAVEGACIÓN, BOTÓN SUBIR Y ANIMACIONES
   -------------------------------------------------------------------------- */
function iniciarNavegacion() {
  const barra = $('#barraNav');
  const menu = $('#menuPrincipal');
  if (!barra) return;

  // Marca el enlace de la página actual (por si se agregan páginas nuevas)
  const paginaActual = window.location.pathname.split('/').pop() || 'index.html';
  $$('.nav-selva .nav-link').forEach((enlace) => {
    const activo = enlace.getAttribute('href') === paginaActual;
    enlace.classList.toggle('active', activo);
    if (activo) enlace.setAttribute('aria-current', 'page');
    else enlace.removeAttribute('aria-current');
  });

  // Sombra al hacer scroll + botón subir
  const botonSubir = $('#btnSubir');
  const alDesplazar = () => {
    const y = window.scrollY;
    barra.classList.toggle('con-sombra', y > 20);
    if (botonSubir) botonSubir.classList.toggle('visible', y > 500);
  };
  window.addEventListener('scroll', alDesplazar, { passive: true });
  alDesplazar();

  if (botonSubir) {
    botonSubir.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  if (!menu || !hayBootstrap()) return;
  const colapso = window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });

  // Cierra el menú del celular al elegir un enlace
  $$('.nav-link', menu).forEach((enlace) => {
    enlace.addEventListener('click', () => {
      if (menu.classList.contains('show')) colapso.hide();
    });
  });

  // Cierra el menú al tocar fuera de él
  document.addEventListener('click', (evento) => {
    if (menu.classList.contains('show') && !barra.contains(evento.target)) colapso.hide();
  });

  // Cierra el menú con la tecla Escape
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menu.classList.contains('show')) colapso.hide();
  });

  // Si la pantalla pasa a escritorio, el menú desplegado se cierra
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 992 && menu.classList.contains('show')) colapso.hide();
  });
}

function iniciarAnimaciones() {
  const elementos = $$('.revelar');
  if (elementos.length === 0) return;

  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (sinMovimiento || !('IntersectionObserver' in window)) {
    elementos.forEach((elemento) => elemento.classList.add('visible'));
    return;
  }

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elementos.forEach((elemento, indice) => {
    elemento.style.transitionDelay = `${(indice % 3) * 90}ms`; // efecto escalonado
    observador.observe(elemento);
  });
}

function actualizarAnio() {
  const anio = $('#anio');
  if (anio) anio.textContent = new Date().getFullYear();
}

/* --------------------------------------------------------------------------
   14. INICIO: se ejecuta cuando el HTML terminó de cargar
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  iniciarNavegacion();
  iniciarDestacados();
  iniciarIngredientes();
  iniciarDelegacion();
  iniciarListaInteres();
  iniciarCatalogo();
  iniciarPasosRitual();
  iniciarTemporizador();
  iniciarFormulario();
  actualizarAnio();
  iniciarAnimaciones(); // al final, para incluir los elementos creados con JS
});
