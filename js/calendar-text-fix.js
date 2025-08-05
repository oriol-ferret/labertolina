document.addEventListener('DOMContentLoaded', function() {
    const targetNode = document.getElementById('zhcal-root');

    if (targetNode) {
        const monthTranslations = {
            'Enero': 'Gener',
            'Febrero': 'Febrer',
            'Marzo': 'Març',
            'Abril': 'Abril',
            'Mayo': 'Maig',
            'Junio': 'Juny',
            'Julio': 'Juliol',
            'Agosto': 'Agost',
            'Septiembre': 'Setembre',
            'Octubre': 'Octubre',
            'Noviembre': 'Novembre',
            'Diciembre': 'Desembre'
        };

        const dayAbbrTranslations = {
            'Lu': 'Dl',
            'Ma': 'Dt',
            'Mi': 'Dc',
            'Ju': 'Dj',
            'Vi': 'Dv',
            'Sa': 'Ds',
            'So': 'Dg'
        };

        const dayFullTranslations = {
            'Lunes': 'Dilluns',
            'Martes': 'Dimarts',
            'Miércoles': 'Dimecres',
            'Jueves': 'Dijous',
            'Viernes': 'Divendres',
            'Sábado': 'Dissabte',
            'Domingo': 'Diumenge'
        };

        const translateContent = () => {
            // Translate "Ocupado" to "Ocupat"
            const legendSpans = document.querySelectorAll('#zhcal-root span:not(.translated-legend)');
            legendSpans.forEach(span => {
                let translated = false;
                for (const node of span.childNodes) {
                    if (node.nodeType === Node.TEXT_NODE && node.textContent.includes('Ocupado')) {
                        node.textContent = node.textContent.replace('Ocupado', 'Ocupat');
                        translated = true;
                    }
                }
                if (translated) {
                    span.classList.add('translated-legend');
                }
            });

            // Translate month names
            const monthHeaders = document.querySelectorAll('#zhcal-root th.zhcal_month:not(.translated-month)');
            monthHeaders.forEach(header => {
                const currentText = header.textContent;
                for (const spanishMonth in monthTranslations) {
                    if (currentText.includes(spanishMonth)) {
                        const catalanMonth = monthTranslations[spanishMonth];
                        header.textContent = currentText.replace(spanishMonth, catalanMonth);
                        header.classList.add('translated-month');
                        break;
                    }
                }
            });

            // Translate day names
            const dayHeaders = document.querySelectorAll('tr.zhcal_month_days th:not(.translated-day)');
            dayHeaders.forEach(header => {
                const srOnlySpan = header.querySelector('span.sr-only');
                if (srOnlySpan) {
                    const fullDaySpanish = srOnlySpan.textContent;
                    if (dayFullTranslations[fullDaySpanish]) {
                        srOnlySpan.textContent = dayFullTranslations[fullDaySpanish];
                        for (const node of header.childNodes) {
                            if (node.nodeType === Node.TEXT_NODE) {
                                const abbrSpanish = node.textContent.trim();
                                if (dayAbbrTranslations[abbrSpanish]) {
                                    node.textContent = ' ' + dayAbbrTranslations[abbrSpanish];
                                    header.classList.add('translated-day');
                                    break;
                                }
                            }
                        }
                    }
                }
            });
        };

        const observer = new MutationObserver(function(mutationsList, observer) {
            translateContent();
        });

        const config = { childList: true, subtree: true };
        observer.observe(targetNode, config);
        
        translateContent();
    }
});
