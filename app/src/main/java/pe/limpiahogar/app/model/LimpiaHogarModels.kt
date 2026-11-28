package pe.limpiahogar.app.model

import androidx.annotation.DrawableRes
import pe.limpiahogar.app.R

enum class AppMode {
    CLIENT,
    PRO
}

enum class ClientTab(val label: String) {
    INICIO("Inicio"),
    PROFESIONALES("Profesionales"),
    RESERVAS("Reservas"),
    MI_PERFIL("Mi Perfil")
}

enum class ClientSubView {
    NONE,
    PERFIL_PROFESIONAL,
    RESERVAR_SERVICIO
}

enum class ProTab(val label: String) {
    SERVICIOS("Servicios"),
    AGENDA("Agenda"),
    GANANCIAS("Ganancias"),
    MI_CUENTA("Mi Cuenta")
}

enum class TrackingStage(val label: String) {
    CONFIRMADO("Confirmado"),
    EN_CAMINO("En camino"),
    EN_CURSO("En curso"),
    FINALIZADO("Finalizado")
}

enum class PaymentMethodId(val title: String) {
    YAPE_PLIN("Yape / Plin"),
    TARJETA("Tarjeta Débito / Crédito"),
    EFECTIVO("Efectivo al finalizar")
}

data class Review(
    val id: String,
    val author: String,
    val initials: String,
    val location: String,
    val rating: Int,
    val dateLabel: String,
    val comment: String
)

data class Specialist(
    val id: String,
    val name: String,
    val shortName: String,
    val age: Int,
    val roleTitle: String,
    val specialtySubtitle: String,
    val hourlyRate: Int,
    val rating: Double,
    val reviewCount: Int,
    val serviceCount: Int,
    val district: String,
    val distanceKm: Double,
    @DrawableRes val avatarRes: Int,
    val availableToday: Boolean,
    val availabilityLabel: String,
    val availabilityBanner: String,
    val petFriendly: Boolean,
    val ecoProducts: Boolean,
    val experienceYears: Int,
    val punctuality: String,
    val quotePreview: String,
    val bio: List<String>,
    val specialties: List<String>,
    val coverageZones: List<String>,
    val reviews: List<Review>,
    val categories: List<String>
)

data class ServiceCategory(
    val id: String,
    val title: String,
    val subtitle: String,
    val priceFrom: Int
)

data class ClientAddress(
    val id: String,
    val label: String,
    val street: String,
    val district: String,
    val reference: String
)

data class ClientBooking(
    val id: String,
    val code: String,
    val pin: String,
    val specialistId: String,
    val serviceTitle: String,
    val dateLabel: String,
    val shiftLabel: String,
    val timeRange: String,
    val durationHours: Int,
    val dormCount: Int,
    val bathCount: Int,
    val includeSupplies: Boolean,
    val includeIroning: Boolean,
    val address: ClientAddress,
    val accessNotes: String,
    val paymentMethod: PaymentMethodId,
    val totalAmount: Double,
    val stage: TrackingStage,
    val etaTime: String,
    val etaMinutes: Int,
    val transportMode: String
)

data class AvailableShift(
    val id: String,
    val title: String,
    val district: String,
    val addressHint: String,
    val distanceKm: Double,
    val netPay: Double,
    val hours: Double,
    val timeLabel: String,
    val dayKey: String,
    val clientName: String,
    val clientRating: Double,
    val petNote: String? = null,
    val suppliesNote: String,
    val homeSizeNote: String,
    val isUrgent: Boolean = false,
    val badgeLabel: String
)

data class ScheduledShift(
    val id: String,
    val dayKey: String,
    val dayTitle: String,
    val title: String,
    val status: TrackingStage,
    val countdownLabel: String? = null,
    val timeRange: String,
    val hoursLabel: String,
    val clientName: String,
    @DrawableRes val clientAvatarRes: Int,
    val clientRating: Double,
    val address: String,
    val district: String,
    val earnings: Double,
    val payoutMethodLabel: String,
    val payoutTimingLabel: String,
    val instructions: String,
    val transitLabel: String? = null,
    val pinCode: String
)

data class PayoutMethod(
    val id: String,
    val isYape: Boolean,
    val title: String,
    val badge: String,
    val details: String
)

