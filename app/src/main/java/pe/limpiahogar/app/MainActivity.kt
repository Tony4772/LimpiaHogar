package pe.limpiahogar.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.lifecycle.viewmodel.compose.viewModel
import pe.limpiahogar.app.model.*
import pe.limpiahogar.app.ui.components.*
import pe.limpiahogar.app.ui.screens.client.*
import pe.limpiahogar.app.ui.screens.pro.*
import pe.limpiahogar.app.ui.theme.LimpiaColors
import pe.limpiahogar.app.ui.theme.LimpiaHogarTheme
import pe.limpiahogar.app.viewmodel.LimpiaHogarViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            LimpiaHogarTheme {
                LimpiaHogarApp()
            }
        }
    }
}

@Composable
fun LimpiaHogarApp(viewModel: LimpiaHogarViewModel = viewModel()) {
    val state by viewModel.uiState.collectAsState()
    val snackbarHostState = remember { SnackbarHostState() }

    var showAddressDialog by remember { mutableStateOf(false) }
    var showNotificationsDialog by remember { mutableStateOf(false) }

    LaunchedEffect(state.snackbarMessage) {
        state.snackbarMessage?.let { msg ->
            snackbarHostState.showSnackbar(msg)
            viewModel.clearToast()
        }
    }

    if (state.mode == AppMode.CLIENT && state.clientSubView != ClientSubView.NONE) {
        BackHandler {
            viewModel.backFromSubView()
        }
    }

    val isClientStackView = state.mode == AppMode.CLIENT && state.clientSubView != ClientSubView.NONE

    Scaffold(
        containerColor = LimpiaColors.Surface,
        snackbarHost = { SnackbarHost(hostState = snackbarHostState) },
        topBar = {
            if (state.mode == AppMode.CLIENT) {
                when (state.clientSubView) {
                    ClientSubView.PERFIL_PROFESIONAL -> StackTopBar(
                        title = state.selectedSpecialist.shortName,
                        onBack = { viewModel.backFromSubView() },
                        onProfileClick = { viewModel.selectClientTab(ClientTab.MI_PERFIL) }
                    )
                    ClientSubView.RESERVAR_SERVICIO -> StackTopBar(
                        title = "Reservar Servicio",
                        onBack = { viewModel.backFromSubView() },
                        onProfileClick = { viewModel.selectClientTab(ClientTab.MI_PERFIL) }
                    )
                    ClientSubView.NONE -> ClientTopBar(
                        activeAddress = state.activeAddress,
                        sectionLabel = state.clientTab.label,
                        onAddressClick = { showAddressDialog = true },
                        onNotificationsClick = { showNotificationsDialog = true },
                        onProfileClick = { viewModel.selectClientTab(ClientTab.MI_PERFIL) }
                    )
                }
            } else {
                ProTopBar(
                    sectionLabel = state.proTab.label,
                    isOnline = state.proOnline,
                    onToggleOnline = { viewModel.toggleProOnline() },
                    onNotificationsClick = { showNotificationsDialog = true },
                    onAccountClick = { viewModel.selectProTab(ProTab.MI_CUENTA) }
                )
            }
        },
        bottomBar = {
            if (!isClientStackView) {
                if (state.mode == AppMode.CLIENT) {
                    ClientBottomBar(
                        currentTab = state.clientTab,
                        onSelectTab = { viewModel.selectClientTab(it) }
                    )
                } else {
                    ProBottomBar(
                        currentTab = state.proTab,
                        onSelectTab = { viewModel.selectProTab(it) }
                    )
                }
            }
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            if (state.mode == AppMode.CLIENT) {
                when (state.clientSubView) {
                    ClientSubView.PERFIL_PROFESIONAL -> PerfilProfesionalScreen(
                        specialist = state.selectedSpecialist,
                        onBook = { spec -> viewModel.openBookingFlow(spec) },
                        onOpenChat = { spec -> viewModel.openChat(spec) }
                    )
                    ClientSubView.RESERVAR_SERVICIO -> ReservarServicioScreen(
                        specialist = state.selectedSpecialist,
                        serviceTitle = state.preselectedServiceTitle,
                        activeAddress = state.activeAddress,
                        onEditAddress = { showAddressDialog = true },
                        onConfirmBooking = { spec, serviceTitle, dateLabel, shiftLabel, timeRange, durationHours, dormCount, bathCount, includeSupplies, includeIroning, accessNotes, paymentMethod, totalAmount ->
                            viewModel.confirmBooking(
                                specialist = spec,
                                serviceTitle = serviceTitle,
                                dateLabel = dateLabel,
                                shiftLabel = shiftLabel,
                                timeRange = timeRange,
                                durationHours = durationHours,
                                dormCount = dormCount,
                                bathCount = bathCount,
                                includeSupplies = includeSupplies,
                                includeIroning = includeIroning,
                                accessNotes = accessNotes,
                                paymentMethod = paymentMethod,
                                totalAmount = totalAmount
                            )
                        }
                    )
                    ClientSubView.NONE -> when (state.clientTab) {
                        ClientTab.INICIO -> InicioScreen(
                            specialists = state.specialists,
                            activeAddress = state.activeAddress,
                            selectedDistrict = state.selectedDistrict,
                            onSelectDistrict = { viewModel.selectDistrict(it) },
                            onOpenAddressDialog = { showAddressDialog = true },
                            onViewSpecialist = { viewModel.openSpecialistProfile(it) },
                            onBookSpecialist = { spec, title -> viewModel.openBookingFlow(spec, title) },
                            onOpenChat = { viewModel.openChat(it) },
                            onViewAllSpecialists = { viewModel.selectClientTab(ClientTab.PROFESIONALES) }
                        )
                        ClientTab.PROFESIONALES -> ProfesionalesScreen(
                            specialists = state.specialists,
                            selectedDistrict = state.selectedDistrict,
                            onSelectDistrict = { viewModel.selectDistrict(it) },
                            onViewSpecialist = { viewModel.openSpecialistProfile(it) },
                            onBookSpecialist = { spec, title -> viewModel.openBookingFlow(spec, title) },
                            onOpenChat = { viewModel.openChat(it) }
                        )
                        ClientTab.RESERVAS -> SeguimientoScreen(
                            bookings = state.bookings,
                            specialists = state.specialists,
                            onAdvanceStage = { id, next -> viewModel.advanceBookingStage(id, next) },
                            onOpenChat = { viewModel.openChat(it) },
                            onShowToast = { viewModel.showToast(it) }
                        )
                        ClientTab.MI_PERFIL -> MiPerfilClientScreen(
                            activeAddress = state.activeAddress,
                            bookingsCount = state.bookings.size,
                            onManageAddresses = { showAddressDialog = true },
                            onSwitchToPro = { viewModel.setMode(AppMode.PRO) },
                            onShowToast = { viewModel.showToast(it) }
                        )
                    }
                }
            } else {
                when (state.proTab) {
                    ProTab.SERVICIOS -> TurnosDisponiblesScreen(
                        isOnline = state.proOnline,
                        availableShifts = state.availableShifts,
                        onToggleOnline = { viewModel.toggleProOnline() },
                        onAcceptShift = { viewModel.acceptProShift(it) },
                        onShowToast = { viewModel.showToast(it) }
                    )
                    ProTab.AGENDA -> MiAgendaScreen(
                        scheduledShifts = state.scheduledShifts,
                        onAdvanceShiftStatus = { viewModel.advanceProShiftStatus(it) },
                        onOpenChatWithMariana = {
                            val rosa = state.specialists.first()
                            viewModel.openChat(rosa)
                        },
                        onShowToast = { viewModel.showToast(it) }
                    )
                    ProTab.GANANCIAS -> MisGananciasScreen(
                        availableBalance = state.availableBalance,
                        weeklyEarnings = state.weeklyEarnings,
                        payoutMethods = state.payoutMethods,
                        transactions = state.transactions,
                        onWithdraw = { amount, target -> viewModel.withdrawFunds(amount, target) },
                        onAddPayoutMethod = { title, account -> viewModel.addPayoutMethod(title, account) }
                    )
                    ProTab.MI_CUENTA -> MiPerfilProScreen(
                        rosaProfile = state.specialists.first(),
                        onSwitchToClient = { viewModel.setMode(AppMode.CLIENT) },
                        onShowToast = { viewModel.showToast(it) }
                    )
                }
            }
        }
    }

    if (showAddressDialog) {
        AddressDialog(
            addresses = state.addresses,
            activeAddressId = state.activeAddress.id,
            onSelect = { viewModel.selectAddress(it) },
            onAdd = { label, street, district, reference ->
                viewModel.addAddress(label, street, district, reference)
            },
            onDismiss = { showAddressDialog = false }
        )
    }

    if (showNotificationsDialog) {
        NotificationsDialog(
            mode = state.mode,
            onSwitchMode = {
                viewModel.setMode(
                    if (state.mode == AppMode.CLIENT) AppMode.PRO else AppMode.CLIENT
                )
            },
            onDismiss = { showNotificationsDialog = false }
        )
    }

    state.chatSpecialist?.let { chatSpec ->
        LiveChatDialog(
            specialist = chatSpec,
            messages = state.chatMessages[chatSpec.id].orEmpty(),
            onSend = { text -> viewModel.sendChatMessage(text) },
            onDismiss = { viewModel.closeChat() }
        )
    }
}
