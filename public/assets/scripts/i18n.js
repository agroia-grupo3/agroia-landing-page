// AgroIA - Internationalization (i18n) and display preferences.
// Supported languages: Spanish (es, default), English (en) and Quechua (qu).
// Static text uses data-i18n / data-i18n-html / data-i18n-attr attributes; scripts call i18n.t(key, params).
// A key missing in a language falls back to Spanish.
(function () {
  "use strict";

  const LANGUAGE_STORAGE_KEY = "agroia.language";
  const LARGE_TEXT_STORAGE_KEY = "agroia.largeText";
  const DEFAULT_LANGUAGE = "es";
  const SUPPORTED_LANGUAGES = ["es", "en", "qu"];
  // Quechua has no reliable Intl locale in every browser, so dates use the Peruvian Spanish format.
  const LOCALES = { es: "es-PE", en: "en-US", qu: "es-PE" };

  const dictionaries = {
    es: {
      meta: {
        home: {
          title: "AgroIA | Detecta a tiempo las plagas de tu cultivo, sin internet",
          description: "AgroIA ayuda a productores y cooperativas de café y cacao a detectar plagas con el celular, incluso sin internet."
        },
        demo: {
          title: "Demo interactiva | AgroIA",
          description: "Prueba en el navegador el flujo principal de AgroIA: diagnóstico simulado, historial, alertas, tratamiento y panel de cooperativa."
        }
      },
      a11y: { skipToContent: "Saltar al contenido" },
      prefs: { label: "Preferencias de idioma y de texto", largeText: "Texto grande" },
      nav: {
        label: "Principal", menu: "Menú", howItWorks: "Cómo funciona", detection: "Qué detecta", useCases: "Casos de uso",
        plans: "Planes", faq: "Preguntas", interactiveDemo: "Demo interactiva", requestDemo: "Solicitar demostración"
      },
      common: { all: "Todas", crop: "Cultivo", pest: "Patología", pestShort: "Plaga", season: "Campaña" },
      crops: { cocoa: "Cacao", coffee: "Café" },
      pests: { frostyPodRot: "Moniliasis", blackPod: "Mazorca negra", coffeeRust: "Roya del café", inconclusive: "Inconcluso", none: "Ninguna" },
      plots: { plot1: "Parcela 1 · Lote 2", plot2: "Parcela 2 · Lote 1", plot3: "Parcela 3 · Lote 4" },
      severity: { critical: "Crítica", moderate: "Moderada", mild: "Leve", healthy: "Saludable", inconclusive: "Inconcluso" },
      home: {
        hero: {
          eyebrow: "Café y cacao · San Martín",
          title: "Detecta a tiempo las plagas de tu cultivo, sin internet",
          text: "Fotografía la hoja o el fruto y AgroIA te dice qué tiene y qué hacer, en tu celular. Pensado para cooperativas y productores de cacao y café.",
          requestDemo: "Solicitar demostración", seeHow: "Ver cómo funciona", tryDemo: "Probar la demo",
          imageAlt: "Mazorca de cacao con polvo blanco de moniliasis"
        },
        how: {
          eyebrow: "Cómo funciona", title: "Tres pasos, sin conexión a internet",
          step1Title: "Toma la foto", step1Text: "Fotografía la hoja o el fruto con tu celular.",
          step2Title: "Analiza en tu celular", step2Text: "El análisis corre en el teléfono. No necesita internet.",
          step3Title: "Avisa a tu cooperativa", step3Text: "Si el caso es serio, la alerta se envía a tu cooperativa y a tu técnico apenas haya señal."
        },
        benefits: {
          eyebrow: "Beneficios", title: "Funciona sin internet y a pleno sol",
          offlineTitle: "Sin internet", offlineText: "El diagnóstico no depende de la señal.",
          fastTitle: "Resultado en segundos", fastText: "Sabes qué tiene tu planta al instante.",
          historyTitle: "Historial para certificaciones", historyText: "Cada inspección queda registrada.",
          alertsTitle: "Alertas a tiempo", alertsText: "Tu cooperativa actúa antes de que se pierda la cosecha."
        },
        detection: {
          eyebrow: "Qué detecta", title: "Las plagas que más pérdidas causan",
          frostyAlt: "Mazorca de cacao cubierta de polvo blanco por moniliasis",
          frostyText: "Polvo blanco sobre la mazorca de cacao. Avanza rápido si no se retira a tiempo.",
          blackPodAlt: "Mazorca de cacao con manchas oscuras de mazorca negra",
          blackPodText: "Manchas oscuras que se extienden por el fruto del cacao.",
          rustAlt: "Hoja de café con polvo anaranjado de roya",
          rustText: "Polvo anaranjado en el envés de la hoja del cafeto.",
          credits: "Fotografías de Wikimedia Commons (Scot Nelson, CC0; Smartse, CC BY-SA 3.0)."
        },
        useCases: {
          eyebrow: "Casos de uso", title: "Pensado para el campo de San Martín",
          farmerTitle: "Productor", farmerText: "Revisa su parcela, sabe qué hacer y guarda lo que aplicó, aunque no tenga señal.",
          technicianTitle: "Técnico de campo", technicianText: "Registra inspecciones sin libreta; el reporte llega a la cooperativa cuando recupera la señal.",
          quote: "“Me parece una herramienta muy práctica porque en el campo no tenemos internet y nos ayudaría a no perder tiempo esperando que llegue el técnico para curar las plantas.”",
          quoteAuthor: "productor de cacao (10 ha), Ledoy, Mariscal Cáceres, San Martín"
        },
        plans: {
          eyebrow: "Planes", title: "Un plan para cada necesidad", subtitle: "Elige según el tamaño de tu organización.",
          farmerName: "Plan Productor", farmerPrice: "Gratis", farmerNote: "Suscripción para productores",
          farmerFeature1: "Diagnóstico sin conexión", farmerFeature2: "Historial de tus parcelas", farmerFeature3: "Alertas a tu cooperativa",
          coopName: "Plan Cooperativa", coopPrice: "Negociable", coopNote: "Precio según el tamaño de la cooperativa",
          coopFeature1: "Todo lo del Plan Productor", coopFeature2: "Panel de socios y reportes", coopFeature3: "Mapa de calor del territorio",
          contactSales: "Contactar ventas"
        },
        datasheet: {
          title: "Ficha técnica de AgroIA (PDF)", text: "Características del producto para compartir con tu directiva.",
          download: "Descargar ficha técnica"
        },
        faq: {
          eyebrow: "Preguntas frecuentes", title: "Resolvamos tus dudas",
          q1: "¿Funciona sin internet?", a1: "Sí. El análisis se hace en tu celular. La señal solo se usa para enviar las alertas y sincronizar el historial.",
          q2: "¿Quién ve mis fotos?", a2: "Las fotos se quedan en tu celular. A la cooperativa solo se envía el resultado de las alertas que tú configuras.",
          q3: "¿Cuánto cuesta?", a3: "Hay un plan gratuito para productores y una licencia para cooperativas con precio negociable según su tamaño. Pide una demostración y te enviamos la propuesta.",
          q4: "¿Reemplaza al técnico?", a4: "No. AgroIA orienta y avisa a tiempo, pero la dosis y el tratamiento se confirman con tu técnico de campo.",
          q5: "¿Está disponible en otros idiomas?", a5: "Sí. Esta página está en español, inglés y quechua; elige el idioma con los botones ES, EN y QU de la parte superior. El botón A+ agranda el texto."
        },
        demoForm: {
          title: "Solicita una demostración", requiredHint: "Los campos con * son obligatorios.",
          fullName: "Nombre completo *", fullNamePlaceholder: "Ej.: Carlos Mendoza Ruiz",
          cooperative: "Cooperativa *", cooperativePlaceholder: "Nombre de tu cooperativa",
          email: "Correo electrónico *", emailPlaceholder: "nombre@correo.com",
          phone: "Teléfono", phonePlaceholder: "9 dígitos",
          submit: "Enviar solicitud",
          success: "Solicitud enviada. Nuestro equipo te escribirá para coordinar la demostración.",
          errorFullName: "Escribe tu nombre completo.",
          errorCooperative: "Escribe el nombre de tu cooperativa.",
          errorEmail: "Escribe un correo válido, por ejemplo nombre@correo.com.",
          errorPhone: "El teléfono debe tener 9 dígitos."
        },
        newsletter: {
          title: "Recibe novedades de AgroIA", email: "Correo electrónico *", submit: "Suscribirme",
          success: "¡Listo! Te avisaremos de las novedades."
        }
      },
      cta: { title: "¿Quieres ver AgroIA en tu cooperativa?", button: "Solicitar demostración" },
      footer: {
        tagline: "Sistema móvil offline-first para café y cacao",
        course: "© 2026 AgroIA · UPC · IHC y Tecnologías Móviles",
        demoNote: "Demo simulada: los datos son de ejemplo y no se envían a ningún servidor."
      },
      demo: {
        modulesLabel: "Módulos de la demostración",
        intro: {
          title: "Prueba AgroIA como si estuvieras en la parcela",
          text: "Toma una foto de muestra, analízala, guarda el diagnóstico, revisa las alertas y registra el tratamiento. Todo ocurre en tu navegador: el análisis es una <strong>simulación</strong> y los datos se borran al recargar la página."
        },
        connection: {
          caption: "Estado del celular de la demo", offline: "Sin conexión", online: "Con conexión",
          queueEmpty: "Sin envíos pendientes.",
          queueOne: "1 alerta en cola, se enviará al volver la señal.",
          queueMany: "{count} alertas en cola, se enviarán al volver la señal.",
          backOnlineSent: "Volvió la señal: se enviaron {count} alerta(s) a tu cooperativa y a tu técnico.",
          backOnline: "Volvió la señal.",
          wentOffline: "Sin conexión: AgroIA sigue funcionando en el celular."
        },
        tabs: { diagnosis: "1. Escanear", history: "2. Historial", alerts: "3. Alertas y mapa", treatment: "4. Tratamiento", cooperative: "5. Cooperativa" },
        steps: { label: "Pasos del diagnóstico", crop: "1 Cultivo", camera: "2 Cámara", photo: "3 Foto", analysis: "4 Análisis", result: "5 Resultado" },
        crop: { question: "¿Qué cultivo vas a revisar?", hint: "El análisis usa el modelo del cultivo que elijas.", selected: "Cultivo: {crop}" },
        camera: {
          title: "Permiso de la cámara",
          text: "AgroIA usa la cámara solo para fotografiar hojas y frutos. La imagen se queda en tu celular.",
          allow: "Permitir cámara", deny: "Ahora no",
          notEnabled: "La cámara aún no está habilitada.",
          enabled: "Cámara habilitada. Ya puedes tomar una foto de muestra.",
          denied: "Sin permiso de cámara. Aún puedes subir una foto de tu galería."
        },
        photo: {
          title: "Toma o elige una foto",
          text: "Elige una foto de muestra o sube la tuya. Las muestras 4 y 5 tienen defectos a propósito para ver las indicaciones.",
          samplesLabel: "Fotos de muestra", upload: "O sube una foto de tu equipo",
          guideLabel: "Indicaciones para una buena foto",
          guideFraming: "Encuadre: la hoja o la mazorca llena el recuadro.",
          guideFocus: "Enfoque: la imagen está nítida.",
          guideLight: "Luz: sin sombra fuerte ni brillo directo.",
          allowCameraFirst: "Primero permite la cámara, o sube una foto de tu equipo.",
          notAnImage: "El archivo no es una imagen. Elige una foto.",
          blurry: "La foto salió movida. Sostén el celular con las dos manos, toca la pantalla para enfocar y repite la foto.",
          tooDark: "Hay muy poca luz. Colócate donde dé la luz del día, sin sombra sobre la hoja, y repite la foto.",
          cropMismatch: "Esta foto parece de {photoCrop} pero elegiste {selectedCrop}. Cambia el cultivo o toma otra foto.",
          sampleAlt: "Foto de muestra: {name}", uploadedAlt: "Foto subida por la persona usuaria", ownPhoto: "Foto propia"
        },
        samples: { frostyPodRot: "Moniliasis", blackPod: "Mazorca negra", coffeeRust: "Roya del café", blurry: "Foto movida", dark: "Foto en sombra", doubtful: "Hoja dudosa" },
        viewer: {
          title: "Visor", empty: "Elige una foto para verla aquí.",
          analyze: "Analizar en el celular", retake: "Repetir foto",
          analyzing: "Analizando en el celular… {percent} %",
          simulationNote: "Simulación: el resultado depende de la foto elegida. No usa internet."
        },
        result: {
          title: "Resultado del diagnóstico",
          inconclusiveChip: "? Resultado inconcluso",
          inconclusiveTitle: "No se puede confirmar la plaga",
          inconclusiveText: "La confianza es baja. Repite la foto con mejor luz o consulta a tu técnico de campo antes de actuar.",
          severityChip: "Severidad {severity}",
          adviceCritical: "Atiende hoy. Está avanzando y puede contagiar a otras plantas.",
          adviceModerate: "Atiende esta semana. Revisa las plantas cercanas.",
          adviceMild: "Vigila cada semana. Aplica manejo integrado.",
          confidenceQuestion: "¿Qué tan seguro es este resultado?",
          confidence: "Confianza: {percent} %",
          confidenceLow: " (menor al 60 %: resultado inconcluso).",
          confidenceHigh: " (alta).", confidenceMedium: " (media).",
          gps: "Asociar mi ubicación (GPS)",
          gpsOn: "Ubicación de ejemplo asociada al diagnóstico (-6.5100, -76.3700).",
          gpsOff: "Sin GPS: el diagnóstico se guardará sin coordenadas. Puedes continuar con tu trabajo.",
          plot: "Parcela", save: "Guardar en el historial", whatNow: "¿Qué hacer ahora?", listen: "Escuchar",
          alreadySaved: "Este diagnóstico ya está en el historial.",
          savedSynced: "Guardado en el historial del celular y sincronizado.",
          savedPending: "Guardado en el historial del celular (pendiente de sincronizar).",
          alertSent: " Se avisó a tu cooperativa y a tu técnico.",
          alertQueued: " La alerta quedó en cola hasta que haya señal.",
          savedToast: "Diagnóstico guardado",
          speechUnsupported: "Tu navegador no puede leer en voz alta."
        },
        history: {
          filterTitle: "Filtrar inspecciones", order: "Orden", newestFirst: "Más recientes primero", oldestFirst: "Más antiguas primero",
          listLabel: "Inspecciones guardadas",
          emptyNone: "Aún no hay inspecciones. Haz un diagnóstico y guárdalo.",
          emptyFiltered: "Ninguna inspección coincide con los filtros.",
          synced: "Sincronizada", pending: "Pendiente",
          detailTitle: "Detalle de la inspección",
          detailEmpty: "Elige una inspección de la lista para ver su imagen y sus datos.",
          photoAlt: "Foto de la inspección del {date}",
          date: "Fecha", severity: "Severidad", confidence: "Confianza", location: "Ubicación",
          noGps: "Sin GPS", sampleCoordinates: "Coordenadas de ejemplo ({x}, {y})",
          notes: "Notas de la inspección", exampleNote: "Inspección de ejemplo.",
          notesEditable: "Puedes corregir la nota hasta que la inspección se sincronice.",
          notesLocked: "Ya se sincronizó: la nota no se puede editar.",
          saveNote: "Guardar nota", noteSaved: "Nota guardada",
          controlActions: "Acciones de control", noActions: "Aún no registraste acciones.",
          appliedAction: "Acción aplicada", appliedActionPlaceholder: "Ej.: Retiré las mazorcas enfermas",
          logAction: "Registrar acción", actionError: "Describe la acción en pocas palabras.",
          actionLogged: "Acción registrada en la inspección",
          statusDone: "Realizado", statusPending: "Pendiente",
          sync: "Sincronización", syncNow: "Sincronizar ahora",
          syncNone: "Sin expedientes pendientes.",
          syncPendingCount: "{count} expediente(s) pendiente(s) de sincronizar.",
          syncOffline: "Sin conexión: los expedientes se sincronizarán cuando recuperes la señal.",
          syncNoSignal: "Aún no hay señal", syncNothing: "No había nada pendiente",
          syncDone: "{count} expediente(s) sincronizado(s) con la cooperativa"
        },
        alerts: {
          whenTitle: "Cuándo avisar",
          whenText: "Tu cooperativa y tu técnico reciben un aviso cuando un diagnóstico llega a este nivel o a uno mayor.",
          minSeverity: "Severidad mínima", minConfidence: "Confianza mínima:",
          thresholdSaved: "Umbral guardado: se avisa desde severidad {severity} con confianza de {percent} % o más.",
          title: "Alertas", sort: "Ordenar", byRisk: "Por riesgo", byDate: "Por fecha", listLabel: "Alertas activas",
          empty: "No hay alertas. Guarda un diagnóstico que supere el umbral.",
          sent: "Enviada", queued: "En cola",
          detailTitle: "Detalle de la alerta", detailEmpty: "Elige una alerta para ver su detalle.",
          onMap: "En el mapa ({x}, {y})", action: "Acción", sendStatus: "Estado de envío",
          reinspection: "Reinspección programada", notScheduled: "Sin programar",
          actionCritical: "Atender hoy y avisar al técnico.",
          actionModerate: "Atender esta semana y reinspeccionar.",
          actionMild: "Vigilar y aplicar manejo integrado.",
          schedule: "Programar reinspección",
          dateRequired: "Elige una fecha para la reinspección.",
          datePast: "La fecha no puede ser anterior a hoy.",
          scheduled: "Reinspección programada para el {date}. Quedó en tu agenda.",
          evolutionTitle: "Evolución del foco", evolutionLabel: "Evolución de la incidencia",
          evolutionSingle: "Solo hay una inspección: se necesitan dos para ver la evolución.",
          evolutionWorse: "El problema avanza: la severidad subió respecto a la inspección anterior.",
          evolutionSame: "El problema se estabiliza: la severidad no cambió.",
          evolutionBetter: "El problema retrocede: la severidad bajó.",
          evolutionBar: "{date}: severidad {severity}"
        },
        map: {
          title: "Mapa de la parcela", modeLabel: "Tipo de mapa", pins: "Focos", heat: "Mapa de calor",
          label: "Mapa de la parcela con los focos detectados", boundary: "Límite de la parcela",
          legendPins: "Cada pin es una inspección con coordenadas. Pulsa un pin para ver su alerta.",
          legendHeat: "El mapa de calor marca las zonas con más casos y mayor severidad.",
          pinLabel: "Foco de {pest}, severidad {severity}",
          noAlert: "Este foco no tiene alerta: no superó el umbral."
        },
        treatment: {
          title: "Tratamiento recomendado", diagnosis: "Diagnóstico",
          empty: "Guarda un diagnóstico para ver su tratamiento.",
          priorityHigh: "Prioridad alta: actúa hoy y avisa a tu técnico.",
          priorityMedium: "Prioridad media: actúa esta semana.",
          priorityLow: "Prioridad baja: vigila y aplica manejo integrado.",
          recommendation: "Recomendación",
          ipmTitle: "Manejo integrado para casos leves.",
          ipmSuffix: "Así reduces el uso innecesario de agroquímicos.",
          stepByStep: "Guía paso a paso", dosage: "Dosificación y equipo de protección",
          warningsTitle: "Advertencias de seguridad",
          logTitle: "Registrar la acción", whatDidYouDo: "¿Qué hiciste?",
          actionPlaceholder: "Ej.: Apliqué el fungicida en las plantas del borde",
          actionError: "Cuenta qué hiciste para dejar evidencia.",
          defaultActionText: "Tratamiento recomendado por AgroIA",
          markPending: "Marcar como pendiente",
          pendingSaved: "Marcado como pendiente. Te recordaremos mañana en tu agenda.",
          doneSaved: "Acción registrada con fecha de hoy.",
          statusTitle: "Estado del tratamiento", noTreatment: "Aún no registraste el tratamiento.",
          supportTitle: "¿Necesitas apoyo técnico?",
          supportCritical: "El caso es crítico: te recomendamos pedir apoyo técnico antes de aplicar.",
          supportDefault: "Si no estás seguro, pide orientación antes de aplicar.",
          requestSupport: "Solicitar apoyo técnico",
          plans: {
            frostyPodRot: {
              recommendation: "Retira y entierra las mazorcas con polvo blanco antes de que esporulen y aplica un fungicida a base de cobre si el técnico lo confirma.",
              ipm: "Con pocas mazorcas afectadas basta con retirarlas cada semana, podar para que circule el aire y mantener limpio el cultivo.",
              steps: ["Revisa la parcela y marca las mazorcas con polvo blanco o manchas.", "Córtalas con tijera limpia y entiérralas lejos del cultivo.", "Poda ramas bajas para que entre aire y luz.", "Si el técnico lo confirma, prepara y aplica el fungicida a base de cobre.", "Registra la acción en AgroIA y vuelve a revisar en 7 días."]
            },
            blackPod: {
              recommendation: "Retira las mazorcas con manchas oscuras, mejora el drenaje y aplica fungicida a base de cobre en la zona afectada si el técnico lo confirma.",
              ipm: "En casos leves retira las mazorcas, mejora la ventilación y evita el exceso de sombra y de humedad.",
              steps: ["Identifica las mazorcas con manchas oscuras que avanzan.", "Retíralas y entiérralas o sácalas del lote.", "Despeja el suelo y mejora el drenaje cerca del tronco.", "Si el técnico lo confirma, aplica el fungicida a base de cobre.", "Registra la acción y repite la inspección en 7 días."]
            },
            coffeeRust: {
              recommendation: "Retira las hojas muy afectadas, regula la sombra y planifica una aplicación de fungicida a base de cobre antes de la época de lluvias.",
              ipm: "Con pocas hojas afectadas conviene regular la sombra, nutrir la planta y vigilar cada semana antes de aplicar productos.",
              steps: ["Revisa el envés de las hojas con polvo anaranjado.", "Retira las hojas muy afectadas y deséchalas fuera del lote.", "Regula la sombra para bajar la humedad.", "Si el técnico lo confirma, aplica el fungicida a base de cobre.", "Registra la acción y vuelve a revisar en 7 días."]
            }
          },
          dosageItems: [
            "Producto: fungicida a base de cobre autorizado para tu cultivo. Sigue la dosis de la etiqueta.",
            "Valor de ejemplo de la demostración: 2 g de producto por litro de agua. Confírmalo con tu técnico.",
            "Equipo de protección: guantes, mascarilla, lentes y ropa de manga larga.",
            "Aplica en las horas frescas del día y sin viento."
          ],
          warningItems: [
            "No apliques si va a llover en las próximas horas.",
            "No comas ni bebas durante la aplicación y lávate las manos al terminar.",
            "Guarda el producto fuera del alcance de niños y lejos de fuentes de agua."
          ]
        },
        chat: {
          logLabel: "Conversación con el técnico", inputLabel: "Mensaje para el técnico",
          placeholder: "Escribe tu mensaje", send: "Enviar",
          note: "Chat simulado en memoria: se borra al recargar.",
          you: "Tú", technician: "Técnico de campo",
          greeting: "Hola, soy el técnico de campo de tu cooperativa. Cuéntame qué ves en la parcela.",
          replyDosage: "Antes de aplicar, confirma la dosis en la etiqueta y usa guantes y mascarilla. ¿Puedes enviarme otra foto de la zona afectada?",
          replyUrgent: "Entendido, lo veo como prioridad. Voy a coordinar una visita a tu parcela.",
          replyDefault: "Recibido. Revisaré tu diagnóstico y te escribo en unos minutos.",
          queuedOffline: "Sin conexión: el mensaje se enviará cuando recuperes la señal."
        },
        coop: {
          kpisLabel: "Indicadores de la cooperativa",
          activeMembers: "Socios activos", monitoredPlots: "Parcelas monitoreadas",
          receivedAlerts: "Alertas recibidas en la demo", criticalMembers: "Socios con casos críticos",
          reportTitle: "Reporte consolidado",
          tableCaption: "Socios de la cooperativa y su estado fitosanitario",
          member: "Socio", mainPest: "Plaga principal", cases: "Casos", status: "Estado",
          memberName: "Socio {code} · {place}",
          plotItem: "Parcela {name} · {hectares} ha · {crop}",
          noMatch: "Ningún socio coincide con los filtros.",
          summary: "{crop} · campaña {season} · {cases} caso(s) de {pest}.",
          export: "Exportar reporte (CSV)",
          exported: "Reporte exportado: {count} fila(s).",
          csvHeader: "Socio,Cultivo,Campaña,Plaga,Casos,Severidad",
          csvFileName: "reporte-agroia.csv"
        }
      }
    },

    en: {
      meta: {
        home: {
          title: "AgroIA | Detect crop pests early, without internet",
          description: "AgroIA helps coffee and cocoa farmers and cooperatives detect pests with a phone, even without internet."
        },
        demo: {
          title: "Interactive demo | AgroIA",
          description: "Try AgroIA's main flow in your browser: simulated diagnosis, history, alerts, treatment and cooperative dashboard."
        }
      },
      a11y: { skipToContent: "Skip to content" },
      prefs: { label: "Language and text preferences", largeText: "Large text" },
      nav: {
        label: "Main", menu: "Menu", howItWorks: "How it works", detection: "What it detects", useCases: "Use cases",
        plans: "Plans", faq: "FAQ", interactiveDemo: "Interactive demo", requestDemo: "Request a demo"
      },
      common: { all: "All", crop: "Crop", pest: "Disease", pestShort: "Pest", season: "Season" },
      crops: { cocoa: "Cocoa", coffee: "Coffee" },
      pests: { frostyPodRot: "Frosty pod rot", blackPod: "Black pod rot", coffeeRust: "Coffee leaf rust", inconclusive: "Inconclusive", none: "None" },
      plots: { plot1: "Plot 1 · Lot 2", plot2: "Plot 2 · Lot 1", plot3: "Plot 3 · Lot 4" },
      severity: { critical: "Critical", moderate: "Moderate", mild: "Mild", healthy: "Healthy", inconclusive: "Inconclusive" },
      home: {
        hero: {
          eyebrow: "Coffee and cocoa · San Martín, Peru",
          title: "Detect crop pests early, without internet",
          text: "Take a photo of the leaf or the fruit and AgroIA tells you what it has and what to do, right on your phone. Built for cocoa and coffee cooperatives and farmers.",
          requestDemo: "Request a demo", seeHow: "See how it works", tryDemo: "Try the demo",
          imageAlt: "Cocoa pod with the white powder of frosty pod rot"
        },
        how: {
          eyebrow: "How it works", title: "Three steps, no internet connection",
          step1Title: "Take the photo", step1Text: "Photograph the leaf or the fruit with your phone.",
          step2Title: "Analyze on your phone", step2Text: "The analysis runs on the phone. No internet needed.",
          step3Title: "Notify your cooperative", step3Text: "If the case is serious, the alert is sent to your cooperative and your technician as soon as there is signal."
        },
        benefits: {
          eyebrow: "Benefits", title: "Works offline and in full sunlight",
          offlineTitle: "No internet", offlineText: "The diagnosis does not depend on signal.",
          fastTitle: "Results in seconds", fastText: "Know right away what your plant has.",
          historyTitle: "History for certifications", historyText: "Every inspection is recorded.",
          alertsTitle: "Timely alerts", alertsText: "Your cooperative acts before the harvest is lost."
        },
        detection: {
          eyebrow: "What it detects", title: "The pests that cause the most losses",
          frostyAlt: "Cocoa pod covered in white powder caused by frosty pod rot",
          frostyText: "White powder on the cocoa pod. It spreads fast if the pod is not removed in time.",
          blackPodAlt: "Cocoa pod with the dark spots of black pod rot",
          blackPodText: "Dark spots that spread across the cocoa fruit.",
          rustAlt: "Coffee leaf with the orange powder of leaf rust",
          rustText: "Orange powder on the underside of the coffee leaf.",
          credits: "Photos from Wikimedia Commons (Scot Nelson, CC0; Smartse, CC BY-SA 3.0)."
        },
        useCases: {
          eyebrow: "Use cases", title: "Designed for the fields of San Martín",
          farmerTitle: "Farmer", farmerText: "Checks the plot, knows what to do and records what was applied, even without signal.",
          technicianTitle: "Field technician", technicianText: "Logs inspections without a notebook; the report reaches the cooperative once signal is back.",
          quote: "“I think it is a very practical tool because we have no internet in the field, and it would help us not to waste time waiting for the technician to come and treat the plants.” (translated from Spanish)",
          quoteAuthor: "cocoa farmer (10 ha), Ledoy, Mariscal Cáceres, San Martín"
        },
        plans: {
          eyebrow: "Plans", title: "A plan for every need", subtitle: "Choose according to the size of your organization.",
          farmerName: "Farmer Plan", farmerPrice: "Free", farmerNote: "Subscription for farmers",
          farmerFeature1: "Offline diagnosis", farmerFeature2: "History of your plots", farmerFeature3: "Alerts to your cooperative",
          coopName: "Cooperative Plan", coopPrice: "Negotiable", coopNote: "Price based on the size of the cooperative",
          coopFeature1: "Everything in the Farmer Plan", coopFeature2: "Member dashboard and reports", coopFeature3: "Regional heat map",
          contactSales: "Contact sales"
        },
        datasheet: {
          title: "AgroIA datasheet (PDF, in Spanish)", text: "Product features to share with your board.",
          download: "Download datasheet"
        },
        faq: {
          eyebrow: "Frequently asked questions", title: "Let's answer your questions",
          q1: "Does it work without internet?", a1: "Yes. The analysis runs on your phone. Signal is only used to send alerts and sync the history.",
          q2: "Who sees my photos?", a2: "Your photos stay on your phone. Only the result of the alerts you configure is sent to the cooperative.",
          q3: "How much does it cost?", a3: "There is a free plan for farmers and a cooperative license with a price negotiated by size. Request a demo and we will send you a proposal.",
          q4: "Does it replace the technician?", a4: "No. AgroIA guides you and warns you in time, but the dose and the treatment are confirmed with your field technician.",
          q5: "Is it available in other languages?", a5: "Yes. This page is available in Spanish, English and Quechua; choose the language with the ES, EN and QU buttons at the top. The A+ button makes the text larger."
        },
        demoForm: {
          title: "Request a demo", requiredHint: "Fields marked with * are required.",
          fullName: "Full name *", fullNamePlaceholder: "e.g. Carlos Mendoza Ruiz",
          cooperative: "Cooperative *", cooperativePlaceholder: "Name of your cooperative",
          email: "Email *", emailPlaceholder: "name@email.com",
          phone: "Phone", phonePlaceholder: "9 digits",
          submit: "Send request",
          success: "Request sent. Our team will write to you to schedule the demo.",
          errorFullName: "Enter your full name.",
          errorCooperative: "Enter the name of your cooperative.",
          errorEmail: "Enter a valid email, for example name@email.com.",
          errorPhone: "The phone number must have 9 digits."
        },
        newsletter: {
          title: "Get AgroIA news", email: "Email *", submit: "Subscribe",
          success: "Done! We will keep you posted."
        }
      },
      cta: { title: "Want to see AgroIA in your cooperative?", button: "Request a demo" },
      footer: {
        tagline: "Offline-first mobile system for coffee and cocoa",
        course: "© 2026 AgroIA · UPC · Human-Computer Interaction and Mobile Technologies",
        demoNote: "Simulated demo: the data are examples and are not sent to any server."
      },
      demo: {
        modulesLabel: "Demo modules",
        intro: {
          title: "Try AgroIA as if you were in the field",
          text: "Take a sample photo, analyze it, save the diagnosis, review the alerts and log the treatment. Everything happens in your browser: the analysis is a <strong>simulation</strong> and the data are cleared when you reload the page."
        },
        connection: {
          caption: "Demo phone status", offline: "Offline", online: "Online",
          queueEmpty: "Nothing waiting to be sent.",
          queueOne: "1 alert queued, it will be sent when signal returns.",
          queueMany: "{count} alerts queued, they will be sent when signal returns.",
          backOnlineSent: "Signal is back: {count} alert(s) sent to your cooperative and your technician.",
          backOnline: "Signal is back.",
          wentOffline: "Offline: AgroIA keeps working on the phone."
        },
        tabs: { diagnosis: "1. Scan", history: "2. History", alerts: "3. Alerts and map", treatment: "4. Treatment", cooperative: "5. Cooperative" },
        steps: { label: "Diagnosis steps", crop: "1 Crop", camera: "2 Camera", photo: "3 Photo", analysis: "4 Analysis", result: "5 Result" },
        crop: { question: "Which crop are you checking?", hint: "The analysis uses the model of the crop you choose.", selected: "Crop: {crop}" },
        camera: {
          title: "Camera permission",
          text: "AgroIA uses the camera only to photograph leaves and fruits. The image stays on your phone.",
          allow: "Allow camera", deny: "Not now",
          notEnabled: "The camera is not enabled yet.",
          enabled: "Camera enabled. You can now take a sample photo.",
          denied: "No camera permission. You can still upload a photo from your gallery."
        },
        photo: {
          title: "Take or choose a photo",
          text: "Choose a sample photo or upload your own. Samples 4 and 5 have defects on purpose so you can see the guidance.",
          samplesLabel: "Sample photos", upload: "Or upload a photo from your device",
          guideLabel: "Tips for a good photo",
          guideFraming: "Framing: the leaf or pod fills the frame.",
          guideFocus: "Focus: the image is sharp.",
          guideLight: "Light: no strong shadow or direct glare.",
          allowCameraFirst: "Allow the camera first, or upload a photo from your device.",
          notAnImage: "The file is not an image. Choose a photo.",
          blurry: "The photo is blurry. Hold the phone with both hands, tap the screen to focus and take the photo again.",
          tooDark: "There is too little light. Move to daylight, with no shadow on the leaf, and take the photo again.",
          cropMismatch: "This photo looks like {photoCrop} but you chose {selectedCrop}. Change the crop or take another photo.",
          sampleAlt: "Sample photo: {name}", uploadedAlt: "Photo uploaded by the user", ownPhoto: "Your photo"
        },
        samples: { frostyPodRot: "Frosty pod rot", blackPod: "Black pod rot", coffeeRust: "Coffee leaf rust", blurry: "Blurry photo", dark: "Photo in shadow", doubtful: "Unclear leaf" },
        viewer: {
          title: "Viewer", empty: "Choose a photo to see it here.",
          analyze: "Analyze on the phone", retake: "Retake photo",
          analyzing: "Analyzing on the phone… {percent} %",
          simulationNote: "Simulation: the result depends on the chosen photo. It does not use the internet."
        },
        result: {
          title: "Diagnosis result",
          inconclusiveChip: "? Inconclusive result",
          inconclusiveTitle: "The pest cannot be confirmed",
          inconclusiveText: "Confidence is low. Retake the photo with better light or ask your field technician before acting.",
          severityChip: "{severity} severity",
          adviceCritical: "Act today. It is spreading and can infect other plants.",
          adviceModerate: "Act this week. Check the nearby plants.",
          adviceMild: "Monitor every week. Apply integrated pest management.",
          confidenceQuestion: "How sure is this result?",
          confidence: "Confidence: {percent} %",
          confidenceLow: " (below 60 %: inconclusive result).",
          confidenceHigh: " (high).", confidenceMedium: " (medium).",
          gps: "Attach my location (GPS)",
          gpsOn: "Sample location attached to the diagnosis (-6.5100, -76.3700).",
          gpsOff: "No GPS: the diagnosis will be saved without coordinates. You can keep working.",
          plot: "Plot", save: "Save to history", whatNow: "What should I do now?", listen: "Listen",
          alreadySaved: "This diagnosis is already in the history.",
          savedSynced: "Saved to the phone history and synced.",
          savedPending: "Saved to the phone history (waiting to sync).",
          alertSent: " Your cooperative and your technician were notified.",
          alertQueued: " The alert is queued until there is signal.",
          savedToast: "Diagnosis saved",
          speechUnsupported: "Your browser cannot read aloud."
        },
        history: {
          filterTitle: "Filter inspections", order: "Order", newestFirst: "Newest first", oldestFirst: "Oldest first",
          listLabel: "Saved inspections",
          emptyNone: "No inspections yet. Run a diagnosis and save it.",
          emptyFiltered: "No inspection matches the filters.",
          synced: "Synced", pending: "Pending",
          detailTitle: "Inspection detail",
          detailEmpty: "Choose an inspection from the list to see its image and data.",
          photoAlt: "Inspection photo from {date}",
          date: "Date", severity: "Severity", confidence: "Confidence", location: "Location",
          noGps: "No GPS", sampleCoordinates: "Sample coordinates ({x}, {y})",
          notes: "Inspection notes", exampleNote: "Sample inspection.",
          notesEditable: "You can edit the note until the inspection is synced.",
          notesLocked: "Already synced: the note can no longer be edited.",
          saveNote: "Save note", noteSaved: "Note saved",
          controlActions: "Control actions", noActions: "No actions logged yet.",
          appliedAction: "Action taken", appliedActionPlaceholder: "e.g. I removed the diseased pods",
          logAction: "Log action", actionError: "Describe the action in a few words.",
          actionLogged: "Action logged in the inspection",
          statusDone: "Done", statusPending: "Pending",
          sync: "Synchronization", syncNow: "Sync now",
          syncNone: "No records waiting to sync.",
          syncPendingCount: "{count} record(s) waiting to sync.",
          syncOffline: "Offline: records will sync when you get signal back.",
          syncNoSignal: "No signal yet", syncNothing: "Nothing was pending",
          syncDone: "{count} record(s) synced with the cooperative"
        },
        alerts: {
          whenTitle: "When to notify",
          whenText: "Your cooperative and your technician are notified when a diagnosis reaches this level or a higher one.",
          minSeverity: "Minimum severity", minConfidence: "Minimum confidence:",
          thresholdSaved: "Threshold saved: notify from {severity} severity with {percent} % confidence or more.",
          title: "Alerts", sort: "Sort", byRisk: "By risk", byDate: "By date", listLabel: "Active alerts",
          empty: "No alerts. Save a diagnosis that exceeds the threshold.",
          sent: "Sent", queued: "Queued",
          detailTitle: "Alert detail", detailEmpty: "Choose an alert to see its detail.",
          onMap: "On the map ({x}, {y})", action: "Action", sendStatus: "Delivery status",
          reinspection: "Scheduled re-inspection", notScheduled: "Not scheduled",
          actionCritical: "Act today and notify the technician.",
          actionModerate: "Act this week and re-inspect.",
          actionMild: "Monitor and apply integrated pest management.",
          schedule: "Schedule re-inspection",
          dateRequired: "Choose a date for the re-inspection.",
          datePast: "The date cannot be earlier than today.",
          scheduled: "Re-inspection scheduled for {date}. It was added to your calendar.",
          evolutionTitle: "Outbreak evolution", evolutionLabel: "Evolution of the incidence",
          evolutionSingle: "There is only one inspection: two are needed to see the evolution.",
          evolutionWorse: "The problem is getting worse: severity rose since the previous inspection.",
          evolutionSame: "The problem is stable: severity did not change.",
          evolutionBetter: "The problem is receding: severity went down.",
          evolutionBar: "{date}: {severity} severity"
        },
        map: {
          title: "Plot map", modeLabel: "Map type", pins: "Outbreaks", heat: "Heat map",
          label: "Plot map with the detected outbreaks", boundary: "Plot boundary",
          legendPins: "Each pin is an inspection with coordinates. Press a pin to see its alert.",
          legendHeat: "The heat map highlights the areas with more cases and higher severity.",
          pinLabel: "{pest} outbreak, {severity} severity",
          noAlert: "This outbreak has no alert: it did not exceed the threshold."
        },
        treatment: {
          title: "Recommended treatment", diagnosis: "Diagnosis",
          empty: "Save a diagnosis to see its treatment.",
          priorityHigh: "High priority: act today and notify your technician.",
          priorityMedium: "Medium priority: act this week.",
          priorityLow: "Low priority: monitor and apply integrated pest management.",
          recommendation: "Recommendation",
          ipmTitle: "Integrated pest management for mild cases.",
          ipmSuffix: "This reduces the unnecessary use of agrochemicals.",
          stepByStep: "Step-by-step guide", dosage: "Dosage and protective equipment",
          warningsTitle: "Safety warnings",
          logTitle: "Log the action", whatDidYouDo: "What did you do?",
          actionPlaceholder: "e.g. I sprayed the fungicide on the edge plants",
          actionError: "Tell us what you did to keep a record.",
          defaultActionText: "Treatment recommended by AgroIA",
          markPending: "Mark as pending",
          pendingSaved: "Marked as pending. We will remind you tomorrow in your calendar.",
          doneSaved: "Action logged with today's date.",
          statusTitle: "Treatment status", noTreatment: "No treatment logged yet.",
          supportTitle: "Need technical support?",
          supportCritical: "The case is critical: we recommend asking for technical support before applying anything.",
          supportDefault: "If you are not sure, ask for guidance before applying anything.",
          requestSupport: "Request technical support",
          plans: {
            frostyPodRot: {
              recommendation: "Remove and bury the pods with white powder before they release spores, and apply a copper-based fungicide if the technician confirms it.",
              ipm: "With only a few affected pods, it is enough to remove them every week, prune so air can circulate and keep the plot clean.",
              steps: ["Walk the plot and mark the pods with white powder or spots.", "Cut them with clean shears and bury them away from the crop.", "Prune low branches to let air and light in.", "If the technician confirms it, prepare and apply the copper-based fungicide.", "Log the action in AgroIA and check again in 7 days."]
            },
            blackPod: {
              recommendation: "Remove the pods with dark spots, improve drainage and apply a copper-based fungicide in the affected area if the technician confirms it.",
              ipm: "In mild cases remove the pods, improve ventilation and avoid too much shade and moisture.",
              steps: ["Find the pods with spreading dark spots.", "Remove them and bury them or take them out of the lot.", "Clear the ground and improve drainage near the trunk.", "If the technician confirms it, apply the copper-based fungicide.", "Log the action and repeat the inspection in 7 days."]
            },
            coffeeRust: {
              recommendation: "Remove the most affected leaves, adjust the shade and plan a copper-based fungicide application before the rainy season.",
              ipm: "With few affected leaves, adjust the shade, feed the plant and monitor every week before applying products.",
              steps: ["Check the underside of the leaves for orange powder.", "Remove the most affected leaves and dispose of them outside the lot.", "Adjust the shade to lower the humidity.", "If the technician confirms it, apply the copper-based fungicide.", "Log the action and check again in 7 days."]
            }
          },
          dosageItems: [
            "Product: copper-based fungicide approved for your crop. Follow the dose on the label.",
            "Demo example value: 2 g of product per liter of water. Confirm it with your technician.",
            "Protective equipment: gloves, mask, goggles and long-sleeved clothing.",
            "Apply during the cool hours of the day and when there is no wind."
          ],
          warningItems: [
            "Do not apply if rain is expected in the next few hours.",
            "Do not eat or drink while applying and wash your hands afterwards.",
            "Store the product out of the reach of children and away from water sources."
          ]
        },
        chat: {
          logLabel: "Conversation with the technician", inputLabel: "Message for the technician",
          placeholder: "Type your message", send: "Send",
          note: "Simulated in-memory chat: it is cleared on reload.",
          you: "You", technician: "Field technician",
          greeting: "Hello, I am your cooperative's field technician. Tell me what you see in the plot.",
          replyDosage: "Before applying, check the dose on the label and wear gloves and a mask. Can you send me another photo of the affected area?",
          replyUrgent: "Understood, I will treat it as a priority. I will arrange a visit to your plot.",
          replyDefault: "Received. I will review your diagnosis and write back in a few minutes.",
          queuedOffline: "Offline: the message will be sent when you get signal back."
        },
        coop: {
          kpisLabel: "Cooperative indicators",
          activeMembers: "Active members", monitoredPlots: "Monitored plots",
          receivedAlerts: "Alerts received in the demo", criticalMembers: "Members with critical cases",
          reportTitle: "Consolidated report",
          tableCaption: "Cooperative members and their plant health status",
          member: "Member", mainPest: "Main pest", cases: "Cases", status: "Status",
          memberName: "Member {code} · {place}",
          plotItem: "Plot {name} · {hectares} ha · {crop}",
          noMatch: "No member matches the filters.",
          summary: "{crop} · {season} season · {cases} case(s) of {pest}.",
          export: "Export report (CSV)",
          exported: "Report exported: {count} row(s).",
          csvHeader: "Member,Crop,Season,Pest,Cases,Severity",
          csvFileName: "agroia-report.csv"
        }
      }
    },

    // Quechua (runasimi, Southern Quechua). Translation prepared by the team; it should be reviewed by a native speaker.
    // Keys not listed here fall back to Spanish. Pest names keep the Spanish terms farmers already use.
    qu: {
      meta: {
        home: {
          title: "AgroIA | Chakraykipi unquykunata utqaylla tariy, mana internetwan",
          description: "AgroIA kafe, kakao chakrayuqkunata, kooperativakunatapas yanapan celularwan unquykunata tarinankupaq, mana internet kaptinpas."
        },
        demo: {
          title: "Pruebana demo | AgroIA",
          description: "AgroIA-pa hatun puriyninta navegadorpi pruebay: simulasqa diagnóstico, historial, willakuykuna, hampiy, kooperativapa panelninpas."
        }
      },
      a11y: { skipToContent: "Willakuyman riy" },
      prefs: { label: "Simita, qillqatapas akllay", largeText: "Hatun qillqa" },
      nav: {
        label: "Hatun puriy", menu: "Menú", howItWorks: "Imaynatam llamkan", detection: "Imatam tarin", useCases: "Pikunapaq",
        plans: "Planakuna", faq: "Tapukuykuna", interactiveDemo: "Pruebana demo", requestDemo: "Demota mañakuy"
      },
      common: { all: "Llapan", crop: "Chakra", season: "Watan", pest: "Unquy", pestShort: "Unquy" },
      pests: { frostyPodRot: "Moniliasis", blackPod: "Mazorca negra", coffeeRust: "Kafepa royan", inconclusive: "Mana sut'i", none: "Mana imapas" },
      crops: { cocoa: "Kakao", coffee: "Kafe" },
      severity: { critical: "Sinchi", moderate: "Chawpi", mild: "Pisi", healthy: "Qhali", inconclusive: "Mana sut'i" },
      plots: { plot1: "Chakra 1 · Lote 2", plot2: "Chakra 2 · Lote 1", plot3: "Chakra 3 · Lote 4" },
      home: {
        hero: {
          eyebrow: "Kafe, kakao · San Martín",
          title: "Chakraykipi unquykunata utqaylla tariy, mana internetwan",
          text: "Rapita utaq rurunta fotografiay, AgroIA-taq willasunki imam kan, imatam ruranayki, celularniykipi. Kakao, kafe chakrayuqkunapaq, kooperativakunapaq ruwasqa.",
          requestDemo: "Demota mañakuy", seeHow: "Imayna llamkasqanta qhaway", tryDemo: "Demota pruebay",
          imageAlt: "Kakao ruru, moniliasis unquypa yuraq pulvunwan"
        },
        how: {
          eyebrow: "Imaynatam llamkan", title: "Kimsa puriylla, mana internetwan",
          step1Title: "Fotota hurquy", step1Text: "Rapita utaq rurunta celularniykiwan fotografiay.",
          step2Title: "Celularniykipi qhawarichiy", step2Text: "Celularllapim qhawarin. Manam internetta munanchu.",
          step3Title: "Kooperativaykiman willay", step3Text: "Unquy sinchi kaptinqa, willakuyqa kooperativaykiman, técnicoykimanpas chayan señal kaptinlla."
        },
        benefits: {
          eyebrow: "Allinninkuna", title: "Mana internetwan, inti rupaypipas llamkan",
          offlineTitle: "Mana internetwan", offlineText: "Diagnosticoqa manam señalmanta hapipakunchu.",
          fastTitle: "Utqaylla kutichiy", fastText: "Sachaykiq imam kasqanta chayllam yachanki.",
          historyTitle: "Certificacionpaq historial", historyText: "Sapa qhawariymi qillqasqa qipan.",
          alertsTitle: "Pachanpi willakuy", alertsText: "Kooperativaykiqa ruranqa manaraq cosecha chinkachkaptin."
        },
        detection: {
          eyebrow: "Imatam tarin", title: "Aswan chinkachiq unquykuna",
          frostyAlt: "Kakao ruru, moniliasis unquypa yuraq pulvunwan",
          frostyText: "Kakao rurupi yuraq pulvu. Utqayllam mirarin mana pachanpi hurqukuptinqa.",
          blackPodAlt: "Kakao ruru, mazorca negra unquypa yana manchankunawan",
          blackPodText: "Yana manchakuna kakao rurupi mirarinku.",
          rustAlt: "Kafe rapi, roya unquypa q'illu pulvunwan",
          rustText: "Kafe rapiq ukhunpi q'illu pulvu.",
          credits: "Fotokuna Wikimedia Commonsmanta (Scot Nelson, CC0; Smartse, CC BY-SA 3.0)."
        },
        useCases: {
          eyebrow: "Pikunapaq", title: "San Martín chakrakunapaq ruwasqa",
          farmerTitle: "Chakrayuq", farmerText: "Chakranta qhawan, imatam ruranan yachan, churasqantapas waqaychan, mana señal kaptinpas.",
          technicianTitle: "Chakra técnico", technicianText: "Qhawariykunata qillqan mana libretawan; reporteqa kooperativaman chayan señal kutimuptin.",
          quote: "“Ancha allin yanapaqmi rikukun, chakrapiqa manam internet kanchu; mana técnico chayamunanta suyaspa tiempota chinkachinanchikpaq, sachakunata hampinanchikpaqmi yanapawasun.”",
          quoteAuthor: "kakao chakrayuq (10 ha), Ledoy, Mariscal Cáceres, San Martín"
        },
        plans: {
          eyebrow: "Planakuna", title: "Sapa munasqapaq huk plan", subtitle: "Organizacionniykiq hatun kayninman hina akllay.",
          farmerName: "Chakrayuq Plan", farmerPrice: "Mana qullqiyuq", farmerNote: "Chakrayuqkunapaq suscripción",
          farmerFeature1: "Mana internetwan diagnóstico", farmerFeature2: "Chakraykikunaq historialnin", farmerFeature3: "Kooperativaykiman willakuykuna",
          coopName: "Kooperativa Plan", coopPrice: "Rimanakuspa", coopNote: "Kooperativaq hatun kayninman hina chanin",
          coopFeature1: "Chakrayuq Planpa llapan kaqnin", coopFeature2: "Sociokunaq panelnin, reportekunapas", coopFeature3: "Llaqtaq calor mapan",
          contactSales: "Ventaswan rimay"
        },
        datasheet: {
          title: "AgroIA ficha técnica (PDF, castellanopi)", text: "Productoq kaqninkuna, directivaykiwan rakinakunaykipaq.",
          download: "Ficha técnicata uraqachiy"
        },
        faq: {
          eyebrow: "Sapa kuti tapukuykuna", title: "Tapukuyniykikunata kutichisun",
          q1: "Mana internetwanchu llamkan?", a1: "Arí. Celularniykipim qhawarikun. Señalqa willakuykuna kachanapaq, historial tupachinapaqllam.",
          q2: "Pitaq fotoykunata rikun?", a2: "Fotoykikunaqa celularniykipim qipan. Kooperativamanqa qam churasqayki willakuykunaq kutichiyninllam rin.",
          q3: "Hayk'am chanin?", a3: "Chakrayuqkunapaqqa mana qullqiyuq plan kan, kooperativakunapaqtaq rimanakuspa chaninchasqa licencia. Demota mañakuy, propuestata kachamusqayki.",
          q4: "Técnicotachu rantin?", a4: "Manam. AgroIA yanapasunki, pachanpi willasunki, ichaqa dosistapas tratamientotapas técnicoykiwan chiqaqchanki.",
          q5: "Huk simikunapipas kanchu?", a5: "Arí. Kay paginaqa castellanopi, inglespi, runasimipi ima kan; ES, EN, QU botonkunawan akllay. A+ botonqa qillqata hatunyachin."
        },
        demoForm: {
          title: "Demota mañakuy", requiredHint: "* nisqa campokunaqa churanapunim.",
          fullName: "Llapan sutiyki *", fullNamePlaceholder: "Ej.: Carlos Mendoza Ruiz",
          cooperative: "Kooperativa *", cooperativePlaceholder: "Kooperativaykiq sutin",
          email: "Correo electrónico *", emailPlaceholder: "suti@correo.com",
          phone: "Teléfono", phonePlaceholder: "9 yupay",
          submit: "Mañakuyta kachay",
          success: "Mañakuyniyki kachasqañam. Equiponchikmi qillqamusunki demota rimanakunapaq.",
          errorFullName: "Llapan sutiykita qillqay.",
          errorCooperative: "Kooperativaykiq sutinta qillqay.",
          errorEmail: "Allin correota qillqay, kayhina: suti@correo.com.",
          errorPhone: "Teléfonoqa 9 yupayniyuqmi kanan."
        },
        newsletter: {
          title: "AgroIA-manta musuq willakuykunata chaskiy", email: "Correo electrónico *", submit: "Suscribikuy",
          success: "Listo! Musuq willakuykunata willasqayki."
        }
      },
      cta: { title: "Kooperativaykipi AgroIA-ta rikuyta munankichu?", button: "Demota mañakuy" },
      footer: {
        course: "© 2026 AgroIA · UPC · IHC y Tecnologías Móviles",
        tagline: "Kafe, kakao chakrakunapaq offline-first celular sistema",
        demoNote: "Simulasqa demo: willakuykunaqa ejemplollam, manam mayman kachakunchu."
      },
      demo: {
        modulesLabel: "Demopa partenkuna",
        intro: {
          title: "AgroIA-ta pruebay chakraykipi kachkaq hina",
          text: "Ejemplo fotota hurquy, qhawarichiy, diagnosticota waqaychay, willakuykunata qhaway, hampiytapas qillqay. Llapanmi navegadorniykipi kan: qhawariyqa <strong>simulasqam</strong>, willakuykunataq chinkan paginata kutichiptiyki."
        },
        connection: {
          caption: "Demopa celularnin", offline: "Mana señalniyuq", online: "Señalniyuq",
          queueEmpty: "Manam imapas kachanapaq suyachkanchu.",
          queueOne: "1 willakuy suyachkan, señal kutimuptin kachakunqa.",
          queueMany: "{count} willakuykuna suyachkan, señal kutimuptin kachakunqa.",
          backOnlineSent: "Señal kutimunña: {count} willakuy(kuna) kooperativaykiman, técnicoykimanpas kachakurqan.",
          backOnline: "Señal kutimunña.",
          wentOffline: "Mana señalniyuq: AgroIA celularpi llamkachkanpuni."
        },
        tabs: { diagnosis: "1. Qhawariy", history: "2. Historial", alerts: "3. Willakuykuna, mapa", treatment: "4. Hampiy", cooperative: "5. Kooperativa" },
        steps: { label: "Diagnosticoq puriynin", crop: "1 Chakra", camera: "2 Cámara", photo: "3 Foto", analysis: "4 Qhawariy", result: "5 Kutichiy" },
        crop: {
          question: "Mayqin chakratam qhawanki?",
          hint: "Qhawariyqa akllasqayki chakrapa modelonwan ruwakun.",
          selected: "Chakra: {crop}"
        },
        camera: {
          title: "Cámarata saqiy", allow: "Cámarata saqiy", deny: "Manaraq",
          text: "AgroIA cámarataqa rapikunata, rurukunatapas fotografiaypaqllam llamkachin. Fotoqa celularniykipim qipan.",
          notEnabled: "Cámaraqa manaraq saqisqachu.",
          enabled: "Cámara saqisqañam. Kunanqa ejemplo fotota hurquyta atinkiña.",
          denied: "Mana cámara saqisqa. Galeriaykimanta fotota churayta atinkipuni."
        },
        photo: {
          title: "Fotota hurquy utaq akllay",
          text: "Ejemplo fotota akllay utaq fotoykita churay. 4, 5 ejemplokunaqa yachaspa pantasqam kanku, yachachiykunata rikunaykipaq.",
          samplesLabel: "Ejemplo fotokuna",
          upload: "Utaq equipoykimanta fotota churay",
          guideLabel: "Allin fotopaq yachachiykuna",
          guideFraming: "Encuadre: rapi utaq ruru llapan cuadrota huntachin.",
          guideFocus: "Enfoque: fotoqa sut'im rikukun.",
          guideLight: "K'anchay: mana sinchi llantuwan, mana inti k'anchaywan.",
          allowCameraFirst: "Ñawpaqta cámarata saqiy, utaq equipoykimanta fotota churay.",
          notAnImage: "Kay archivoqa manam fotochu. Fotota akllay.",
          blurry: "Fotoqa kuyurisqam lluqsirqan. Iskay makiykiwan celularta hapiy, pantallata llamiy enfocanapaq, fototataq kutipay.",
          tooDark: "Pisi k'anchaymi kan. P'unchaw k'anchaypi sayay, rapi hawapi mana llantuwan, fototataq kutipay.",
          cropMismatch: "Kay fotoqa {photoCrop} hina rikukun, ichaqa {selectedCrop} akllarqanki. Chakrata tikray utaq huk fotota hurquy.",
          sampleAlt: "Ejemplo foto: {name}",
          uploadedAlt: "Llamkachiqpa churasqan foto",
          ownPhoto: "Kikiypa fotoy"
        },
        samples: {
          frostyPodRot: "Moniliasis", blackPod: "Mazorca negra", coffeeRust: "Kafepa royan",
          blurry: "Kuyurisqa foto", dark: "Llantupi foto", doubtful: "Iskayrayana rapi"
        },
        viewer: {
          title: "Rikuna", empty: "Fotota akllay kaypi rikunaykipaq.", analyze: "Celularpi qhawariy", retake: "Fotota kutipay",
          analyzing: "Celularpi qhawarichkan… {percent} %",
          simulationNote: "Simulasqa: kutichiyqa akllasqayki fotomantam. Manam internetta llamkachinchu."
        },
        result: {
          title: "Diagnosticoq kutichiynin", plot: "Chakra", save: "Historialpi waqaychay", whatNow: "Kunan imatam rurasaq?", listen: "Uyariy",
          inconclusiveChip: "? Mana sut'i kutichiy",
          inconclusiveTitle: "Manam unquyta chiqaqchayta atikunchu",
          inconclusiveText: "Confianzaqa pisillam. Aswan allin k'anchaywan fotota kutipay, utaq manaraq imatapas ruraspa técnicoykita tapuy.",
          severityChip: "{severity} unquy",
          adviceCritical: "Kunanpuni hampiy. Mirachkanmi, huk sachakunamanpas ch'aqllikunmanmi.",
          adviceModerate: "Kay semanapi hampiy. Qayllanpi sachakunatapas qhaway.",
          adviceMild: "Sapa semana qhaway. Manejo integradota ruray.",
          confidenceQuestion: "Hayk'a chiqaqmi kay kutichiy?",
          confidence: "Confianza: {percent} %",
          confidenceLow: " (60 %-manta pisi: mana sut'i kutichiy).",
          confidenceHigh: " (hatun).",
          confidenceMedium: " (chawpi).",
          gps: "Maypi kasqayta churay (GPS)",
          gpsOn: "Ejemplo maypi kasqan diagnosticoman churasqa (-6.5100, -76.3700).",
          gpsOff: "Mana GPS: diagnosticoqa mana coordenadakunawan waqaychakunqa. Llamkayniykita qatipayta atinkim.",
          alreadySaved: "Kay diagnosticoqa historialpiñam kachkan.",
          savedSynced: "Celularpa historialninpi waqaychasqa, tupachisqataq.",
          savedPending: "Celularpa historialninpi waqaychasqa (tupachinanpaq suyachkan).",
          alertSent: " Kooperativaykiman, técnicoykimanpas willakurqanña.",
          alertQueued: " Willakuyqa señal kanankama suyachkan.",
          savedToast: "Diagnóstico waqaychasqa",
          speechUnsupported: "Navegadorniykiqa manam kunkawan ñawinchayta atinchu."
        },
        history: {
          synced: "Tupachisqa", pending: "Suyachkan", sync: "Tupachiy", syncNow: "Kunan tupachiy",
          filterTitle: "Qhawariykunata akllay",
          order: "Ordenay",
          newestFirst: "Musuqkuna ñawpaqta",
          oldestFirst: "Mawk'akuna ñawpaqta",
          listLabel: "Waqaychasqa qhawariykuna",
          emptyNone: "Manaraq qhawariykuna kanchu. Diagnosticota ruray, waqaychaytaq.",
          emptyFiltered: "Manam mayqin qhawariypas filtrokunawan tupanchu.",
          detailTitle: "Qhawariypa sut'inchaynin",
          detailEmpty: "Listamanta huk qhawariyta akllay fotonta, willakuyninkunatapas rikunaykipaq.",
          photoAlt: "{date} p'unchawpa qhawariynin foto",
          date: "P'unchaw",
          severity: "Unquypa sinchi kaynin",
          confidence: "Confianza",
          location: "Maypi",
          noGps: "Mana GPS",
          sampleCoordinates: "Ejemplo coordenadakuna ({x}, {y})",
          notes: "Qhawariypa willakuyninkuna",
          exampleNote: "Ejemplo qhawariy.",
          notesEditable: "Qhawariy manaraq tupachisqa kachkaptinqa willakuyta allichayta atinkim.",
          notesLocked: "Tupachisqañam: willakuyqa manañam allichakuyta atinchu.",
          saveNote: "Willakuyta waqaychay",
          noteSaved: "Willakuy waqaychasqa",
          controlActions: "Hark'anapaq ruraykuna",
          noActions: "Manaraq ima ruraytapas qillqarqankichu.",
          appliedAction: "Rurasqa",
          appliedActionPlaceholder: "Ej.: Unqusqa rurukunata hurqurqani",
          logAction: "Rurayta qillqay",
          actionError: "Ruraykita pisi rimaykunallapi willay.",
          actionLogged: "Ruray qhawariypi qillqasqa",
          statusDone: "Rurasqa",
          statusPending: "Suyachkan",
          syncNone: "Manam expedientekuna suyachkanchu.",
          syncPendingCount: "{count} expediente(kuna) tupachinanpaq suyachkan.",
          syncOffline: "Mana señalniyuq: expedientekunaqa señal kutimuptin tupachikunqa.",
          syncNoSignal: "Manaraq señal kanchu",
          syncNothing: "Manam imapas suyachkarqanchu",
          syncDone: "{count} expediente(kuna) kooperativawan tupachisqa"
        },
        alerts: {
          title: "Willakuykuna", sent: "Kachasqa", queued: "Suyachkan",
          whenTitle: "Hayk'aq willakunqa",
          whenText: "Kooperativaykiman, técnicoykimanpas willakuy chayan huk diagnóstico kay nivelman utaq aswan hatunman chayaptin.",
          minSeverity: "Aswan pisi sinchi kaynin",
          minConfidence: "Aswan pisi confianza:",
          thresholdSaved: "Umbral waqaychasqa: {severity} sinchi kayninmanta, {percent} % utaq aswan confianzawan willakunqa.",
          sort: "Ordenay",
          byRisk: "Riesgoman hina",
          byDate: "P'unchawman hina",
          listLabel: "Kunan willakuykuna",
          empty: "Manam willakuykuna kanchu. Umbralta atipaq diagnosticota waqaychay.",
          detailTitle: "Willakuypa sut'inchaynin",
          detailEmpty: "Huk willakuyta akllay sut'inchayninta rikunaykipaq.",
          onMap: "Mapapi ({x}, {y})",
          action: "Ruray",
          sendStatus: "Kachaypa kaynin",
          reinspection: "Hukmanta qhawariy p'unchaw",
          notScheduled: "Mana p'unchawniyuq",
          actionCritical: "Kunanpuni hampiy, técnicomantaq willay.",
          actionModerate: "Kay semanapi hampiy, hukmantataq qhaway.",
          actionMild: "Qhawaykachay, manejo integradotataq ruray.",
          schedule: "Hukmanta qhawariyta churay",
          dateRequired: "Hukmanta qhawariypaq p'unchawta akllay.",
          datePast: "P'unchawqa manam kunan p'unchawmanta ñawpaqchu kanman.",
          scheduled: "Hukmanta qhawariy {date} p'unchawpaq churasqa. Agendaykipim qipan.",
          evolutionTitle: "Unquypa puriynin",
          evolutionLabel: "Unquypa mirayninpa puriynin",
          evolutionSingle: "Huk qhawariyllam kan: iskaymi munakun puriyninta rikunapaq.",
          evolutionWorse: "Unquyqa mirachkan: ñawpaq qhawariymanta aswan sinchiñam.",
          evolutionSame: "Unquyqa kikillanmi: sinchi kayninqa manam tikrakunchu.",
          evolutionBetter: "Unquyqa pisiyachkan: sinchi kayninqa uraqarqan.",
          evolutionBar: "{date}: {severity} unquy"
        },
        map: {
          title: "Chakrapa mapan",
          modeLabel: "Mapapa laya",
          pins: "Unquy kaqkuna",
          heat: "Calor mapa",
          label: "Chakrapa mapan tarisqa unquykunawan",
          boundary: "Chakrapa linderon",
          legendPins: "Sapa pinmi coordenadayuq qhawariy. Pinta llamiy willakuyninta rikunaykipaq.",
          legendHeat: "Calor mapaqa aswan achka, aswan sinchi unquyniyuq k'itikunatam rikuchin.",
          pinLabel: "{pest} unquy, {severity}",
          noAlert: "Kay unquyqa mana willakuyniyuqmi: manam umbralta atiparqanchu."
        },
        treatment: {
          title: "Hampiy", requestSupport: "Técnicota yanapayta mañakuy",
          diagnosis: "Diagnóstico",
          empty: "Diagnosticota waqaychay hampiyninta rikunaykipaq.",
          priorityHigh: "Hatun prioridad: kunanpuni ruray, técnicoykimantaq willay.",
          priorityMedium: "Chawpi prioridad: kay semanapi ruray.",
          priorityLow: "Pisi prioridad: qhawaykachay, manejo integradotataq ruray.",
          recommendation: "Yuyaychay",
          ipmTitle: "Pisi unquypaq manejo integrado.",
          ipmSuffix: "Chhaynapim mana necesitasqa agroquímicokunata pisiyachinki.",
          stepByStep: "Sapa puriypi yachachiy",
          dosage: "Dosis, hark'akuna p'achakunapas",
          warningsTitle: "Cuidakunapaq willakuykuna",
          logTitle: "Rurayta qillqay",
          whatDidYouDo: "Imatam rurarqanki?",
          actionPlaceholder: "Ej.: Patanpi sachakunaman fungicidata churarqani",
          actionError: "Imatam rurarqanki willay, evidencia qipananpaq.",
          defaultActionText: "AgroIA-q yuyaychasqan hampiy",
          markPending: "Suyachkan nispa churay",
          pendingSaved: "Suyachkan nispa churasqa. Paqarin agendaykipi yuyarichisqayki.",
          doneSaved: "Ruray kunan p'unchawwan qillqasqa.",
          statusTitle: "Hampiypa kaynin",
          noTreatment: "Manaraq hampiyta qillqarqankichu.",
          supportTitle: "Técnico yanapayta munankichu?",
          supportCritical: "Kayqa sinchi unquymi: manaraq churaspa técnicota yanapayta mañakuy.",
          supportDefault: "Mana sut'ita yachaspaqa, manaraq churaspa tapukuy.",
          plans: {
            frostyPodRot: {
              recommendation: "Yuraq pulvuyuq rurukunata hurquy, manaraq esporulachkaptin p'ampaytaq; técnico chiqaqchaptinqa cobreyuq fungicidata churay.",
              ipm: "Pisi unqusqa rurukunalla kaptinqa sapa semana hurquy, sachakunata k'utuy wayra puriananpaq, chakratataq llimphu waqaychay.",
              steps: [
                "Chakrata qhaway, yuraq pulvuyuq utaq manchayuq rurukunata riqsichiy.",
                "Llimphu tijerawan k'utuy, chakramanta karupi p'ampaytaq.",
                "Uray k'allmakunata k'utuy wayra, k'anchaypas yaykunanpaq.",
                "Técnico chiqaqchaptinqa cobreyuq fungicidata wakichiy, churaytaq.",
                "AgroIA-pi rurasqaykita qillqay, 7 p'unchawmantataq hukmanta qhaway."
              ]
            },
            blackPod: {
              recommendation: "Yana manchayuq rurukunata hurquy, yaku lluqsiyninta allinchay; técnico chiqaqchaptinqa unqusqa k'itipi cobreyuq fungicidata churay.",
              ipm: "Pisi unquypiqa rurukunata hurquy, wayra puriyninta allinchay, ama nishu llantuta, nishu hump'utapas saqiychu.",
              steps: [
                "Mirachkaq yana manchayuq rurukunata riqsiy.",
                "Hurquy, p'ampay utaq chakramanta hurquy.",
                "Allpata pichay, sachapa qayllanpi yaku lluqsiyninta allinchay.",
                "Técnico chiqaqchaptinqa cobreyuq fungicidata churay.",
                "Rurasqaykita qillqay, 7 p'unchawmantataq hukmanta qhaway."
              ]
            },
            coffeeRust: {
              recommendation: "Nishu unqusqa rapikunata hurquy, llantuta allichay, paray pacha manaraq chayamuchkaptin cobreyuq fungicida churaytataq yuyaykuy.",
              ipm: "Pisi unqusqa rapikunalla kaptinqa llantuta allichay, sachata mikhuchiy, sapa semanataq qhaway manaraq productokunata churaspa.",
              steps: [
                "Q'illu pulvuyuq rapikunapa ukhunta qhaway.",
                "Nishu unqusqa rapikunata hurquy, chakramanta karupi wikch'uytaq.",
                "Llantuta allichay hump'u pisiyananpaq.",
                "Técnico chiqaqchaptinqa cobreyuq fungicidata churay.",
                "Rurasqaykita qillqay, 7 p'unchawmantataq hukmanta qhaway."
              ]
            }
          },
          dosageItems: [
            "Producto: chakraykipaq saqisqa cobreyuq fungicida. Etiquetapa dosisninta qatiy.",
            "Demopa ejemplo valornin: 2 g producto sapa litro yakupaq. Técnicoykiwan chiqaqchay.",
            "Hark'akuna p'achakuna: guantekuna, mascarilla, lentekuna, suni makiyuq p'achapas.",
            "P'unchawpa chiri horankunapi churay, mana wayra kachkaptin."
          ],
          warningItems: [
            "Ama churaychu qayllalla horakunapi paranqa chayqa.",
            "Churachkaspaqa ama mikhuychu, ama ukyaychu; tukuspataq makiykita mayllakuy.",
            "Productotaqa wawakunamanta, yaku pukyukunamantapas karupi waqaychay."
          ]
        },
        chat: {
          send: "Kachay", you: "Qam", technician: "Chakra técnico",
          logLabel: "Técnicowan rimanakuy",
          inputLabel: "Técnicopaq willakuy",
          placeholder: "Willakuyniykita qillqay",
          note: "Simulasqa chat: paginata kutichiptiyki chinkan.",
          greeting: "Allillanchu, kooperativaykipa chakra técniconmi kani. Chakraykipi imatam rikunki, willaway.",
          replyDosage: "Manaraq churaspa etiquetapi dosista chiqaqchay, guantekunata, mascarillatapas churakuy. Unqusqa k'itimanta huk fototachu kachamuwankiman?",
          replyUrgent: "Yachanim, ñawpaqta qhawasaq. Chakraykiman watukamunaypaq rimanakusaq.",
          replyDefault: "Chaskisqam. Diagnosticoykita qhawaspa pisi minutokunapi qillqamusqayki.",
          queuedOffline: "Mana señalniyuq: willakuyqa señal kutimuptin kachakunqa."
        },
        coop: {
          kpisLabel: "Kooperativapa indicadorninkuna",
          activeMembers: "Llamkaq sociokuna",
          monitoredPlots: "Qhawasqa chakrakuna",
          receivedAlerts: "Demopi chaskisqa willakuykuna",
          criticalMembers: "Sinchi unquyniyuq sociokuna",
          reportTitle: "Huñusqa reporte",
          tableCaption: "Kooperativapa sociokuna, chakrankunapa qhali kayninpas",
          member: "Socio",
          mainPest: "Hatun unquy",
          cases: "Kaqkuna",
          status: "Kaynin",
          memberName: "Socio {code} · {place}",
          plotItem: "Chakra {name} · {hectares} ha · {crop}",
          noMatch: "Manam mayqin sociopas filtrokunawan tupanchu.",
          summary: "{crop} · {season} watan · {cases} {pest} unquy.",
          export: "Reporteta lluqsichiy (CSV)",
          exported: "Reporte lluqsichisqa: {count} fila(kuna).",
          csvHeader: "Socio,Chakra,Watan,Unquy,Kaqkuna,Sinchi kaynin",
          csvFileName: "agroia-reporte.csv"
        }
      }
    }
  };

  let currentLanguage = DEFAULT_LANGUAGE;

  function readStorage(key) {
    try { return window.localStorage.getItem(key); } catch (error) { return null; }
  }

  function writeStorage(key, value) {
    try { window.localStorage.setItem(key, value); } catch (error) { /* storage blocked: preference lasts for this visit only */ }
  }

  function lookup(language, key) {
    return key.split(".").reduce(function (node, part) {
      return node && Object.prototype.hasOwnProperty.call(node, part) ? node[part] : undefined;
    }, dictionaries[language]);
  }

  // Returns the text for a key in the current language, replacing {placeholders} with params.
  function t(key, params) {
    let value = lookup(currentLanguage, key);
    if (value === undefined) { value = lookup(DEFAULT_LANGUAGE, key); }
    if (value === undefined) { return key; }
    if (typeof value === "string" && params) {
      value = value.replace(/\{(\w+)\}/g, function (match, name) {
        if (!Object.prototype.hasOwnProperty.call(params, name)) { return match; }
        const param = params[name];
        // A param can itself be a translatable key: { key: "severity.mild", lower: true }.
        if (param && typeof param === "object") {
          const text = t(param.key, param.params);
          return param.lower ? text.toLowerCase() : text;
        }
        return param;
      });
    }
    return value;
  }

  function applyTranslations(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(function (element) {
      element.textContent = t(element.getAttribute("data-i18n"));
    });
    scope.querySelectorAll("[data-i18n-html]").forEach(function (element) {
      element.innerHTML = t(element.getAttribute("data-i18n-html"));
    });
    scope.querySelectorAll("[data-i18n-attr]").forEach(function (element) {
      element.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        const parts = pair.split(":");
        if (parts.length === 2) { element.setAttribute(parts[0].trim(), t(parts[1].trim())); }
      });
    });
    scope.querySelectorAll("[data-i18n-message]").forEach(renderMessage);
  }

  // Dynamic messages: parts = [{ key, params }]. They are stored on the element and re-translated on language change.
  function renderMessage(element) {
    const parts = JSON.parse(element.getAttribute("data-i18n-message"));
    element.textContent = parts.map(function (part) { return t(part.key, part.params); }).join("");
  }

  function setMessage(element, parts) {
    if (!parts || parts.length === 0) {
      element.removeAttribute("data-i18n-message");
      element.textContent = "";
      return;
    }
    const normalized = (Array.isArray(parts) ? parts : [parts]).map(function (part) {
      return typeof part === "string" ? { key: part } : part;
    });
    element.setAttribute("data-i18n-message", JSON.stringify(normalized));
    renderMessage(element);
  }

  function updateLanguageButtons() {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-lang") === currentLanguage ? "true" : "false");
    });
  }

  function setLanguage(language, options) {
    if (SUPPORTED_LANGUAGES.indexOf(language) === -1) { language = DEFAULT_LANGUAGE; }
    currentLanguage = language;
    document.documentElement.lang = language;
    applyTranslations(document);
    updateLanguageButtons();
    if (!options || options.persist !== false) { writeStorage(LANGUAGE_STORAGE_KEY, language); }
    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { language: language } }));
  }

  function setLargeText(enabled) {
    document.documentElement.classList.toggle("large-text", enabled);
    const button = document.getElementById("large-text-btn");
    if (button) { button.setAttribute("aria-pressed", enabled ? "true" : "false"); }
    writeStorage(LARGE_TEXT_STORAGE_KEY, enabled ? "1" : "0");
  }

  function initialLanguage() {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl && SUPPORTED_LANGUAGES.indexOf(fromUrl) !== -1) { return fromUrl; }
    const stored = readStorage(LANGUAGE_STORAGE_KEY);
    if (stored && SUPPORTED_LANGUAGES.indexOf(stored) !== -1) { return stored; }
    return DEFAULT_LANGUAGE;
  }

  function formatDate(date) {
    return date.toLocaleDateString(LOCALES[currentLanguage], { day: "2-digit", month: "2-digit", year: "numeric" });
  }

  function formatTime(date) {
    return date.toLocaleTimeString(LOCALES[currentLanguage], { hour: "2-digit", minute: "2-digit" });
  }

  window.i18n = {
    t: t,
    setLanguage: setLanguage,
    getLanguage: function () { return currentLanguage; },
    getLocale: function () { return LOCALES[currentLanguage]; },
    // Speech synthesis has no Quechua voice, so read-aloud uses Peruvian Spanish for qu.
    getSpeechLocale: function () { return currentLanguage === "en" ? "en-US" : "es-PE"; },
    formatDate: formatDate,
    formatTime: formatTime,
    setMessage: setMessage,
    applyTranslations: applyTranslations
  };

  document.addEventListener("DOMContentLoaded", function () {
    setLanguage(initialLanguage(), { persist: false });
    setLargeText(readStorage(LARGE_TEXT_STORAGE_KEY) === "1");

    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.addEventListener("click", function () { setLanguage(button.getAttribute("data-lang")); });
    });
    const largeTextButton = document.getElementById("large-text-btn");
    if (largeTextButton) {
      largeTextButton.addEventListener("click", function () {
        setLargeText(!document.documentElement.classList.contains("large-text"));
      });
    }
  });
})();