data class WalletTransaction(
    val id: String,
    val title: String,
    val subtitle: String,
    val amount: Double,
    val isCredit: Boolean,
    val durationOrStatus: String,
    val tipAmount: Double? = null,
    val paidVia: String? = null
)

data class ChatMessage(
    val id: String,
    val fromUser: Boolean,
    val text: String,
    val time: String
)

data class ClientTestimonial(
    val id: String,
    val rating: Int,
    val dateLabel: String,
    val quote: String,
    val author: String,
    val initials: String,
    val district: String
)

object MockData {
    val districts = listOf(
        "Miraflores",
        "San Isidro",
        "Surco",
        "San Borja",
        "Barranco",
        "Jesús María"
    )

    val categories = listOf(
        ServiceCategory("estandar", "Limpieza Estándar", "Por horas / rutinas", 18),
        ServiceCategory("profunda", "Limpieza Profunda", "Cocina, sarro y vidrios", 25),
        ServiceCategory("planchado", "Planchado & Ropa", "Lavandería y orden", 20),
        ServiceCategory("post-mudanza", "Post-Mudanza", "Desinfección total", 30)
    )

    val specialists = listOf(
        Specialist(
            id = "rosa-huaman",
            name = "Rosa Huamán Sánchez",
            shortName = "Rosa Huamán",
            age = 34,
            roleTitle = "Profesional del Hogar",
            specialtySubtitle = "Especialista en Limpieza Profunda",
            hourlyRate = 24,
            rating = 4.98,
            reviewCount = 142,
            serviceCount = 184,
            district = "Miraflores",
            distanceKm = 1.2,
            avatarRes = R.drawable.rosa_huaman,
            availableToday = true,
            availabilityLabel = "⚡ Disponible hoy 3:00 PM",
            availabilityBanner = "Miraflores / San Isidro",
            petFriendly = true,
            ecoProducts = true,
            experienceYears = 4,
            punctuality = "99%",
            quotePreview = "Impecable. Dejó la cocina y baños como nuevos, súper puntual y de total confianza.",
            bio = listOf(
                "“¡Hola! Me tomo la limpieza de cada hogar como si fuera el mío. Me apasiona transformar cocinas y desinfectar baños a fondo, cuidando cada detalle y rincón difícil.”",
                "“Además, adoro a las mascotas (tengo dos perritos rescatados), por lo que siempre trabajo con productos amigables con ellos y con muchísimo cariño en hogares con animalitos.”"
            ),
            specialties = listOf(
                "Limpieza profunda de cocinas",
                "Tratamiento de pisos flotantes",
                "Cuidado con mascotas",
                "Planchado fino de camisas"
            ),
            coverageZones = listOf("Miraflores", "San Isidro", "Barranco", "Surco", "San Borja"),
            reviews = listOf(
                Review(
                    "r1",
                    "Lucía M.",
                    "LM",
                    "Parque Kennedy, Miraflores",
                    5,
                    "Hace 2 días • Reserva de 5 horas",
                    "Excelente trabajo en mi departamento frente a Parque Kennedy. Llegó 10 minutos antes, sumamente puntual y meticulosa con los vidrios y campana extractora."
                ),
                Review(
                    "r2",
                    "Carlos Romero",
                    "CR",
                    "San Isidro Financiero",
                    5,
                    "Hace 1 semana • Reserva recurrente",
                    "Muy respetuosa y organizada. Tengo un gatito temeroso y Rosa supo tratarlo con mucho cuidado. Las camisas quedaron planchadas con estándar de tintorería."
                )
            ),
            categories = listOf("estandar", "profunda", "planchado", "post-mudanza")
        ),
        Specialist(
            id = "maria-elena",
            name = "María Elena Quispe",
            shortName = "María Elena Quispe",
            age = 36,
            roleTitle = "Especialista Certificada",
            specialtySubtitle = "Especialista en Departamentos & Mascotas",
            hourlyRate = 22,
            rating = 4.90,
            reviewCount = 112,
            serviceCount = 128,
            district = "San Isidro",
            distanceKm = 2.1,
            avatarRes = R.drawable.maria_elena,
            availableToday = false,
            availabilityLabel = "Mañana desde las 8:00 AM",
            availabilityBanner = "San Isidro / Jesús María",
            petFriendly = true,
            ecoProducts = true,
            experienceYears = 5,
            punctuality = "98%",
            quotePreview = "Trató con mucho cariño a mi perrito y dejó mi dpto en San Isidro oliendo delicioso.",
            bio = listOf(
                "“Cuento con 5 años de experiencia manteniendo departamentos ejecutivos y familiares en San Isidro, Miraflores y Jesús María.”",
                "“Trabajo en armonía con perros y gatos, usando desinfectantes libres de aromas invasivos para cuidar su olfato.”"
            ),
            specialties = listOf(
                "Mantenimiento de departamentos",
                "Experta en hogares Pet Friendly",
                "Insumos hipoalergénicos",
                "Orden y tendido hotelero"
            ),
            coverageZones = listOf("San Isidro", "Miraflores", "Jesús María", "San Borja"),
            reviews = listOf(
                Review(
                    "m1",
                    "Andrea Larrea",
                    "AL",
                    "San Borja",
                    5,
                    "Ayer • Reserva de 4 horas",
                    "Pagué directo con Yape sin complicaciones. María Elena vino puntual y dejó la ropa planchada como de tintorería."
                )
            ),
            categories = listOf("estandar", "profunda")
        ),
        Specialist(
            id = "carmen-flores",
            name = "Carmen Flores",
            shortName = "Carmen Flores",
            age = 48,
            roleTitle = "Maestra de Hogar & Ropa",
            specialtySubtitle = "Experta en Hogar, Planchado & Ropa Delicada",
            hourlyRate = 20,
            rating = 4.85,
            reviewCount = 194,
            serviceCount = 210,
            district = "Surco",
            distanceKm = 3.4,
            avatarRes = R.drawable.carmen_flores,
            availableToday = true,
            availabilityLabel = "Viernes y Sábados libres",
            availabilityBanner = "Surco / San Borja / Barranco",
            petFriendly = false,
            ecoProducts = true,
            experienceYears = 8,
            punctuality = "99%",
            quotePreview = "Deja las camisas y sábanas impecables, además ordena closets con un método increíble.",
            bio = listOf(
                "“Soy especialista en cuidado textil, planchado fino de lino y algodón, y organización integral de hogares familiares.”",
                "“Más de 200 servicios realizados con puntualidad y total respeto por tus pertenencias.”"
            ),
            specialties = listOf(
                "Planchado de camisas y telas finas",
                "Organización de clósets",
                "Limpieza integral de casas",
                "Apoyo post-mudanza"
            ),
            coverageZones = listOf("Surco", "San Borja", "Barranco", "Miraflores"),
            reviews = listOf(
                Review(
                    "c1",
                    "Fabrizio Pacheco",
                    "FP",
                    "Surco Chacarilla",
                    5,
                    "Hace 4 días • Post-mudanza",
                    "Excelente servicio post-mudanza. Los pisos de parquet quedaron relucientes y las ventanas transparentes."
                )
            ),
            categories = listOf("estandar", "planchado", "post-mudanza")
        )
    )

