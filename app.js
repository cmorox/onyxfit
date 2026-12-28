/* ONYX FIT — comportamiento del sitio */
(function () {
  "use strict";

  var WHATSAPP = "527641144007"; // 764 114 4007 con lada de México
  // Versión del sitio (el ?v= de app.js en index.html): también se agrega a las fotos para que
  // los celulares no muestren una foto vieja guardada cuando se reemplaza por otra con el mismo nombre.
  var VERSION = ((document.currentScript && document.currentScript.src.split("?v=")[1]) || "1");
  document.documentElement.classList.add("js");

  /* Fotos de clientes y entregas (con su permiso). Van en img/clientes/ y aquí se pone el nombre del archivo y un
     texto corto, p. ej. { foto: "entrega-pachuca.webp", texto: "Entrega en Pachuca" }. Con 3 o más, la franja aparece. */
  var CLIENTES = [];

  function enlaceWA(mensaje) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje);
  }

  function precioMXN(n) {
    return "$" + n.toLocaleString("es-MX");
  }

  function escapar(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Ruta de una foto: sin extensión se toma como .webp (las de siempre); el panel puede guardar .jpg */
  function rutaFoto(f) {
    return "img/productos/" + f + (/\.(webp|jpe?g|png)$/i.test(f) ? "" : ".webp") + "?v=" + VERSION;
  }

  /* Las fotos aparecen con suavidad al terminar de cargar (el fondo gris ocupa su lugar mientras tanto) */
  ["load", "error"].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (e.target && e.target.tagName === "IMG") e.target.classList.add("cargada"); }, true);
  });
  // Safari solo muestra el efecto de «presionado» (:active) si la página escucha los toques
  document.addEventListener("touchstart", function () {}, { passive: true });

  /* ---------- Tienda ---------- */
  var rejilla = document.getElementById("rejilla");
  var rejillaG5 = document.getElementById("rejilla-g5");
  var cajaRestock = document.getElementById("rejilla-restock");   // sección Restock: varias rejillas, una por grupo
  var rejillas = [rejilla, rejillaG5, cajaRestock].filter(Boolean);

  function enRejillas(tipo, fn, opciones) {
    rejillas.forEach(function (r) { r.addEventListener(tipo, fn, opciones); });
  }
  // Prendas que se muestran: «oculto: true» las quita de la página sin borrarlas del catálogo
  // La sección «Restock» tiene sus propias prendas (restock.js, con «restock» y «genero»): no se mezclan con la tienda
  var CATALOGO = (window.ONYX_PRODUCTOS || []).concat(window.ONYX_RESTOCK || []).filter(function (p) { return !p.oculto && p.colores && p.colores.length; });
  /* Cada color se muestra como una tarjeta aparte (así se ve más surtido y cada foto luce sola).
     Para volver a una tarjeta por prenda con bolitas de color, cambia CADA_COLOR_APARTE a false.
     Las prendas con «agrupado: true» (DFYNE) van siempre en UNA tarjeta por modelo con bolitas de color. */
  var CADA_COLOR_APARTE = true;
  var productos = CATALOGO.reduce(function (lista, p) {
    if (!CADA_COLOR_APARTE || p.agrupado) return lista.concat([Object.assign({}, p, { _base: p, _ci: 0 })]);
    return lista.concat(p.colores.map(function (c, ci) {
      return Object.assign({}, p, { colores: [c], _base: p, _ci: ci });
    }));
  }, []);

  var ENTREGA_SOBRE_PEDIDO = "2 a 3 semanas";
  var TALLAS = ["S", "M", "L", "XL"]; // las que se ofrecen si la prenda no dice otras

  /* Tallas en existencia de un color. Solo cuenta en prendas «sobrePedido»: las tallas que no
     estén aquí se piden a la tienda oficial. Puede ir en el color o en la prenda. */
  function existencia(p, color) {
    if (!p.sobrePedido) return null;
    var c = p.colores.filter(function (x) { return x.nombre === color; })[0];
    return (c && c.enExistencia) || p.enExistencia || [];
  }

  /* Tallas ya compradas que vienen en camino (y no están apartadas para un encargo). Las llena el panel */
  function enCamino(p, color) {
    if (!p.sobrePedido) return [];
    var c = p.colores.filter(function (x) { return x.nombre === color; })[0], ex = existencia(p, color);
    return ((c && c.enCamino) || []).filter(function (t) { return ex.indexOf(t) < 0; });
  }

  /* Qué tan rápido se entrega una prenda, viendo todos los colores de su tarjeta.
     lista: hay al menos una talla contada en existencia. camino: hay al menos una talla por llegar. pedido: "si" todo sobre pedido, "mixto" en parte, "no" nada.
     Las prendas sin inventario contado (sin «sobrePedido») no llevan etiqueta: su talla se confirma por WhatsApp. */
  function entrega(p) {
    if (!p.sobrePedido) return { lista: false, camino: false, pedido: "no" };
    var lista = false, camino = false, faltan = false;
    p.colores.forEach(function (c) {
      var ex = existencia(p, c.nombre);
      if (ex.length) lista = true;
      if (enCamino(p, c.nombre).length) camino = true;
      if ((c.tallas || p.tallas || TALLAS).some(function (t) { return ex.indexOf(t) < 0; })) faltan = true;
    });
    return { lista: lista, camino: camino, pedido: !lista && !camino ? "si" : faltan ? "mixto" : "no" };
  }

  /* Día en que YoungLA pone a la venta su restock. Antes de esa fecha la ficha lo avisa; después el aviso se quita solo */
  var SALE = { hombre: { d: new Date(2026, 11, 29), t: "29 dic" }, mujer: { d: new Date(2026, 11, 30), t: "30 dic" } };
  function saleEl(p) {
    var s = p.restock === "restock" ? SALE[p.genero] : null;
    return s && new Date() < s.d ? s.t : "";
  }

  /* Tallas listas para entregar, o en camino, del color que se ve en la tarjeta */
  function tallasHTML(p, c) {
    if (p.restock) return '<a class="producto__tallas" href="#prenda/' + p.id + "/" + p._base.colores.indexOf(c) + '"><small class="producto__tallas-t">Tallas disponibles</small>' +
      c.tallas.map(function (t) { return "<b>" + escapar(t) + "</b>"; }).join(" ") + "</a>";
    var ent = entrega(p);
    if (p.agotado || p.g5 || (!ent.lista && !ent.camino)) return "";
    var ex = existencia(p, c.nombre), cam = enCamino(p, c.nombre);
    var otras = (c.tallas || p.tallas || TALLAS).some(function (t) { return ex.indexOf(t) < 0 && cam.indexOf(t) < 0; });
    // Va como renglón y no sobre la foto, donde tapaba el sello y la cara
    // Es un enlace a la ficha: ahí se elige la talla, lista o sobre pedido
    return '<a class="producto__tallas" href="#prenda/' + p.id + "/" + p._base.colores.indexOf(c) + '">' +
      (ex.length ? '<span class="producto__lista">Entrega inmediata</span>' : cam.length ? '<span class="producto__lista producto__lista--camino">En camino</span>' : "") +
      (ex.length || cam.length ? '<span class="solo-lector">Tallas: </span>' + (ex.length ? ex : cam).map(function (t) { return "<b>" + escapar(t) + "</b>"; }).join(" ") : "") +
      (ex.length && cam.length ? "<small>" + cam.map(escapar).join(", ") + " en camino</small>"
        : otras ? "<small>" + (ex.length || cam.length ? "+ otras<span> sobre pedido</span>" : "Este color, sobre pedido") + "</small>" : "") + "</a>";
  }

  /* Enlace para compartir una prenda: onyxfitmx.com/p/<id>/<color>/ trae foto y precio en la vista previa
     de WhatsApp y abre la ficha. Esas páginas las crea GitHub solo (.github/generar_fichas.py).
     El nombre del color se escribe igual que allá: sin acentos, con guiones, y -2 si se repite. */
  function slug(t) {
    return String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "color";
  }
  function enlacePrenda(base, ci) {
    var vistos = {}, s = "";
    base.colores.forEach(function (c, i) {
      var k = slug(c.nombre);
      vistos[k] = (vistos[k] || 0) + 1;
      if (i === ci) s = vistos[k] === 1 ? k : k + "-" + vistos[k];
    });
    return "https://onyxfitmx.com/p/" + base.id + "/" + s + "/";
  }
  // El mensaje lleva el enlace al final: en el chat sale la prenda con su foto
  function conEnlace(texto, p, color) {
    var base = p._base || p, ci = -1;
    base.colores.forEach(function (c, i) { if (ci < 0 && c.nombre === color) ci = i; });
    return ci < 0 ? texto : texto + "\n" + enlacePrenda(base, ci);
  }

  function mensaje(p, color) {
    return conEnlace(mensajeTexto(p, color), p, color);
  }
  function mensajeTexto(p, color) {
    var titulo = p.marca + " " + p.nombre;
    var ex = existencia(p, color);
    if (ex && ex.length && !p.agotado) return "Hola ONYX FIT, me interesa la " + titulo + " en color " + color + " que vi en su página. ¿Qué tallas tienen?";
    if (enCamino(p, color).length && !p.agotado) return "Hola ONYX FIT, me interesa la " + titulo + " en color " + color + " (en camino) que vi en su página. ¿Qué tallas vienen y cuándo llegan?";
    if (p.sobrePedido) return "Hola ONYX FIT, quiero pedir la " + titulo + " en color " + color + " (sobre pedido) que vi en su página. ¿Qué tallas puedo pedir?";
    if (p.g5 && !p.agotado) return "Hola ONYX FIT, me interesa la " + titulo + " en color " + color + " de la sección G5 que vi en su página. ¿Qué tallas quedan?";
    return p.agotado
      ? "Hola ONYX FIT, vi en su página la " + titulo + " (" + color + ") agotada. ¿Va a volver?"
      : "Hola ONYX FIT, me interesa la " + titulo + " en color " + color + " que vi en su página. ¿Qué tallas tienen?";
  }

  /* Solo la primera foto se baja de inmediato. Las demás esperan en data-src: la segunda se pide cuando te detienes en la
     prenda y el resto al tocarla (antes, abrir la página en el celular bajaba 3 MB de fotos que nadie había visto) */
  function cargaFotos(foto, cuantas) {
    [].slice.call(foto.querySelectorAll("img[data-src]"), 0, cuantas || 99).forEach(function (img) {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    });
  }
  function fotosHTML(p, color) {
    return color.fotos
      .map(function (f, i) {
        return (
          "<img " + (i ? "data-src" : 'loading="lazy" src') + '="' + rutaFoto(f) + '" alt="' + (i === 0 ? escapar(p.marca + " " + p.nombre + ", " + color.nombre) : "") +
          '" width="720" height="812">'
        );
      })
      .join("");
  }

  /* Puntitos: en el celular se desliza entre todas las fotos; en escritorio, con 3 o más fotos,
     se recorren moviendo el mouse de izquierda a derecha sobre la foto (con 2, la 2ª sale al pasar el mouse) */
  function puntosHTML(color) {
    var n = color.fotos.length;
    if (n < 2) return "";
    var html = "";
    for (var i = 0; i < n; i++) html += '<i' + (i === 0 ? ' class="on"' : "") + "></i>";
    return '<span class="producto__puntos' + (n > 2 ? " producto__puntos--varias" : "") + '" aria-hidden="true">' + html + "</span>";
  }

  /* Precio con el de antes tachado (para la sección G5) */
  function precioHTML(p, sinPrecio) {
    if (p.precio == null) return sinPrecio;
    var antes = p.precioAntes && p.precioAntes > p.precio ? "<s>" + precioMXN(p.precioAntes) + "</s>" : "";
    return antes + precioMXN(p.precio) + "<small>MXN</small>";
  }

  /* Buscador: sin acentos ni mayúsculas; cada palabra que escribes tiene que aparecer */
  function normal(t) { return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  // Cómo se escriben a veces las marcas al buscar
  var OTRAS_MARCAS = { Gymshark: "gimshark jimshark gym shark", YoungLA: "yongla yunla young la", DFYNE: "dfine defyne", Breathedivinity: "breath divinity" };
  var PALABRAS_CAT = {
    compresion: "compresion compression",
    hoodies: "hoodie hoodies sudadera zip-up zip up chamarra",
    baggy: "baggy sweats pants pantalon jogger",
    conjuntos: "conjunto conjuntos set tracksuit pants sudadera",
    shorts: "short shorts",
    playeras: "playera playeras tee camiseta",
    tanks: "tank tanks top",
    accesorios: "accesorio accesorios gorro cinturon",
    mujer: "mujer dama set conjunto leggings leggins bodysuit body top short"
  };
  function textoBusqueda(p) {
    return normal([p.marca, OTRAS_MARCAS[p.marca] || "", p.nombre, p.colores.map(function (c) { return c.nombre; }).join(" "), PALABRAS_CAT[p.categoria] || p.categoria,
      p.g5 ? "g5" : "", p.sobrePedido ? "sobre pedido" : ""].join(" "));
  }

  // Prendas de mujer: tops/blusas (parte de arriba), leggings/shorts/flares (abajo) o enterizos (bodysuits)
  function tipoMujer(p) {
    if (p.categoria !== "mujer") return "";
    return p.parte === "arriba" ? "m-arriba" : p.parte === "abajo" ? "m-abajo" : "m-enterizo";
  }

  function tarjeta(p, idx) {
      var titulo = p.marca + " " + p.nombre;
      var c0 = p.colores[0];
      var ficha = "#prenda/" + p.id + "/" + p._ci;
      var msj = mensaje(p, c0.nombre);
      var ent = entrega(p);
      var chip = p.agotado ? '<span class="producto__chip producto__chip--agotado">Agotado</span>'
        : p.restock ? ""   // el título del grupo ya dice cuándo sale
        : p.g5 ? ""   // el sello «G5» ya viene en la foto (24 dic 2026)
        : ent.pedido === "si" ? '<span class="producto__chip producto__chip--pedido"><svg><use href="#i-reloj"/></svg>Sobre pedido</span>' : "";
      var precio = precioHTML(p, "Consultar");
      var muestras = p.colores.length > 1
        ? '<div class="muestras" role="radiogroup" aria-label="Color">' +
            p.colores.map(function (c, i) {
              return '<button class="muestra' + (i === 0 ? " activa" : "") + (i >= 5 ? " muestra--extra" : "") + '" role="radio" aria-checked="' + (i === 0) +
                '" data-color="' + i + '" title="' + escapar(c.nombre) + '" aria-label="' + escapar(c.nombre) +
                '" style="--tono:' + escapar(c.tono) + '"></button>';
            }).join("") +
            // En celular se ven 5 colores; los demás están en la ficha
            (p.colores.length > 5 ? '<a class="muestras__mas" href="' + ficha + '" aria-label="Ver los ' + p.colores.length + ' colores">+' + (p.colores.length - 5) + "</a>" : "") +
          "</div>"
        : "";
      var colorTxt = p.colores.length > 1
        ? p.colores.length + " colores · <span data-nombre-color>" + escapar(c0.nombre) + "</span>"
        : "<span data-nombre-color>" + escapar(c0.nombre) + "</span>";
      return (
        '<article class="producto aparece" data-categoria="' + p.categoria + '" data-tipo="' + tipoMujer(p) + '" data-marca="' + escapar(p.marca) + '" data-pedido="' + ent.pedido + '" data-lista="' + (ent.lista ? "si" : "no") + '" data-camino="' + (ent.camino ? "si" : "no") + '" data-i="' + idx + '" data-buscar="' + escapar(textoBusqueda(p)) + '">' +
          '<div class="producto__media">' + chip +
            '<a class="producto__foto' + (c0.fotos.length > 2 ? " varias" : "") + '" href="' + ficha + '" aria-label="Ver ' + escapar(titulo + ", " + c0.nombre) + '">' + fotosHTML(p, c0) + "</a>" +
            puntosHTML(c0) +
          "</div>" +
          '<div class="producto__info">' +
            '<span class="producto__marca">' + escapar(p.marca) + "</span>" +
            '<h3 class="producto__nombre"><a href="' + ficha + '">' + escapar(p.nombre) + "</a></h3>" +
            '<span class="producto__color">' + colorTxt + "</span>" +
            muestras +
            tallasHTML(p, c0) +
            '<div class="producto__pie">' +
              '<span class="producto__precio">' + precio + "</span>" +
              '<a class="producto__pedir" href="' + enlaceWA(msj) + '" target="_blank" rel="noopener" aria-label="Pedir ' + escapar(titulo) + ' por WhatsApp"><svg><use href="#i-wa"/></svg><span>Pedir</span></a>' +
            "</div>" +
          "</div>" +
        "</article>"
      );
  }

  /* Orden de la tienda: primero lo de entrega inmediata, luego lo que viene en camino, luego lo que se confirma por WhatsApp, luego lo que es sobre
     pedido y al final lo agotado. En cada parte se alternan marcas y tipos de prenda, y los colores de una misma prenda
     quedan separados. La ropa de mujer se reparte a lo largo de la lista. Dentro de cada grupo se respeta el catálogo. */
  function reparte(grupos) {    // junta varias listas en una, cada una repartida parejo de principio a fin
    var todo = [];
    grupos.forEach(function (g, k) { g.forEach(function (x, i) { todo.push({ x: x, lugar: (i + 0.5) / g.length, k: k }); }); });
    return todo.sort(function (a, b) { return a.lugar - b.lugar || a.k - b.k; }).map(function (t) { return t.x; });
  }
  function ordenTienda() {
    var partes = [{}, {}, {}, {}, {}], mujer = [], vistos = {};
    productos.forEach(function (p, idx) {
      if (p.g5 || p.restock) return;
      var e = entrega(p), parte = p.agotado ? 4 : e.lista ? 0 : e.camino ? 1 : e.pedido === "si" ? 3 : 2;
      if (p.categoria === "mujer" && !p.agotado) return mujer.push(idx);
      var v = parte + " " + p.id, clave = p.marca + " " + p.categoria;
      vistos[v] = (vistos[v] || 0) + 1;
      (partes[parte][clave] = partes[parte][clave] || []).push({ idx: idx, vuelta: vistos[v] });
    });
    var lista = partes.map(function (grupos) {
      return reparte(Object.keys(grupos).map(function (k) {
        return grupos[k].sort(function (a, b) { return a.vuelta - b.vuelta || a.idx - b.idx; }).map(function (x) { return x.idx; });
      }));
    });
    var agotadas = lista.pop();
    lista = [].concat.apply([], lista);
    // Dos colores de la misma prenda no quedan juntos (ni uno arriba del otro en el celular), si hay con cuál cambiar
    var id = function (i) { return i >= 0 && i < lista.length ? productos[lista[i]].id : null; };
    for (var i = 1; i < lista.length; i++) {
      if (id(i) !== id(i - 1) && id(i) !== id(i - 2)) continue;
      for (var j = i + 1; j < Math.min(lista.length, i + 12); j++) {
        if (id(j) !== id(i - 1) && id(j) !== id(i - 2) && entrega(productos[lista[j]]).lista === entrega(productos[lista[i]]).lista) {
          lista.splice(i, 0, lista.splice(j, 1)[0]);
          break;
        }
      }
    }
    return reparte([lista, mujer]).concat(agotadas);
  }
  rejilla.innerHTML = ordenTienda().map(function (idx) { return tarjeta(productos[idx], idx); }).join("");
  if (rejillaG5) {
    var htmlG5 = productos.map(function (p, idx) { return p.g5 ? tarjeta(p, idx) : ""; }).join("");
    rejillaG5.innerHTML = htmlG5;
    // El botón G5 y sus enlaces del menú solo aparecen si hay prendas en G5
    document.querySelectorAll("[data-g5]").forEach(function (a) { a.hidden = !htmlG5; });
  }

  /* Restock: Hombre y Mujer por separado, y dentro de cada uno sus grupos con título */
  var GRUPOS_R = { restock: "Restock", batman: "Batman", pants: "Pants", hoodies: "Hoodies" };
  var R = { gen: "hombre", grupo: "todo", q: "" };
  if (cajaRestock) {
    var htmlR = ["hombre", "mujer"].map(function (g) {
      return Object.keys(GRUPOS_R).map(function (k) {
        var t = productos.map(function (p, idx) { return p.restock === k && p.genero === g ? tarjeta(p, idx) : ""; }).join("");
        return t && '<section class="grupo-r" data-gen="' + g + '" data-grupo="' + k + '"><h3 class="grupo-r__t">' + GRUPOS_R[k] +
          (k === "restock" ? " <small>YoungLA lo saca el " + SALE[g].t + "</small>" : "") + '</h3><div class="rejilla">' + t + "</div></section>";
      }).join("");
    }).join("");
    cajaRestock.innerHTML = htmlR;
    document.querySelectorAll("[data-restock]").forEach(function (a) { a.hidden = !htmlR; });
  }

  /* «Recién llegado» (celular): una tarjeta por prenda, en el orden del catálogo (las nuevas van primero),
     pero alternando marcas para que no salgan 10 seguidas de la misma; la ropa de mujer entra al final de cada vuelta.
     Las que son solo sobre pedido o vienen en camino no salen aquí: todavía no han llegado. */
  var filaRecien = document.getElementById("recien-fila");
  if (filaRecien) {
    var filas = [], recien = [];
    CATALOGO.forEach(function (p) {
      var ent = entrega(p);
      if (p.g5 || p.restock || p.agotado || ent.pedido === "si" || (ent.camino && !ent.lista)) return;
      var clave = (p.categoria === "mujer" ? "mujer " : "") + p.marca;
      var fila = filas.filter(function (f) { return f.clave === clave; })[0];
      if (!fila) filas.push(fila = { clave: clave, mujer: p.categoria === "mujer", prendas: [] });
      fila.prendas.push(p);
    });
    filas = filas.filter(function (f) { return !f.mujer; }).concat(filas.filter(function (f) { return f.mujer; }));
    for (var vuelta = 0; recien.length < 10 && filas.some(function (f) { return f.prendas.length > vuelta; }); vuelta++) {
      filas.forEach(function (f) { if (f.prendas[vuelta] && recien.length < 10) recien.push(f.prendas[vuelta]); });
    }
    filaRecien.innerHTML = recien.map(function (p) {
      // El primer color que sí está en existencia (o el primero, si no se ha contado)
      var ci = 0;
      p.colores.some(function (x, i) { var hay = (existencia(p, x.nombre) || []).length > 0; if (hay) ci = i; return hay; });
      var c = p.colores[ci];
      return '<a class="recien__item" href="#prenda/' + p.id + "/" + ci + '">' +
        '<span class="recien__f"><img src="' + rutaFoto(c.fotos[0]) + '" alt="' + escapar(p.marca + " " + p.nombre) + '" loading="lazy" width="720" height="812"></span>' +
        '<span class="recien__n">' + escapar(p.nombre) + "</span>" +
        '<span class="recien__p">' + (p.precio == null ? "Consultar" : (p.precioAntes > p.precio ? "<s>" + precioMXN(p.precioAntes) + "</s>" : "") + precioMXN(p.precio)) + "</span></a>";
    }).join("");
    filaRecien.parentNode.hidden = !recien.length;
    // Al cerrar la ficha, vuelve aquí (no a la portada)
    filaRecien.addEventListener("click", function (e) { if (e.target.closest("a")) desdeClic = true; });
  }

  /* Todo | Hombre | Mujer | G5: G5 se ve en el mismo lugar que la tienda, sin bajar todo el catálogo */
  var generos = document.querySelectorAll(".genero");
  var kicker = document.getElementById("k-tienda");
  var tituloTienda = document.getElementById("t-tienda");
  var panelTienda = document.getElementById("panel-tienda");
  var panelG5 = document.getElementById("g5");
  var panelRestock = document.getElementById("restock");
  var vista = "tienda";
  // El título dice qué estás viendo, para que se note el cambio al tocar un acceso
  function encabezado() {
    var ver = vista !== "tienda" ? vista : F ? F.disp : "todo";
    if (kicker) kicker.textContent = ver === "g5" ? "Precio especial" : ver === "restock" ? "Lo pedimos en tu talla" : ver === "existencia" ? "Listas para entregarte" : ver === "camino" ? "Ya las pedimos"
      : ver === "pedido" ? "Llegan en " + ENTREGA_SOBRE_PEDIDO : "Todo el catálogo";
    if (tituloTienda) tituloTienda.innerHTML = ver === "g5" ? "Sección <em>G5</em>" : ver === "restock" ? "Restock <em>YoungLA</em>" : ver === "existencia" ? "Entrega <em>inmediata</em>" : ver === "camino" ? "En <em>camino</em>"
      : ver === "pedido" ? "Sobre <em>pedido</em>" : "La <em>tienda</em>";
    generos.forEach(function (b) {
      var activo = b.dataset.gen === (vista !== "tienda" ? vista : F ? F.gen : "todo");
      b.classList.toggle("activo", activo);
      b.setAttribute("aria-pressed", activo ? "true" : "false");
    });
  }
  function verVista(v, subir) {
    if (v === "g5" && (!panelG5 || !rejillaG5 || !rejillaG5.children.length)) v = "tienda";
    if (v === "restock" && (!panelRestock || !cajaRestock || !cajaRestock.children.length)) v = "tienda";
    vista = v;
    encabezado();
    if (panelTienda) panelTienda.hidden = v !== "tienda";
    if (panelG5) {
      panelG5.hidden = v !== "g5";
      if (v === "g5") panelG5.querySelectorAll(".producto").forEach(function (el) { el.classList.add("visible"); });
    }
    if (panelRestock) {
      panelRestock.hidden = v !== "restock";
      if (v === "restock") verRestock();
    }
    // Después de que el menú móvil se cierre (si no, el salto se pasa de largo)
    if (subir) setTimeout(function () { document.getElementById("tienda").scrollIntoView(); }, 0);
  }
  function verRestock() {
    var n = 0;
    cajaRestock.querySelectorAll(".grupo-r").forEach(function (s) {
      var hay = 0, ver = s.dataset.gen === R.gen && (R.grupo === "todo" || s.dataset.grupo === R.grupo);
      if (ver) s.querySelectorAll(".producto").forEach(function (el) {
        var si = contiene(el, R.q);
        el.classList.toggle("oculto", !si);
        el.classList.add("visible");
        if (si) hay++;
      });
      s.hidden = !hay;
      n += hay;
    });
    panelRestock.querySelectorAll("[data-r-gen], [data-r-grupo]").forEach(function (b) {
      var on = b.dataset.rGen ? b.dataset.rGen === R.gen : b.dataset.rGrupo === R.grupo;
      b.classList.toggle(b.dataset.rGen ? "activa" : "activo", on);
      b.setAttribute("aria-pressed", String(on));
      b.querySelector("small").textContent = b.dataset.rGen ? cajaRestock.querySelectorAll('.grupo-r[data-gen="' + b.dataset.rGen + '"] .producto').length
        : cajaRestock.querySelectorAll('.grupo-r[data-gen="' + R.gen + '"]' + (b.dataset.rGrupo === "todo" ? "" : '[data-grupo="' + b.dataset.rGrupo + '"]') + " .producto").length;
    });
    var busca = document.getElementById("restock-q");
    busca.hidden = !R.q;
    busca.querySelector("span").textContent = "«" + R.q + "»: " + n + (n === 1 ? " prenda" : " prendas") + " en " + (R.gen === "mujer" ? "Mujer" : "Hombre") + ".";
  }
  if (panelRestock) panelRestock.addEventListener("click", function (e) {
    var b = e.target.closest("[data-r-gen], [data-r-grupo], #restock-q button");
    if (!b) return;
    if (b.dataset.rGen) { R.gen = b.dataset.rGen; R.grupo = "todo"; } else if (b.dataset.rGrupo) R.grupo = b.dataset.rGrupo; else R.q = "";
    verRestock();
    // Si ya habías bajado, regresa al inicio de la lista
    var barra = panelRestock.querySelector(".restock__barra"), tope = barra.getBoundingClientRect().bottom + 12, r = cajaRestock.getBoundingClientRect().top;
    if (r < tope - 14) window.scrollTo({ top: window.scrollY + r - tope, behavior: "instant" });
  });
  document.querySelectorAll('a[href="#g5"]').forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); verVista("g5", true); });
  });
  document.querySelectorAll('a[href="#tienda"], [data-ir-filtro]').forEach(function (a) {
    a.addEventListener("click", function () { verVista("tienda"); });
  });
  if (location.hash === "#g5") verVista("g5", true);
  // onyxfitmx.com/batman (link viejo de las historias de la preventa) llega aquí como /#batman: abre la Tienda
  if (location.hash === "#batman") {
    verVista("tienda", true);
    history.replaceState(null, "", location.pathname + location.search);
  }

  /* Cambio de color: foto, nombre y mensaje de WhatsApp */
  enRejillas("click", function (e) {
    var b = e.target.closest(".muestra");
    if (!b) return;
    var card = b.closest(".producto");
    var p = productos[Number(card.dataset.i)];
    var c = p.colores[Number(b.dataset.color)];
    card.querySelectorAll(".muestra").forEach(function (m) {
      m.classList.toggle("activa", m === b);
      m.setAttribute("aria-checked", String(m === b));
    });
    var foto = card.querySelector(".producto__foto");
    foto.innerHTML = fotosHTML(p, c);
    foto.classList.toggle("varias", c.fotos.length > 2);
    foto.scrollLeft = 0;
    var viejos = card.querySelector(".producto__puntos");
    if (viejos) viejos.remove();
    foto.insertAdjacentHTML("afterend", puntosHTML(c));
    foto.firstElementChild.loading = "eager";
    cargaFotos(foto);
    card.querySelector("[data-nombre-color]").textContent = c.nombre;
    var tallasCard = card.querySelector(".producto__tallas");
    if (tallasCard) tallasCard.outerHTML = tallasHTML(p, c);
    var url = enlaceWA(mensaje(p, c.nombre));
    foto.href = "#prenda/" + p.id + "/" + p.colores.indexOf(c);
    card.querySelector(".producto__pedir").href = url;
  });

  enRejillas("scroll", function (e) {
    var foto = e.target;
    if (!foto.classList || !foto.classList.contains("producto__foto")) return;
    var i = Math.round(foto.scrollLeft / foto.clientWidth);
    var puntos = foto.parentNode.querySelectorAll(".producto__puntos i");
    puntos.forEach(function (pt, k) { pt.classList.toggle("on", k === i); });
  }, true);

  ["touchstart", "pointerover", "focusin"].forEach(function (ev) {
    enRejillas(ev, function (e) {
      var foto = e.target.closest && e.target.closest(".producto__foto");
      if (foto) cargaFotos(foto);
    }, { passive: true });
  });
  if ("IntersectionObserver" in window) {
    var verFotos = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        clearTimeout(x.target._espera);
        if (x.isIntersecting) x.target._espera = setTimeout(function () { cargaFotos(x.target, 1); verFotos.unobserve(x.target); }, 700);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll(".producto__foto").forEach(function (f) { if (f.children.length > 1) verFotos.observe(f); });
  } else document.querySelectorAll(".producto__foto").forEach(function (f) { cargaFotos(f); });

  /* Escritorio: con 3 o más fotos, la posición del mouse sobre la foto elige cuál se ve */
  var conMouse = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  function verFoto(foto, i) {
    var imgs = foto.querySelectorAll("img");
    imgs.forEach(function (img, k) { img.classList.toggle("vis", k === i && k > 0); });
    foto.parentNode.querySelectorAll(".producto__puntos i").forEach(function (pt, k) { pt.classList.toggle("on", k === i); });
  }
  if (conMouse) {
    enRejillas("pointermove", function (e) {
      var foto = e.target.closest && e.target.closest(".producto__foto.varias");
      if (!foto) return;
      var n = foto.querySelectorAll("img").length;
      var r = foto.getBoundingClientRect();
      var i = Math.min(n - 1, Math.max(0, Math.floor((e.clientX - r.left) / r.width * n)));
      if (foto.dataset.vista !== String(i)) { foto.dataset.vista = i; verFoto(foto, i); }
    });
    enRejillas("pointerleave", function (e) {
      var foto = e.target.classList && e.target.classList.contains("varias") ? e.target : null;
      if (foto) { foto.dataset.vista = "0"; verFoto(foto, 0); }
    }, true);
  }

  /* Precarga las fotos de los otros colores al pasar el mouse por la tarjeta */
  enRejillas("pointerenter", function (e) {
    var card = e.target.closest && e.target.closest(".producto");
    if (!card || card.dataset.precargado) return;
    card.dataset.precargado = "1";
    productos[Number(card.dataset.i)].colores.slice(1).forEach(function (c) {
      new Image().src = rutaFoto(c.fotos[0]);
    });
  }, true);

  /* Filtros: categoría + disponibilidad + marca, combinados */
  var F = { gen: "todo", cat: "todo", disp: "todo", marca: "", q: "" };
  var filtros = document.querySelectorAll(".filtro[data-cat]");
  var enTienda = productos.filter(function (p) { return !p.g5 && !p.restock; });
  function deGenero(p, g) { return g === "todo" || (g === "mujer") === (p.categoria === "mujer"); }
  function deCat(p, c) { return c === "todo" || p.categoria === c || tipoMujer(p) === c; }
  // Cuántas prendas hay en cada botón; sin prendas, el filtro no sale (p. ej. Conjuntos mientras no haya)
  filtros.forEach(function (b) {
    b.dataset.n = enTienda.filter(function (p) { return deCat(p, b.dataset.cat) && (!b.dataset.gen || deGenero(p, b.dataset.gen)); }).length;
    if (b.dataset.cat !== "todo" && b.dataset.n === "0") b.dataset.vacio = "si";
  });
  generos.forEach(function (b) {
    var n = b.dataset.gen === "restock" ? (cajaRestock ? cajaRestock.querySelectorAll(".producto").length : 0) : b.dataset.gen === "g5" ? (rejillaG5 ? rejillaG5.children.length : 0)
      : enTienda.filter(function (p) { return deGenero(p, b.dataset.gen); }).length;
    var s = b.querySelector("small"); if (s) s.textContent = n;
    if (!n) b.hidden = true;
  });
  var inputQ = document.getElementById("f-q");
  var avisoG5 = document.getElementById("f-g5");
  var avisoR = document.getElementById("f-restock");
  function coincide(el) { return contiene(el, F.q); }
  function contiene(el, q) {
    if (!q) return true;
    var t = el.dataset.buscar || "";
    return normal(q).split(/\s+/).filter(Boolean).every(function (w) { return t.indexOf(w) >= 0; });
  }
  var selDisp = document.getElementById("f-disp");
  var selMarca = document.getElementById("f-marca");
  var cuenta = document.getElementById("f-n");
  var sinResultados = document.getElementById("sin-resultados");
  var barraFiltros = document.querySelector(".filtros-barra");
  // Marcas de la tienda, en el orden del catálogo
  var marcas = [];
  productos.forEach(function (p) { if (!p.g5 && !p.restock && marcas.indexOf(p.marca) < 0) marcas.push(p.marca); });
  if (selMarca) {
    selMarca.insertAdjacentHTML("beforeend", marcas.map(function (m) { return '<option value="' + escapar(m) + '">' + escapar(m) + "</option>"; }).join(""));
    selMarca.hidden = marcas.length < 2;
  }
  // La tienda muestra 24 prendas y el botón «Ver más» agrega otras 24; al cambiar un filtro empieza de nuevo
  var DE_A = 24;
  var limite = DE_A;
  var verMas = document.getElementById("ver-mas");
  var menuBuscar = document.getElementById("menu-buscar");
  var abFiltros = document.getElementById("ab-filtros");
  var abN = document.getElementById("ab-n");
  function abrirTira(cual, abierta) {
    barraFiltros.classList.toggle("con-" + cual, abierta);
    var b = cual === "buscar" ? menuBuscar : abFiltros;
    if (!b) return;
    b.setAttribute("aria-expanded", String(abierta));
    if (cual === "buscar") b.setAttribute("aria-label", abierta ? "Cerrar buscador" : "Buscar en la tienda");
  }
  // Lupa del menú (celular): lleva a la tienda con el buscador abierto y listo para escribir. Con el buscador a la vista
  // es una X: lo cierra y borra la búsqueda
  if (menuBuscar) menuBuscar.addEventListener("click", function () {
    if (menuBuscar.getAttribute("aria-expanded") === "true") {
      cierraMenu();
      abrirTira("buscar", false);
      if (F.q) { F.q = ""; filtrar(); alInicio(); }
      return;
    }
    cierraMenu();   // si estaba abierto, tapaba el buscador
    verVista("tienda");
    abrirTira("buscar", true);
    var tope = (parseFloat(getComputedStyle(barraFiltros).top) || 0) + barraFiltros.offsetHeight + 12;
    window.scrollTo({ top: window.scrollY + rejilla.getBoundingClientRect().top - tope, behavior: "instant" });
    inputQ.focus({ preventScroll: true });
  });
  if (abFiltros) abFiltros.addEventListener("click", function () { abrirTira("filtros", !barraFiltros.classList.contains("con-filtros")); });
  function filtrar(sinReiniciar) {
    if (sinReiniciar !== true) limite = DE_A;
    encabezado();
    // Los botones de categoría cambian con Hombre / Mujer; en «Todo» salen los de hombre (mujer ya tiene su botón arriba)
    var genChips = F.gen === "mujer" ? "mujer" : "hombre";
    filtros.forEach(function (b) {
      var activo = b.dataset.cat === F.cat;
      b.classList.toggle("activo", activo);
      b.setAttribute("aria-pressed", activo ? "true" : "false");
      b.hidden = b.dataset.vacio === "si" || (!!b.dataset.gen && b.dataset.gen !== genChips);
      var s = b.querySelector("small");
      if (s) s.textContent = b.dataset.cat === "todo" ? enTienda.filter(function (p) { return deGenero(p, F.gen); }).length : b.dataset.n;
    });
    var n = 0;
    rejilla.querySelectorAll(".producto").forEach(function (el) {
      var ver = (F.gen === "todo" || (F.gen === "mujer") === (el.dataset.categoria === "mujer")) &&
        (F.cat === "todo" || el.dataset.categoria === F.cat || el.dataset.tipo === F.cat) &&
        (F.disp === "todo" || (F.disp === "existencia" && el.dataset.lista === "si") || (F.disp === "camino" && el.dataset.camino === "si") || (F.disp === "pedido" && el.dataset.pedido === "si")) &&
        (!F.marca || el.dataset.marca === F.marca) && coincide(el);
      if (ver) n++;
      el.classList.toggle("oculto", !ver || n > limite);
      el.classList.add("visible");
    });
    if (verMas) {
      verMas.parentNode.hidden = n <= limite;
      verMas.querySelector("span").textContent = "Ver más prendas (" + (n - limite) + ")";
    }
    // El acceso elegido queda marcado
    document.querySelectorAll(".acceso").forEach(function (a) {
      if (F.disp !== "todo" && a.getAttribute("href") === "#" + F.disp) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    // La búsqueda también filtra G5, y avisa si ahí hay prendas que coinciden
    var nG5q = 0;
    if (rejillaG5) rejillaG5.querySelectorAll(".producto").forEach(function (el) { var v = coincide(el); el.classList.toggle("oculto", !v); if (v) nG5q++; });
    if (avisoG5) {
      avisoG5.hidden = !F.q || !nG5q;
      avisoG5.querySelector("span").textContent = nG5q === 1 ? "1 prenda" : nG5q + " prendas";
    }
    if (avisoR && cajaRestock) {
      var nR = F.q ? [].filter.call(cajaRestock.querySelectorAll(".producto"), coincide).length : 0;
      avisoR.hidden = !nR;
      avisoR.querySelector("span").textContent = nR === 1 ? "1 prenda" : nR + " prendas";
    }
    if (inputQ && inputQ.value !== F.q) inputQ.value = F.q;
    if (cuenta) cuenta.textContent = n + (n === 1 ? " prenda" : " prendas");
    if (sinResultados) {
      sinResultados.hidden = n > 0;
      sinResultados.querySelector("p").textContent = F.q ? "No encontramos «" + F.q + "» en la tienda." : "No hay prendas con esos filtros.";
    }
    // Celular: el botón «Filtros» dice cuántos hay puestos; el buscador sigue abierto mientras haya texto
    var puestos = (F.disp !== "todo" ? 1 : 0) + (F.marca ? 1 : 0);
    if (abN) { abN.textContent = puestos; abN.hidden = !puestos; abFiltros.classList.toggle("activo", puestos > 0); }
    if (F.q) abrirTira("buscar", true);
    if (selDisp) { selDisp.value = F.disp; selDisp.classList.toggle("activo", F.disp !== "todo"); }
    if (selMarca) { selMarca.value = F.marca; selMarca.classList.toggle("activo", !!F.marca); }
  }
  if (verMas) verMas.addEventListener("click", function () {
    var y = window.scrollY, antes = limite;
    limite += DE_A;
    filtrar(true);
    // Te quedas donde ibas (el navegador podría seguir al botón) y el foco pasa a la primera prenda nueva
    window.scrollTo({ top: y, behavior: "instant" });
    var nueva = rejilla.querySelectorAll(".producto:not(.oculto)")[antes];
    if (nueva) nueva.querySelector(".producto__foto").focus({ preventScroll: true });
  });
  // Accesos de la portada: cuántas prendas hay en cada uno; sin prendas, el acceso no sale
  document.querySelectorAll("[data-acceso]").forEach(function (s) {
    var tipo = s.dataset.acceso;
    var n = tipo === "restock" ? productos.filter(function (p) { return p.restock; }).length
      : enTienda.filter(function (p) { var e = entrega(p); return tipo === "existencia" ? e.lista : e.pedido === "si"; }).length;
    s.innerHTML = n + "<span>" + (n === 1 ? " prenda" : " prendas") + "</span>";
    if (!n) s.closest(".acceso").hidden = true;
  });
  // Si ya habías bajado, regresa al inicio de la lista para ver lo filtrado desde la primera prenda
  // (con la altura de la barra fija, no con su posición: si la búsqueda deja pocas prendas la tienda se encoge
  // y la barra se iría de la pantalla mientras escribes)
  function alInicio() {
    if (!barraFiltros) return;
    var arriba = (parseFloat(getComputedStyle(barraFiltros).top) || 0) + barraFiltros.offsetHeight;
    var r = (avisoG5 && !avisoG5.hidden ? avisoG5 : rejilla).getBoundingClientRect().top; // el aviso de G5 va arriba de la lista
    if (r < arriba || barraFiltros.getBoundingClientRect().bottom < 0) {
      window.scrollTo({ top: window.scrollY + r - arriba - 12, behavior: "instant" }); // sin animación: al escribir rápido se encimaban
    }
  }
  filtros.forEach(function (b) {
    b.addEventListener("click", function () {
      F.cat = b.dataset.cat;
      filtrar();
      var fila = b.parentNode;
      fila.scrollTo({ left: b.offsetLeft - fila.offsetLeft - (fila.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
      alInicio();
    });
  });
  function verGenero(g) {
    F.gen = g;
    // La categoría elegida no existe del otro lado (p. ej. Hoodies en Mujer): vuelve a «Todo»
    var b = document.querySelector('.filtro[data-cat="' + F.cat + '"]');
    if (b && b.dataset.gen && b.dataset.gen !== (g === "mujer" ? "mujer" : "hombre")) F.cat = "todo";
    filtrar();
    if (filtros[0]) filtros[0].parentNode.scrollTo({ left: 0, behavior: "smooth" });
  }
  generos.forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.gen === "g5") return verVista("g5");
      if (b.dataset.gen === "restock") {
        if (vista === "restock") return;
        R = { gen: F.gen === "mujer" ? "mujer" : "hombre", grupo: "todo", q: "" };   // si venías viendo Mujer, abre en Mujer
        return verVista("restock");
      }
      verVista("tienda");
      verGenero(b.dataset.gen);
      alInicio();
    });
  });
  // Links directos a cada sección (para mandarlos por WhatsApp, historias o anuncios), p. ej. onyxfitmx.com/#hoodies
  // Abren la tienda ya filtrada. Ninguno choca con el id de una sección de la página.
  var SECCIONES = {
    hombre: { gen: "hombre" }, mujer: { gen: "mujer" },
    compresion: { gen: "hombre", cat: "compresion" }, hoodies: { gen: "hombre", cat: "hoodies" },
    baggy: { gen: "hombre", cat: "baggy" }, conjuntos: { gen: "hombre", cat: "conjuntos" },
    shorts: { gen: "hombre", cat: "shorts" }, playeras: { gen: "hombre", cat: "playeras" },
    tanks: { gen: "hombre", cat: "tanks" }, accesorios: { gen: "hombre", cat: "accesorios" },
    tops: { gen: "mujer", cat: "m-arriba" }, leggings: { gen: "mujer", cat: "m-abajo" }, enterizos: { gen: "mujer", cat: "m-enterizo" },
    existencia: { disp: "existencia" }, camino: { disp: "camino" }, pedido: { disp: "pedido" },
    restock: { restock: "hombre" }, "restock-hombre": { restock: "hombre" }, "restock-mujer": { restock: "mujer" }
  };
  function irSeccion(clave) {
    var s = SECCIONES[clave];
    if (!s) return false;
    if (s.restock) {
      R = { gen: s.restock, grupo: "todo", q: "" };
      history.replaceState(null, "", location.pathname + location.search + "#tienda");
      verVista("restock", true);
      return true;
    }
    verVista("tienda");
    F = { gen: s.gen || "todo", cat: s.cat || "todo", disp: s.disp || "todo", marca: "", q: "" };
    filtrar();
    var b = document.querySelector('.filtro[data-cat="' + F.cat + '"]');
    if (b && b.parentNode) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.offsetLeft - 16 });
    // queda «#tienda»: así cerrar una prenda (atrás) no vuelve a filtrar ni sube la página
    history.replaceState(null, "", location.pathname + location.search + "#tienda");
    setTimeout(function () { var t = document.getElementById("tienda"); if (t) t.scrollIntoView(); }, 0);
    return true;
  }
  function seccionDelHash() { return irSeccion(decodeURIComponent(location.hash.slice(1)).toLowerCase()); }
  Object.keys(SECCIONES).forEach(function (k) {
    document.querySelectorAll('a[href="#' + k + '"]').forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); irSeccion(k); });
    });
  });
  window.addEventListener("hashchange", seccionDelHash);   // si pegan el link con la página ya abierta
  // «En camino» solo se ofrece si hay algo por llegar
  if (selDisp && !rejilla.querySelector('[data-camino="si"]')) { var opCam = selDisp.querySelector('[value="camino"]'); if (opCam) opCam.remove(); }
  if (selDisp) selDisp.addEventListener("change", function () { F.disp = selDisp.value; filtrar(); alInicio(); });
  if (selMarca) selMarca.addEventListener("change", function () { F.marca = selMarca.value; filtrar(); alInicio(); });
  var quitar = document.getElementById("quitar-filtros");
  if (inputQ) {
    var tq = null;
    inputQ.addEventListener("input", function () {
      clearTimeout(tq);
      tq = setTimeout(function () { F.q = inputQ.value.trim(); filtrar(); alInicio(); }, 150);
    });
    inputQ.addEventListener("keydown", function (e) { if (e.key === "Enter") inputQ.blur(); });
  }
  if (avisoG5) avisoG5.querySelector("button").addEventListener("click", function () { verVista("g5", true); });
  if (avisoR) avisoR.querySelector("button").addEventListener("click", function () {
    var enH = [].some.call(cajaRestock.querySelectorAll('.grupo-r[data-gen="hombre"] .producto'), coincide);
    R = { gen: F.gen !== "mujer" && enH ? "hombre" : [].some.call(cajaRestock.querySelectorAll('.grupo-r[data-gen="mujer"] .producto'), coincide) ? "mujer" : "hombre", grupo: "todo", q: F.q };
    verVista("restock", true);
  });
  if (quitar) quitar.addEventListener("click", function () {
    F = { gen: F.gen, cat: "todo", disp: "todo", marca: "", q: "" };
    filtrar();
    if (filtros[0]) filtros[0].parentNode.scrollTo({ left: 0, behavior: "smooth" });
    alInicio();
  });
  // Enlaces que llevan a la tienda ya filtrada (data-ir-filtro="hoodies", "existencia"…)
  document.querySelectorAll("[data-ir-filtro]").forEach(function (a) {
    a.addEventListener("click", function () {
      var v = a.dataset.irFiltro;
      if (v === "existencia" || v === "pedido") F.disp = v; else F.cat = v;
      filtrar();
    });
  });
  filtrar();
  if (seccionDelHash()) {
    // Si llegan con un link directo (/#restock…): salto directo, sin animación, y otra vez al terminar de cargar por si algo empujó la página
    var tocada = false;
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) { window.addEventListener(ev, function () { tocada = true; }, { once: true, passive: true }); });
    var bajar = function () { if (!tocada) document.getElementById("tienda").scrollIntoView({ behavior: "instant" }); };
    setTimeout(bajar, 30);
    if (document.readyState !== "complete") window.addEventListener("load", function () { setTimeout(bajar, 60); });
  }

  /* ---------- Ficha de la prenda (ventana con foto grande, colores y tallas) ---------- */
  var dlg = document.getElementById("ficha");
  var fPista = document.getElementById("ficha-pista");
  var fPuntos = document.getElementById("ficha-puntos");
  var fInfo = document.getElementById("ficha-info");
  var actual = null;          // { base, ci, talla }
  var desdeClic = false;      // se abrió desde la tienda (entonces cerrar = volver atrás)

  function buscar(id) {
    return CATALOGO.filter(function (p) { return p.id === id; })[0];
  }

  function mensajeFicha(base, color, talla) {
    var titulo = base.marca + " " + base.nombre;
    var ex = existencia(base, color);
    var hay = ex && ex.indexOf(talla) >= 0;
    if (talla && enCamino(base, color).indexOf(talla) >= 0) return conEnlace("Hola ONYX FIT, quiero apartar la " + titulo + " en color " + color + ", talla " + talla + " (en camino), que vi en su página. ¿Cuándo llega?", base, color);
    if (talla && base.sobrePedido && !hay) return conEnlace("Hola ONYX FIT, quiero pedir la " + titulo + " en color " + color + ", talla " + talla + " (sobre pedido), que vi en su página.", base, color);
    if (talla) return conEnlace("Hola ONYX FIT, me interesa la " + titulo + " en color " + color + ", talla " + talla + ", que vi en su página. ¿La tienen disponible?", base, color);
    return mensaje(base, color);
  }

  /* «Combínalo con»: si la prenda dice parte "arriba" o "abajo" (DFYNE por pieza), sugiere las piezas de la otra parte,
     de la misma marca y con un color del mismo nombre (p. ej. short Borgoña -> blusas y tops Borgoña). */
  function combina(base, color) {
    if (!base.parte) return [];
    var otra = base.parte === "arriba" ? "abajo" : "arriba";
    var k = normal(color);
    var lista = [];
    CATALOGO.forEach(function (p) {
      if (p.parte !== otra || p.marca !== base.marca || p.agotado || p.g5) return;
      p.colores.forEach(function (c, ci) { if (normal(c.nombre) === k) lista.push({ p: p, c: c, ci: ci }); });
    });
    return lista;
  }
  function combinaHTML(base, color) {
    var l = combina(base, color);
    if (!l.length) return "";
    return '<div class="ficha__bloque combina"><p class="ficha__etiqueta">Combínalo con · <b>' + escapar(color) + "</b></p>" +
      '<div class="combina__fila">' + l.map(function (x) {
        return '<a class="combina__item" href="#prenda/' + x.p.id + "/" + x.ci + '" data-id="' + escapar(x.p.id) + '" data-ci="' + x.ci + '">' +
          '<img src="' + rutaFoto(x.c.fotos[0]) + '" alt="" width="720" height="812" loading="lazy">' +
          '<span class="combina__n">' + escapar(x.p.nombre) + "</span>" +
          '<span class="combina__p">' + (x.p.precio == null ? "Consultar" : precioMXN(x.p.precio)) + "</span></a>";
      }).join("") + "</div></div>";
  }

  function pintarFicha() {
    var base = actual.base, c = base.colores[actual.ci];
    fPista.innerHTML = c.fotos.map(function (f, i) {
      return '<div class="ficha__foto" style="--foto:url(&quot;' + rutaFoto(f) + '&quot;)"><img src="' + rutaFoto(f) + '" alt="' +
        escapar(base.marca + " " + base.nombre + ", " + c.nombre + " (foto " + (i + 1) + ")") + '" width="720" height="812"></div>';
    }).join("");
    dlg.classList.toggle("ficha--restock", !!base.restock);   // sus fotos son 2:3: se ven completas
    fPista.scrollLeft = 0;
    fPuntos.innerHTML = c.fotos.length > 1 ? c.fotos.map(function (f, i) {
      return '<button class="' + (i === 0 ? "on" : "") + '" data-ir="' + i + '" aria-label="Foto ' + (i + 1) + '"></button>';
    }).join("") : "";
    dlg.querySelectorAll(".ficha__flecha").forEach(function (b) { b.hidden = c.fotos.length < 2; });

    var colores = base.colores.length > 1
      ? '<div class="ficha__colores">' + base.colores.map(function (k, i) {
          return '<button class="ficha__color' + (i === actual.ci ? " activo" : "") + '" data-color="' + i + '" aria-pressed="' + (i === actual.ci) +
            '" aria-label="' + escapar(k.nombre) + '"><img src="' + rutaFoto(k.fotos[0]) + '" alt="" width="72" height="81"></button>';
        }).join("") + "</div>"
      : "";
    var ex = existencia(base, c.nombre);
    var ofrecidas = c.tallas || base.tallas || TALLAS;
    var conEx = !!(ex && ex.length);
    var cam = enCamino(base, c.nombre), conCam = cam.length > 0;
    // Cada talla: "lista" (la tenemos), "camino" (ya la pedimos), "pedido" (hay que pedirla) o "" (se confirma por WhatsApp)
    var como = function (t) { return !base.sobrePedido ? "" : ex.indexOf(t) >= 0 ? "lista" : cam.indexOf(t) >= 0 ? "camino" : "pedido"; };
    var todoPedido = base.sobrePedido && !conEx && !conCam;
    // mixto: hay tallas listas o en camino, y otras sobre pedido
    var mixto = (conEx || conCam) && ofrecidas.some(function (t) { return como(t) === "pedido"; });
    var elegida = actual.talla ? como(actual.talla) : "";
    // En prendas con tallas listas o en camino, las que se piden llevan un reloj y las que vienen, un aro
    var tallas = ofrecidas.map(function (t) {
      var k = como(t), reloj = mixto && k === "pedido", viene = k === "camino", txt = reloj ? "sobre pedido" : "en camino";
      return '<button class="ficha__talla' + (t === actual.talla ? " activa" : "") + (reloj ? " ficha__talla--pedido" : viene ? " ficha__talla--camino" : "") + '" data-talla="' + t + '" aria-pressed="' + (t === actual.talla) + '"' +
        (reloj || viene ? ' title="' + txt.charAt(0).toUpperCase() + txt.slice(1) + '" aria-label="' + t + ", " + txt + '"' : "") + ">" + t + (reloj ? '<svg><use href="#i-reloj"/></svg>' : "") + "</button>";
    }).join("");
    var tienda = "la tienda oficial de " + escapar(base.marca);
    var avisoLista = function (l) { return '<span class="ficha__entrega ficha__entrega--lista">Entrega inmediata' + l + "</span>"; };
    var avisoCamino = function (l) { return '<span class="ficha__entrega ficha__entrega--camino">En camino' + l + "</span>"; };
    var cuales = function (k) { return ": " + ofrecidas.filter(function (t) { return como(t) === k; }).map(escapar).join(", "); };
    var aviso = todoPedido || elegida === "pedido" ? '<span class="ficha__entrega"><svg><use href="#i-reloj"/></svg>Sobre pedido · ' + ENTREGA_SOBRE_PEDIDO + "</span>"
      : elegida === "lista" ? avisoLista("") : elegida === "camino" ? avisoCamino("")
      : (conEx ? avisoLista(mixto || conCam ? cuales("lista") : "") : "") + (conCam ? avisoCamino(mixto || conEx ? cuales("camino") : "") : "");
    var nota = saleEl(base) ? "Sale a la venta el " + saleEl(base) + ". La pedimos en tu talla a " + tienda + "."
      : todoPedido ? "La pedimos en tu talla a " + tienda + "."
      : elegida === "pedido" ? "Esta talla la pedimos a " + tienda + ": llega en " + ENTREGA_SOBRE_PEDIDO + "."
      : elegida === "camino" ? "Ya la pedimos y viene en camino. Escríbenos para apartarla y te decimos cuándo llega."
      : elegida === "lista" ? "Esta talla la tenemos lista para entregar."
      : conCam ? "Las tallas en camino ya las pedimos y las puedes apartar." + (mixto ? " Las de reloj llegan en " + ENTREGA_SOBRE_PEDIDO + "." : "")
      : mixto ? "Las tallas con reloj se piden a " + tienda + " y llegan en " + ENTREGA_SOBRE_PEDIDO + ". Las demás ya las tenemos."
      : base.g5 ? "Quedan pocas tallas de esta pieza. Elige la tuya y te confirmamos si sigue disponible."
      : "Elige tu talla y te confirmamos si está disponible.";
    var precio = precioHTML(base, "Consultar precio");
    fInfo.innerHTML =
      '<span class="producto__marca">' + escapar(base.marca) + "</span>" +
      (base.g5 ? '<span class="ficha__pedido ficha__g5">Sección G5</span>' : "") +
      '<h2 class="ficha__nombre" id="ficha-nombre">' + escapar(base.nombre) + "</h2>" +
      '<p class="ficha__precio">' + precio + "</p>" +
      // Junto a la talla: qué tan rápido se entrega (de la talla elegida, o de la prenda si aún no eliges)
      '<div class="ficha__bloque ficha__bloque--talla"><p class="ficha__etiqueta"><span>Talla' + (actual.talla ? ": <b>" + escapar(actual.talla) + "</b>" : "") + "</span>" +
        aviso + "</p>" +
        '<div class="ficha__tallas">' + tallas + "</div>" +
        '<p class="ficha__nota">' + nota + "</p></div>" +
      '<div class="ficha__bloque"><p class="ficha__etiqueta">Color: <b>' + escapar(c.nombre) + "</b></p>" + colores + "</div>" +
      // Sin talla, el botón pide elegirla; con talla, la lleva en el texto y en el mensaje
      (actual.talla
        ? '<a class="btn btn--rojo ficha__pedir" href="' + enlaceWA(mensajeFicha(base, c.nombre, actual.talla)) + '" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>' + (elegida === "camino" ? "Apartar talla " + escapar(actual.talla) : "Pedir talla " + escapar(actual.talla) + (mixto && elegida === "pedido" ? " sobre pedido" : " por WhatsApp")) + "</a>"
        : '<button type="button" class="btn ficha__pedir ficha__pedir--falta">Elige tu talla</button>') +
      combinaHTML(base, c.nombre) +
      '<ul class="ficha__lista">' +
        (base.original ? "<li>Prenda original " + escapar(base.marca.split(" ")[0]) + "</li>" : "") +
        (todoPedido ? "<li>Original, pedida a la tienda oficial de " + escapar(base.marca) + "</li><li>Llega en " + ENTREGA_SOBRE_PEDIDO + "</li>" : "") +
        (mixto ? "<li>Tallas sobre pedido: se piden a la tienda oficial de " + escapar(base.marca) + " y llegan en " + ENTREGA_SOBRE_PEDIDO + "</li>" : "") +
        "<li>Entregas en Pachuca y Xicotepec</li>" +
        "<li>Envíos a todo México hasta tu puerta</li>" +
        "<li>Sin aduana ni impuestos de importación</li>" +
      "</ul>" +
      '<button class="ficha__compartir" type="button"><svg><use href="#i-compartir"/></svg><span>Compartir esta prenda</span></button>';
  }

  // Si el color solo tiene una talla, queda elegida
  function tallaUnica() {
    var lista = actual.base.colores[actual.ci].tallas || actual.base.tallas || TALLAS;
    if (lista.length === 1) actual.talla = lista[0];
  }

  function abrirFicha(id, ci) {
    var base = buscar(id);
    if (!base) return false;
    ci = Math.min(Math.max(Number(ci) || 0, 0), base.colores.length - 1);
    actual = { base: base, ci: ci, talla: null };
    tallaUnica();
    pintarFicha();
    if (!dlg.open) {
      dlg.showModal();
      document.documentElement.classList.add("ficha-abierta");
    }
    return true;
  }

  function cerrarFicha() {
    if (!dlg.open) return;
    if (desdeClic) {
      history.back();         // el «hashchange» cierra la ventana
    } else {
      history.replaceState(null, "", location.pathname + location.search);
      ocultarFicha();
    }
  }

  function ocultarFicha() {
    desdeClic = false;
    if (dlg.open) dlg.close();
    document.documentElement.classList.remove("ficha-abierta");
  }

  /* La foto de la tarjeta crece hasta ser la foto de la ficha, y al cerrar regresa a su lugar.
     Usa View Transitions; donde no existe (o si se pidió menos movimiento) queda la animación de siempre. */
  var origen = null;          // foto que se tocó
  var nAnima = 0;
  var gestoAtras = false;     // el navegador ya animó el «atrás» (deslizar desde la orilla): no animar doble
  window.addEventListener("popstate", function (e) { gestoAtras = !!e.hasUAVisualTransition; });
  function aLaVista(el) {
    if (!el || !el.isConnected) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
  }
  function animaFoto(foto, cambio, abre) {
    var menos = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || menos || gestoAtras || !aLaVista(foto)) { dlg.classList.remove("sin-entrada"); cambio(); return; }
    var raiz = document.documentElement;
    raiz.classList.toggle("ficha-cierra", !abre);
    dlg.classList.add("sin-entrada");
    document.querySelectorAll('[style*="view-transition-name"]').forEach(function (el) { el.style.viewTransitionName = ""; });
    if (abre) foto.style.viewTransitionName = "foto-prenda";
    var t = document.startViewTransition(function () {
      foto.style.viewTransitionName = abre ? "" : "foto-prenda";
      cambio();
      if (!abre) return;
      // Espera un momento a que la foto grande esté lista, para que no crezca vacía
      var img = fPista.querySelector("img");
      return Promise.race([img && img.decode ? img.decode().catch(function () {}) : null, new Promise(function (r) { setTimeout(r, 180); })]);
    });
    t.ready.catch(function () {});
    var tope = setTimeout(function () { t.skipTransition(); }, 900);   // en un equipo trabado, no dejar la página esperando
    var mia = ++nAnima;
    t.finished.catch(function () {}).then(function () {
      clearTimeout(tope);
      if (mia !== nAnima) return;             // ya empezó otra: ella limpia
      foto.style.viewTransitionName = "";
      raiz.classList.remove("ficha-cierra");
    });
  }

  function leerHash() {
    var m = location.hash.match(/^#prenda\/([^/]+)\/(\d+)/);
    if (m && buscar(decodeURIComponent(m[1]))) {
      var foto = dlg.open ? null : origen;
      // Si en la tarjeta ibas en la 2ª foto, la ficha abre en esa misma
      var n = foto && foto.scrollLeft ? Math.round(foto.scrollLeft / foto.clientWidth) : 0;
      animaFoto(foto, function () {
        if (location.hash !== m.input) return;   // ya regresó antes de que abriera
        abrirFicha(decodeURIComponent(m[1]), m[2]);
        if (n) fPista.scrollLeft = n * fPista.clientWidth;
      }, true);
      return;
    }
    if (dlg.open) animaFoto(origen, ocultarFicha, false); else ocultarFicha();
    origen = null;
  }

  enRejillas("click", function (e) {
    if (!e.target.closest('a[href^="#prenda/"]')) return;
    desdeClic = true;
    origen = e.target.closest(".producto").querySelector(".producto__foto");
  });
  if (filaRecien) filaRecien.addEventListener("click", function (e) { var a = e.target.closest("a"); if (a) origen = a.querySelector(".recien__f"); });
  window.addEventListener("hashchange", leerHash);
  leerHash();

  dlg.addEventListener("cancel", function (e) { e.preventDefault(); cerrarFicha(); });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg || e.target.closest(".ficha__cerrar")) return cerrarFicha();
    var sug = e.target.closest(".combina__item");
    if (sug) {
      e.preventDefault();
      history.replaceState(null, "", sug.getAttribute("href"));
      abrirFicha(sug.dataset.id, sug.dataset.ci);
      var caja = dlg.querySelector(".ficha__info") || fInfo;
      if (caja.scrollTo) caja.scrollTo(0, 0);
      dlg.scrollTop = 0;
      return;
    }
    var col = e.target.closest(".ficha__color");
    if (col) {
      actual.ci = Number(col.dataset.color);
      var lista = actual.base.colores[actual.ci].tallas || actual.base.tallas || TALLAS;
      if (lista.indexOf(actual.talla) < 0) actual.talla = null;
      tallaUnica();
      history.replaceState(null, "", "#prenda/" + actual.base.id + "/" + actual.ci);
      return pintarFicha();
    }
    if (e.target.closest(".ficha__pedir--falta")) {
      var caja = dlg.querySelector(".ficha__tallas");
      caja.scrollIntoView({ block: "center", behavior: "smooth" });
      caja.classList.remove("pide");
      void caja.offsetWidth;
      caja.classList.add("pide");
      setTimeout(function () { caja.classList.remove("pide"); }, 1400);
      return;
    }
    var t = e.target.closest(".ficha__talla");
    if (t) {
      actual.talla = actual.talla === t.dataset.talla ? null : t.dataset.talla;
      return pintarFicha();
    }
    var flecha = e.target.closest(".ficha__flecha");
    if (flecha) return fPista.scrollBy({ left: fPista.clientWidth * Number(flecha.dataset.mover), behavior: "smooth" });
    var punto = e.target.closest("[data-ir]");
    if (punto) return fPista.scrollTo({ left: fPista.clientWidth * Number(punto.dataset.ir), behavior: "smooth" });
    if (e.target.closest(".ficha__compartir")) {
      var url = enlacePrenda(actual.base, actual.ci);
      var titulo = actual.base.marca + " " + actual.base.nombre + " · ONYX FIT";
      if (navigator.share) {
        navigator.share({ title: titulo, url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () {
          dlg.querySelector(".ficha__compartir span").textContent = "¡Enlace copiado!";
        });
      }
      return;
    }
    // Zoom: con mouse, un clic en la foto la acerca y otro la regresa
    var foto = e.target.closest(".ficha__foto");
    if (foto && matchMedia("(hover: hover)").matches) {
      foto.classList.toggle("zoom");
      moverZoom(e, foto);
    }
  });

  function moverZoom(e, foto) {
    var r = foto.getBoundingClientRect();
    foto.querySelector("img").style.transformOrigin =
      ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%";
  }
  fPista.addEventListener("mousemove", function (e) {
    var foto = e.target.closest(".ficha__foto.zoom");
    if (foto) moverZoom(e, foto);
  });
  fPista.addEventListener("scroll", function () {
    var i = Math.round(fPista.scrollLeft / fPista.clientWidth);
    fPuntos.querySelectorAll("button").forEach(function (b, k) { b.classList.toggle("on", k === i); });
    fPista.querySelectorAll(".zoom").forEach(function (z) { z.classList.remove("zoom"); });
  }, { passive: true });

  /* ---------- Fotos de clientes ---------- */
  var secClientes = document.getElementById("clientes");
  if (secClientes && CLIENTES.length >= 3) {
    document.getElementById("clientes-fila").innerHTML = CLIENTES.map(function (c) {
      return '<li><img src="img/clientes/' + c.foto + "?v=" + VERSION + '" alt="' + escapar(c.texto || "Cliente de ONYX FIT") + '" loading="lazy">' +
        (c.texto ? "<span>" + escapar(c.texto) + "</span>" : "") + "</li>";
    }).join("");
    secClientes.hidden = false;
    document.getElementById("manifiesto").hidden = true;
  }

  /* ---------- Enlaces de WhatsApp ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = enlaceWA(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Menú ---------- */
  var menu = document.getElementById("menu");
  var hamburguesa = menu.querySelector(".menu__hamburguesa");
  var movil = document.getElementById("menu-movil");
  hamburguesa.addEventListener("click", function () {
    var abierto = hamburguesa.getAttribute("aria-expanded") === "true";
    hamburguesa.setAttribute("aria-expanded", String(!abierto));
    hamburguesa.setAttribute("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
    movil.hidden = abierto;
  });
  function cierraMenu() {
    hamburguesa.setAttribute("aria-expanded", "false");
    hamburguesa.setAttribute("aria-label", "Abrir menú");
    movil.hidden = true;
  }
  movil.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", cierraMenu); });
  window.addEventListener("scroll", function () {
    menu.classList.toggle("con-sombra", window.scrollY > 10);
  }, { passive: true });

  /* ---------- Aparición al hacer scroll ---------- */
  var elementos = document.querySelectorAll(".aparece");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    elementos.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    elementos.forEach(function (el) { el.classList.add("visible"); });
  }

  /* WhatsApp flotante: se esconde mientras ves la tienda (cada prenda ya tiene el suyo) */
  var waFlot = document.querySelector(".wa-flotante");
  var secTienda = document.getElementById("tienda");
  if (waFlot && secTienda && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      waFlot.classList.toggle("fuera", es[0].isIntersecting);
    }, { rootMargin: "-35% 0px -35% 0px" }).observe(secTienda);
  }

  /* Fotos de la portada: abren la ficha de su prenda (si sigue a la venta) */
  var fotosPortada = document.querySelector(".portada__fotos");
  if (fotosPortada) {
    var ligadas = 0;
    fotosPortada.querySelectorAll(".portada__foto img").forEach(function (img) {
      var nombre = img.getAttribute("src").split("/").pop().replace(/\.(webp|jpe?g|png)$/i, "");
      var hallada = null;
      CATALOGO.some(function (p) {
        return p.colores.some(function (c, ci) {
          if (c.fotos.some(function (f) { return f.replace(/\.(webp|jpe?g|png)$/i, "") === nombre; })) { hallada = { p: p, ci: ci }; return true; }
          return false;
        });
      });
      if (!hallada) return;
      var a = document.createElement("a");
      a.href = "#prenda/" + hallada.p.id + "/" + hallada.ci;
      a.setAttribute("aria-label", "Ver " + hallada.p.marca + " " + hallada.p.nombre);
      a.addEventListener("click", function () { desdeClic = true; });
      img.parentNode.insertBefore(a, img);
      a.appendChild(img);
      ligadas++;
    });
    if (ligadas) fotosPortada.removeAttribute("aria-hidden");
  }

  document.getElementById("anio").textContent = new Date().getFullYear();
})();
