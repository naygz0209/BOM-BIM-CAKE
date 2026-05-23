
  function abrirChat() {
    document.getElementById("chatWindow").style.display = "flex";
  }

  function cerrarChat() {
    document.getElementById("chatWindow").style.display = "none";
  }

  function agregarMensaje(texto, tipo) {
    const chatBody = document.getElementById("chatBody");
    chatBody.innerHTML += `<p class="${tipo}">${texto}</p>`;
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function responder(opcion) {
    let pregunta = "";
    let respuesta = "";

    if (opcion === "productos") {
      pregunta = "Ver productos";
      respuesta = "Tenemos pasteles, cupcakes, galletas, postres individuales y pedidos personalizados para cumpleaños o eventos especiales.";
    }

    if (opcion === "sabores") {
      pregunta = "Sabores";
      respuesta = "Manejamos sabores como chocolate, vainilla, fresa, tres leches, red velvet y combinaciones personalizadas.";
    }

    if (opcion === "horarios") {
      pregunta = "Horarios";
      respuesta = "Nuestro horario de atención es de lunes a sábado de 10:00 a.m. a 7:00 p.m.";
    }

    if (opcion === "pedido") {
      pregunta = "Hacer pedido";
      respuesta = 'Para hacer un pedido, dinos el tipo de postre, sabor, tamaño, fecha de entrega y decoración. También puedes escribirnos por WhatsApp: <a href="https://wa.me/2295215941" target="_blank">hacer pedido</a>.';
    }

    if (opcion === "contacto") {
      pregunta = "Contacto";
      respuesta = 'Puedes contactarnos por WhatsApp o redes sociales. Cambia este número por el tuyo: <a href="https://wa.me/2295215941" target="_blank">WhatsApp BOM BIM CAKE</a>.';
    }

    agregarMensaje(pregunta, "user");
    agregarMensaje(respuesta, "bot");
  }

  function enviarMensaje() {
    const input = document.getElementById("mensajeUsuario");
    const mensaje = input.value.trim();

    if (mensaje === "") {
      return;
    }

    agregarMensaje(mensaje, "user");

    let texto = mensaje.toLowerCase();
    let respuesta = "";

    if (texto.includes("hola") || texto.includes("buenas")) {
      respuesta = "¡Hola! 🍰 Bienvenido a BOM BIM CAKE. Puedo ayudarte con productos, sabores, horarios o pedidos.";
    } 
    else if (texto.includes("pastel") || texto.includes("producto") || texto.includes("cupcake")) {
      respuesta = "Tenemos pasteles, cupcakes y postres personalizados. ¿Buscas algo para cumpleaños, regalo o evento?";
    } 
    else if (texto.includes("sabor") || texto.includes("chocolate") || texto.includes("fresa")) {
      respuesta = "Tenemos sabores como chocolate, vainilla, fresa, tres leches y red velvet.";
    } 
    else if (texto.includes("precio") || texto.includes("costo") || texto.includes("cuánto")) {
      respuesta = "Los precios dependen del tamaño, sabor y decoración. Para darte un precio exacto, dinos qué postre necesitas.";
    } 
    else if (texto.includes("horario") || texto.includes("abren") || texto.includes("cierran")) {
      respuesta = "Atendemos de lunes a sábado de 10:00 a.m. a 7:00 p.m.";
    } 
    else if (texto.includes("pedido") || texto.includes("ordenar") || texto.includes("comprar")) {
      respuesta = 'Claro 🍓 Para hacer tu pedido, dinos: producto, sabor, tamaño, fecha de entrega y decoración. También puedes escribirnos por WhatsApp: <a href="https://wa.me/2295215941" target="_blank">hacer pedido</a>.';
    } 
    else if (texto.includes("contacto") || texto.includes("whatsapp") || texto.includes("teléfono")) {
      respuesta = 'Puedes escribirnos por WhatsApp aquí: <a href="https://wa.me/2295215941" target="_blank">contactar por WhatsApp</a>.';
    } 
    else {
      respuesta = "Gracias por tu mensaje 💕 Puedo ayudarte con productos, sabores, horarios, precios o pedidos.";
    }

    setTimeout(() => {
      agregarMensaje(respuesta, "bot");
    }, 500);

    input.value = "";
  }

  function detectarEnter(event) {
    if (event.key === "Enter") {
      enviarMensaje();
    }
  }

 




  