    val testimonials = listOf(
        ClientTestimonial(
            "t1",
            5,
            "Hace 2 días",
            "Primera vez que uso una app para limpieza en Perú y la tranquilidad de ver su certificado policial es inigualable. Doña Rosa fue un 10.",
            "Gonzalo Cornejo",
            "GC",
            "Miraflores"
        ),
        ClientTestimonial(
            "t2",
            5,
            "Ayer",
            "Pagué directo con Yape sin complicaciones. María Elena vino puntual y dejó la ropa planchada como de tintorería.",
            "Andrea Larrea",
            "AL",
            "San Borja"
        ),
        ClientTestimonial(
            "t3",
            5,
            "Hace 4 días",
            "Excelente servicio post-mudanza. Los pisos de parquet quedaron relucientes y las ventanas transparentes.",
            "Fabrizio Pacheco",
            "FP",
            "Surco Chacarilla"
        )
    )

    val addresses = listOf(
        ClientAddress("addr-1", "Departamento Principal", "Av. Larco 743, Dpto 502", "Miraflores", "Parque Kennedy"),
        ClientAddress("addr-2", "Oficina Boutique", "Calle Los Conquistadores 412, Of. 301", "San Isidro", "Óvalo Gutiérrez"),
        ClientAddress("addr-3", "Casa Familiar", "Av. Caminos del Inca 1280", "Surco", "Chacarilla del Estanque")
    )

