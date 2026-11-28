package pe.limpiahogar.app.viewmodel

import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import pe.limpiahogar.app.R
import pe.limpiahogar.app.model.AppMode
import pe.limpiahogar.app.model.AvailableShift
import pe.limpiahogar.app.model.ChatMessage
import pe.limpiahogar.app.model.ClientAddress
import pe.limpiahogar.app.model.ClientBooking
import pe.limpiahogar.app.model.ClientSubView
import pe.limpiahogar.app.model.ClientTab
import pe.limpiahogar.app.model.MockData
import pe.limpiahogar.app.model.PaymentMethodId
import pe.limpiahogar.app.model.PayoutMethod
import pe.limpiahogar.app.model.ProTab
import pe.limpiahogar.app.model.ScheduledShift
import pe.limpiahogar.app.model.Specialist
import pe.limpiahogar.app.model.TrackingStage
import pe.limpiahogar.app.model.WalletTransaction
import kotlin.random.Random

data class LimpiaHogarUiState(
    val mode: AppMode = AppMode.CLIENT,
    val clientTab: ClientTab = ClientTab.INICIO,
    val clientSubView: ClientSubView = ClientSubView.NONE,
    val proTab: ProTab = ProTab.SERVICIOS,
    val specialists: List<Specialist> = MockData.specialists,
    val selectedSpecialist: Specialist = MockData.specialists.first(),
    val preselectedServiceTitle: String = "Limpieza Integral Doméstica",
    val selectedDistrict: String = "Miraflores",
    val addresses: List<ClientAddress> = MockData.addresses,
    val activeAddress: ClientAddress = MockData.addresses.first(),
    val bookings: List<ClientBooking> = MockData.initialBookings,
    val proOnline: Boolean = true,
    val availableShifts: List<AvailableShift> = MockData.initialAvailableShifts,
    val scheduledShifts: List<ScheduledShift> = MockData.initialScheduledShifts,
    val availableBalance: Double = 480.0,
    val weeklyEarnings: Double = 720.0,
    val payoutMethods: List<PayoutMethod> = MockData.initialPayoutMethods,
    val transactions: List<WalletTransaction> = MockData.initialTransactions,
    val chatSpecialist: Specialist? = null,
    val chatMessages: Map<String, List<ChatMessage>> = MockData.initialChatMessages,
    val snackbarMessage: String? = null
)

class LimpiaHogarViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(LimpiaHogarUiState())
    val uiState: StateFlow<LimpiaHogarUiState> = _uiState.asStateFlow()

    fun setMode(mode: AppMode) {
        _uiState.update {
            it.copy(
                mode = mode,
                clientSubView = ClientSubView.NONE,
                snackbarMessage = if (mode == AppMode.PRO) {
                    "Cambiaste a LimpiaHogar Pro (Rosa Huamán)"
                } else {
                    "Cambiaste a LimpiaHogar Cliente (Mariana)"
                }
            )
        }
    }

    fun selectClientTab(tab: ClientTab) {
        _uiState.update { it.copy(clientTab = tab, clientSubView = ClientSubView.NONE) }
    }

    fun selectProTab(tab: ProTab) {
        _uiState.update { it.copy(proTab = tab) }
    }

    fun openSpecialistProfile(specialist: Specialist) {
        _uiState.update {
            it.copy(
                selectedSpecialist = specialist,
                clientSubView = ClientSubView.PERFIL_PROFESIONAL
            )
        }
    }

    fun openBookingFlow(specialist: Specialist, serviceTitle: String = "Limpieza Integral Doméstica") {
        _uiState.update {
            it.copy(
                selectedSpecialist = specialist,
                preselectedServiceTitle = serviceTitle,
                clientSubView = ClientSubView.RESERVAR_SERVICIO
            )
        }
    }

    fun backFromSubView() {
        _uiState.update { it.copy(clientSubView = ClientSubView.NONE) }
    }

    fun selectDistrict(district: String) {
        _uiState.update { it.copy(selectedDistrict = district) }
    }

    fun selectAddress(address: ClientAddress) {
        _uiState.update {
            it.copy(
                activeAddress = address,
                selectedDistrict = address.district,
                snackbarMessage = "Dirección actualizada: ${address.street}"
            )
        }
    }

    fun addAddress(label: String, street: String, district: String, reference: String) {
        val newAddr = ClientAddress(
            id = "addr-${System.currentTimeMillis()}",
            label = label.ifBlank { "Mi dirección" },
            street = street,
            district = district,
            reference = reference.ifBlank { "Lima Metropolitana" }
        )
        _uiState.update {
            it.copy(
                addresses = listOf(newAddr) + it.addresses,
                activeAddress = newAddr,
                selectedDistrict = district,
                snackbarMessage = "Dirección agregada: $street"
            )
        }
    }

    fun confirmBooking(
        specialist: Specialist,
        serviceTitle: String,
        dateLabel: String,
        shiftLabel: String,
        timeRange: String,
        durationHours: Int,
        dormCount: Int,
        bathCount: Int,
        includeSupplies: Boolean,
        includeIroning: Boolean,
        accessNotes: String,
        paymentMethod: PaymentMethodId,
        totalAmount: Double
    ) {
        val pin = Random.nextInt(1000, 9999).toString()
        val code = "#LH-${Random.nextInt(10000, 99999)}"
        val currentAddr = _uiState.value.activeAddress

        val newBooking = ClientBooking(
            id = "bk-${System.currentTimeMillis()}",
            code = code,
            pin = pin,
            specialistId = specialist.id,
            serviceTitle = serviceTitle,
            dateLabel = dateLabel,
            shiftLabel = shiftLabel,
            timeRange = timeRange,
            durationHours = durationHours,
            dormCount = dormCount,
            bathCount = bathCount,
            includeSupplies = includeSupplies,
            includeIroning = includeIroning,
            address = currentAddr,
            accessNotes = accessNotes.ifBlank { "Timbre en recepción. Dejar DNI en conserjería." },
            paymentMethod = paymentMethod,
            totalAmount = totalAmount,
            stage = TrackingStage.CONFIRMADO,
            etaTime = if (shiftLabel == "Mañana") "08:00 AM" else "02:00 PM",
            etaMinutes = 25,
            transportMode = "Ruta verificada GPS"
        )

        val extraShift = if (specialist.id == "rosa-huaman") {
            ScheduledShift(
                id = "sch-${System.currentTimeMillis()}",
                dayKey = "mar-22",
                dayTitle = dateLabel,
                title = serviceTitle,
                status = TrackingStage.CONFIRMADO,
                countdownLabel = "Nueva reserva confirmada",
                timeRange = timeRange,
                hoursLabel = "$durationHours horas de labor",
                clientName = "Mariana Costa",
                clientAvatarRes = R.drawable.mariana_costa,
                clientRating = 4.95,
                address = "${currentAddr.street}, ${currentAddr.district}",
                district = currentAddr.district,
                earnings = totalAmount - 5.0,
                payoutMethodLabel = if (paymentMethod == PaymentMethodId.YAPE_PLIN) {
                    "Acreditación Yape / Plin"
                } else {
                    "Pago protegido"
                },
                payoutTimingLabel = "Inmediata al culminar",
                instructions = "“${newBooking.accessNotes}”",
                pinCode = pin
            )
        } else null

        _uiState.update { state ->
            state.copy(
                bookings = listOf(newBooking) + state.bookings,
                scheduledShifts = if (extraShift != null) {
                    listOf(extraShift) + state.scheduledShifts
                } else state.scheduledShifts,
                clientSubView = ClientSubView.NONE,
                clientTab = ClientTab.RESERVAS,
                snackbarMessage = "¡Reserva $code confirmada con éxito!"
            )
        }
    }

    fun advanceBookingStage(bookingId: String, nextStage: TrackingStage) {
        _uiState.update { state ->
            state.copy(
                bookings = state.bookings.map { b ->
                    if (b.id == bookingId) b.copy(stage = nextStage) else b
                },
                snackbarMessage = "Estado actualizado: ${nextStage.label}"
            )
        }
    }

    fun toggleProOnline() {
        _uiState.update { state ->
            val next = !state.proOnline
            state.copy(
                proOnline = next,
                snackbarMessage = if (next) "Conectada para servicios" else "Disponibilidad en pausa"
            )
        }
    }

    fun acceptProShift(shift: AvailableShift) {
        val scheduled = ScheduledShift(
            id = "sch-${System.currentTimeMillis()}",
            dayKey = shift.dayKey,
            dayTitle = shift.timeLabel,
            title = shift.title,
            status = TrackingStage.CONFIRMADO,
            countdownLabel = if (shift.isUrgent) "Nuevo turno aceptado" else null,
            timeRange = shift.timeLabel,
            hoursLabel = "${shift.hours} horas de labor",
            clientName = shift.clientName,
            clientAvatarRes = R.drawable.mariana_costa,
            clientRating = shift.clientRating,
            address = "${shift.addressHint}, ${shift.district}",
            district = shift.district,
            earnings = shift.netPay,
            payoutMethodLabel = "Acreditación Yape / Plin",
            payoutTimingLabel = "Inmediata al culminar",
            instructions = "“${shift.suppliesNote}. ${shift.homeSizeNote}.”",
            transitLabel = "A ${shift.distanceKm} km de tu ubicación",
            pinCode = Random.nextInt(1000, 9999).toString()
        )
        _uiState.update { state ->
            state.copy(
                availableShifts = state.availableShifts.filterNot { it.id == shift.id },
                scheduledShifts = listOf(scheduled) + state.scheduledShifts,
                snackbarMessage = "Turno aceptado: ${shift.title} (S/ ${shift.netPay.toInt()})"
            )
        }
    }

    fun advanceProShiftStatus(shiftId: String) {
        val state = _uiState.value
        val target = state.scheduledShifts.find { it.id == shiftId } ?: return
        val order = TrackingStage.entries
        val nextIdx = (order.indexOf(target.status) + 1).coerceAtMost(order.lastIndex)
        val nextStatus = order[nextIdx]

        var updatedBalance = state.availableBalance
        var updatedWeekly = state.weeklyEarnings
        var updatedTx = state.transactions

        if (nextStatus == TrackingStage.FINALIZADO && target.status != TrackingStage.FINALIZADO) {
            updatedBalance += target.earnings
            updatedWeekly += target.earnings
            updatedTx = listOf(
                WalletTransaction(
                    id = "tx-${System.currentTimeMillis()}",
                    title = "${target.title} - ${target.clientName}",
                    subtitle = "${target.district} • Ahora",
                    amount = target.earnings,
                    isCredit = true,
                    durationOrStatus = target.hoursLabel,
                    paidVia = "Acreditación inmediata"
                )
            ) + updatedTx
        }

        _uiState.update { cur ->
            cur.copy(
                scheduledShifts = cur.scheduledShifts.map { s ->
                    if (s.id == shiftId) s.copy(status = nextStatus) else s
                },
                bookings = if (shiftId == "sch-1") {
                    cur.bookings.mapIndexed { idx, b ->
                        if (idx == 0) b.copy(stage = nextStatus) else b
                    }
                } else cur.bookings,
                availableBalance = updatedBalance,
                weeklyEarnings = updatedWeekly,
                transactions = updatedTx,
                snackbarMessage = when (nextStatus) {
                    TrackingStage.EN_CAMINO -> "Viaje iniciado rumbo a ${target.district}."
                    TrackingStage.EN_CURSO -> "Limpieza marcada en curso."
                    TrackingStage.FINALIZADO -> "¡Turno completado! +S/ ${target.earnings.toInt()} acreditados."
                    else -> "Estado actualizado"
                }
            )
        }
    }

    fun withdrawFunds(amount: Double, targetLabel: String) {
        _uiState.update { state ->
            val newBal = (state.availableBalance - amount).coerceAtLeast(0.0)
            val tx = WalletTransaction(
                id = "tx-${System.currentTimeMillis()}",
                title = "Retiro a $targetLabel",
                subtitle = "Hoy • Transferencia instantánea",
                amount = amount,
                isCredit = false,
                durationOrStatus = "Sin cargo"
            )
            state.copy(
                availableBalance = newBal,
                transactions = listOf(tx) + state.transactions,
                snackbarMessage = "Transferencia de S/ ${String.format("%.2f", amount)} a $targetLabel procesada."
            )
        }
    }

    fun addPayoutMethod(title: String, account: String) {
        val pm = PayoutMethod(
            id = "pm-${System.currentTimeMillis()}",
            isYape = title.contains("yape", ignoreCase = true) || title.contains("plin", ignoreCase = true),
            title = title,
            badge = "Verificado",
            details = "$account • Titular validada"
        )
        _uiState.update { state ->
            state.copy(
                payoutMethods = state.payoutMethods + pm,
                snackbarMessage = "Método de cobro \"$title\" vinculado."
            )
        }
    }

    fun openChat(specialist: Specialist) {
        _uiState.update { it.copy(chatSpecialist = specialist) }
    }

    fun closeChat() {
        _uiState.update { it.copy(chatSpecialist = null) }
    }

    fun sendChatMessage(text: String) {
        val spec = _uiState.value.chatSpecialist ?: return
        val userMsg = ChatMessage("m-${System.currentTimeMillis()}", true, text, "Ahora")
        val replyMsg = ChatMessage(
            "m-r-${System.currentTimeMillis() + 1}",
            false,
            "¡Recibido! Muchas gracias por avisarme, nos vemos pronto.",
            "Ahora"
        )
        _uiState.update { state ->
            val existing = state.chatMessages[spec.id].orEmpty()
            state.copy(
                chatMessages = state.chatMessages + (spec.id to (existing + userMsg + replyMsg))
            )
        }
    }

    fun showToast(message: String) {
        _uiState.update { it.copy(snackbarMessage = message) }
    }

    fun clearToast() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
