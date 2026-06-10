document.addEventListener('DOMContentLoaded', () => {
    // Configuración del número de WhatsApp
    const phoneNumber = '5352580793'; // Código de Cuba (53) + Número
    const message = encodeURIComponent('Hola profesora Yitsis, quiero agendar una clase de Pilates. Mi nombre es...');

    // URLs de WhatsApp
    const waLink = `https://wa.me/${phoneNumber}?text=${message}`;

    // Seleccionar el botón principal (CTA) de la página
    const mainCta = document.getElementById('main-cta-btn');

    // Hacer que el botón principal abra WhatsApp
    if (mainCta) {
        mainCta.addEventListener('click', () => {
            window.open(waLink, '_blank');
        });
    }

    // El botón flotante ya tiene el href en HTML, pero por si acaso mantenemos la referencia dinámica
    const floatButton = document.querySelector('.whatsapp-float');
    if (floatButton && floatButton.getAttribute('href') !== waLink) {
        // Normalmente el href ya viene puesto en el HTML, pero aseguramos consistencia
        // Si alguien quiere cambiar el número solo en el JS, actualizamos aquí.
        floatButton.setAttribute('href', waLink);
    }
});