    val initialBookings = listOf(
        ClientBooking(
            id = "bk-1",
            code = "#LH-84920",
            pin = "4829",
            specialistId = "rosa-huaman",
            serviceTitle = "Limpieza Integral Doméstica",
            dateLabel = "Hoy, 22 Octubre",
            shiftLabel = "Mañana",
            timeRange = "8:00 AM - 12:00 PM",
            durationHours = 4,
            dormCount = 2,
            bathCount = 2,
            includeSupplies = false,
            includeIroning = false,
            address = addresses[0],
            accessNotes = "Timbre 4B en recepción. Dejar DNI en conserjería.",
            paymentMethod = PaymentMethodId.YAPE_PLIN,
            totalAmount = 101.0,
            stage = TrackingStage.EN_CAMINO,
            etaTime = "08:45 AM",
            etaMinutes = 18,
            transportMode = "Metropolitano + Caminando"
        )
    )

    val initialAvailableShifts = listOf(
        AvailableShift(
            id = "shift-1",
            title = "Limpieza Profunda de Cocina y Baños",
            district = "Miraflores",
            addressHint = "Av. José Pardo (cerca a Parque Kennedy)",
            distanceKm = 1.8,
            netPay = 102.0,
            hours = 4.5,
            timeLabel = "Hoy 2:30 PM",
            dayKey = "mar-22",
            clientName = "Claudia V.",
            clientRating = 4.9,
            petNote = "1 mascota amigable (perro chico)",
            suppliesNote = "Insumos completos en domicilio",
            homeSizeNote = "Depto. 115m² • 3 dorms",
            isUrgent = true,
            badgeLabel = "Nueva solicitud directa"
        ),
        AvailableShift(
            id = "shift-2",
            title = "Limpieza Estándar + Planchado",
            district = "San Isidro",
            addressHint = "Calle Los Conquistadores",
            distanceKm = 3.2,
            netPay = 85.0,
            hours = 4.0,
            timeLabel = "Mañana 8:00 AM",
            dayKey = "mie-23",
            clientName = "Esteban M.",
            clientRating = 4.95,
            suppliesNote = "Insumos provistos por el hogar",
            homeSizeNote = "Depto. 100m² • 2 dorms",
            badgeLabel = "Turno matutino programado"
        ),
        AvailableShift(
            id = "shift-3",
            title = "Mantenimiento de Departamento",
            district = "Surco",
            addressHint = "Chacarilla del Estanque",
            distanceKm = 4.1,
            netPay = 70.0,
            hours = 3.0,
            timeLabel = "Jueves 9:00 AM",
            dayKey = "jue-24",
            clientName = "Valeria S.",
            clientRating = 4.88,
            suppliesNote = "Insumos eco-friendly en casa",
            homeSizeNote = "Depto. 90m² • 2 dorms",
            badgeLabel = "Reserva anticipada"
        )
    )

