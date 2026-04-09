// CONFIGURACIÓN: Reemplaza con tu número real de Chile
const WHATSAPP_NUMBER = "+5804244356003"; 

// 1. Enlace para el botón flotante general
const mainWsp = document.getElementById('btnWhatsapp');
mainWsp.href = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=Hola Camacaro Bakery! Me gustaría consultar por sus productos artesanal.`;

// 2. Pedidos específicos para cada torta/dona
const botones = document.querySelectorAll('.btn-pedir');

botones.forEach(btn => {
    btn.addEventListener('click', () => {
        const tarjeta = btn.closest('.producto-card');
        const nombre = tarjeta.getAttribute('data-nombre');
        const precio = tarjeta.getAttribute('data-precio');
        
        const mensaje = `¡Hola! Me gustaría encargar el siguiente producto:
🎂 *${nombre}*
💰 *Precio:* ${precio}
¿Tienen disponibilidad?`;
        
        const urlFinal = `https://api.whatsapp.com/send?phone=${+5804244356003}&text=${encodeURIComponent(mensaje)}`;
        
        window.open(urlFinal, '_blank');
    });
});

console.log("Camacaro Bakery: Sitio Delicado Cargado.");
// Función para cerrar el banner
function cerrarBanner() {
    const banner = document.getElementById('promoBanner');
    banner.style.display = 'none';
}