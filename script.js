document.addEventListener('DOMContentLoaded', () => {
    // **************************************************
    // 1. CONFIGURACIÓN DE LA CONTRASEÑA
    // **************************************************
    const SECRET_PASSWORD = 'PEDRO';
    
    const passwordGate = document.getElementById('password-gate');
    const passwordInput = document.getElementById('password-input');
    const unlockButton = document.getElementById('unlock-button');
    const errorMessage = document.getElementById('error-message');

    const checkPassword = () => {
        const enteredPassword = passwordInput.value.trim().toUpperCase();
        
        if (enteredPassword === SECRET_PASSWORD) {
            passwordGate.classList.add('fade-out');
            
            setTimeout(() => {
                passwordGate.classList.add('hidden');
            }, 1000);

            // Al acertar la clave, se desbloquean los días según la fecha actual
            initializeCalendar(false); 
            
        } else {
            errorMessage.classList.remove('hidden');
            setTimeout(() => {
                errorMessage.classList.add('hidden');
                passwordInput.value = '';
            }, 3000);
        }
    };
    
    unlockButton.addEventListener('click', checkPassword);
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });

    // **************************************************
    // 2. LÓGICA DEL CALENDARIO (Día a día desde el 25 de Dic)
    // **************************************************
    const initializeCalendar = (forceOpenAll = false) => {
        const days = document.querySelectorAll('.day');
        let calendarDayToOpen = 0; 
        
        if (forceOpenAll) {
             calendarDayToOpen = 24;
        } else {
            const today = new Date();
            const currentMonth = today.getMonth(); // 11 es Diciembre
            const currentRealDay = today.getDate();

            // Lógica: Empezar el 25 de diciembre como "Día 1"
            if (currentMonth === 11) { 
                if (currentRealDay >= 25) {
                    calendarDayToOpen = currentRealDay - 24; // 25 dic = día 1, 26 dic = día 2...
                }
            } else if (currentMonth === 0) { 
                // En enero, sumamos los 7 días de diciembre (del 25 al 31)
                calendarDayToOpen = 7 + currentRealDay; 
            }

            // No permitir que pase de 24
            if (calendarDayToOpen > 24) {
                calendarDayToOpen = 24;
            }
        }
        
        days.forEach(day => {
            const dayNumber = parseInt(day.getAttribute('data-day'));
            const coverUrl = day.getAttribute('data-cover-url');
            const qrUrl = day.getAttribute('data-qr-url');
            
            if (coverUrl) {
                day.style.backgroundImage = `url('${coverUrl}')`;
            }

            // Bloquear días futuros
            if (dayNumber > calendarDayToOpen) {
                day.classList.add('future');
            } else {
                day.classList.remove('future');
            }

            day.addEventListener('click', () => {
                if (day.classList.contains('future')) {
                    alert('¡Aún no es este día! La magia se revelará pronto. ⏳');
                    return; 
                }
                if (day.classList.contains('revealed')) {
                    return;
                }

                day.classList.add('revealed');
                const contentBox = day.querySelector('.content-box');
                
                if (qrUrl) {
                    contentBox.innerHTML = `<img src="${qrUrl}" alt="Código QR del día ${dayNumber}">`;
                }
            });
        });
    };
    
    // Inicialización por defecto (todo bloqueado hasta poner la clave)
    initializeCalendar(false);
});