    val initialScheduledShifts = listOf(
        ScheduledShift(
            id = "sch-1",
            dayKey = "mar-22",
            dayTitle = "Martes 22",
            title = "Limpieza Integral Doméstica",
            status = TrackingStage.CONFIRMADO,
            countdownLabel = "Próximo turno en 45 min",
            timeRange = "8:00 AM - 12:00 PM",
            hoursLabel = "4 horas de labor",
            clientName = "Mariana Costa",
            clientAvatarRes = R.drawable.mariana_costa,
            clientRating = 4.9,
            address = "Av. Larco 743, Dpto 502, Miraflores",
            district = "Miraflores",
            earnings = 96.0,
            payoutMethodLabel = "Acreditación Yape / Plin",
            payoutTimingLabel = "Inmediata al culminar",
            instructions = "“Timbre 4B en recepción. Dejar DNI en conserjería. Hay productos de limpieza en el lavadero.”",
            transitLabel = "A 12 mins en trayecto",
            pinCode = "8429"
        ),
        ScheduledShift(
            id = "sch-2",
            dayKey = "mar-22",
            dayTitle = "Martes 22",
            title = "Mantenimiento Ejecutivo",
            status = TrackingStage.CONFIRMADO,
            timeRange = "2:30 PM - 6:00 PM",
            hoursLabel = "3.5 hrs",
            clientName = "Roberto M.",
            clientAvatarRes = R.drawable.roberto_client,
            clientRating = 4.85,
            address = "Av. Camino Real 610, San Isidro",
            district = "San Isidro",
            earnings = 80.0,
            payoutMethodLabel = "Transferencia BCP",
            payoutTimingLabel = "Al culminar",
            instructions = "“Solicitar llave en portería indicando dpto 801.”",
            pinCode = "3104"
        ),
        ScheduledShift(
            id = "sch-3",
            dayKey = "mie-23",
            dayTitle = "Miércoles 23",
            title = "Limpieza Profunda + Vidrios",
            status = TrackingStage.CONFIRMADO,
            timeRange = "9:00 AM - 1:00 PM",
            hoursLabel = "4 hrs",
            clientName = "Lucía M.",
            clientAvatarRes = R.drawable.mariana_costa,
            clientRating = 5.0,
            address = "Calle Schell 340, Miraflores",
            district = "Miraflores",
            earnings = 96.0,
            payoutMethodLabel = "Acreditación Yape / Plin",
            payoutTimingLabel = "Inmediata al culminar",
            instructions = "“Priorizar cocina, campana y ventanales de sala.”",
            pinCode = "6712"
        ),
        ScheduledShift(
            id = "sch-4",
            dayKey = "vie-25",
            dayTitle = "Viernes 25",
            title = "Hogar y Planchado Semanal",
            status = TrackingStage.CONFIRMADO,
            timeRange = "8:30 AM - 1:30 PM",
            hoursLabel = "5 hrs",
            clientName = "Carlos Romero",
            clientAvatarRes = R.drawable.roberto_client,
            clientRating = 4.95,
            address = "Calle Las Begonias 490, San Isidro",
            district = "San Isidro",
            earnings = 120.0,
            payoutMethodLabel = "Acreditación Yape / Plin",
            payoutTimingLabel = "Inmediata al culminar",
            instructions = "“Hay 8 camisas para planchado en el cuarto de servicio.”",
            pinCode = "5518"
        )
    )

    val initialPayoutMethods = listOf(
        PayoutMethod("pm-yape", true, "Yape / Plin vinculado", "Instantáneo", "987 *** 321 • Verificado"),
        PayoutMethod("pm-bcp", false, "Cuenta BCP Soles", "Principal", "***-****-12 • Titular validada")
    )

    val initialTransactions = listOf(
        WalletTransaction(
            "tx-1",
            "Limpieza Integral - Mariana C.",
            "Miraflores • Hoy, 12:15 PM",
            96.0,
            true,
            "4 horas",
            tipAmount = 15.0,
            paidVia = "Pagado vía Yape"
        ),
        WalletTransaction("tx-2", "Limpieza Profunda - Carlos R.", "San Isidro • Ayer", 120.0, true, "5 horas"),
        WalletTransaction("tx-3", "Mantenimiento - Lucía M.", "Surco • Hace 2 días", 80.0, true, "3 horas"),
        WalletTransaction("tx-4", "Retiro a cuenta BCP ****4129", "18 Oct • Completado exitoso", 350.0, false, "Sin cargo")
    )

    val initialChatMessages = mapOf(
        "rosa-huaman" to listOf(
            ChatMessage("m1", false, "¡Buenos días Mariana! Ya salí rumbo a Av. Larco, llego en unos 18 minutos.", "08:27 AM"),
            ChatMessage("m2", true, "¡Gracias Rosa! El timbre es 4B en recepción, te esperan en conserjería.", "08:28 AM")
        ),
        "maria-elena" to listOf(
            ChatMessage("m3", false, "Hola Mariana, encantada de ayudarte mañana con la limpieza de tu departamento.", "Ayer")
        ),
        "carmen-flores" to listOf(
            ChatMessage("m4", false, "Hola, tengo disponibilidad este viernes y sábado para limpieza y planchado.", "Hace 2 h")
        )
    )
}
