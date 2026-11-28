package pe.limpiahogar.app.ui.screens.client

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import pe.limpiahogar.app.R
import pe.limpiahogar.app.model.ClientBooking
import pe.limpiahogar.app.model.Specialist
import pe.limpiahogar.app.model.TrackingStage
import pe.limpiahogar.app.ui.theme.LimpiaColors

@Composable
fun SeguimientoScreen(
    bookings: List<ClientBooking>,
    specialists: List<Specialist>,
    onAdvanceStage: (String, TrackingStage) -> Unit,
    onOpenChat: (Specialist) -> Unit,
    onShowToast: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    var selectedId by remember(bookings) { mutableStateOf(bookings.firstOrNull()?.id.orEmpty()) }
    val activeBooking = bookings.find { it.id == selectedId } ?: bookings.firstOrNull()
    var showSosDialog by remember { mutableStateOf(false) }
    var showRescheduleDialog by remember { mutableStateOf(false) }

    val clipboardManager = LocalClipboardManager.current

    if (activeBooking == null) {
        Box(modifier = modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            Text("Aún no tienes reservas activas.")
        }
        return
    }

    val specialist = specialists.find { it.id == activeBooking.specialistId } ?: specialists.first()
    val stages = TrackingStage.entries
    val currentStageIdx = stages.indexOf(activeBooking.stage).coerceAtLeast(0)

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(LimpiaColors.Surface),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        if (bookings.size > 1) {
            item {
                LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    items(bookings) { b ->
                        val selected = b.id == activeBooking.id
                        FilterChip(
                            selected = selected,
                            onClick = { selectedId = b.id },
                            label = { Text("${b.code} • ${b.dateLabel}") }
                        )
                    }
                }
            }
        }

        // ETA & Stage Tracker Card
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.Primary)
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(
                                text = "RESERVA ${activeBooking.code}",
                                style = MaterialTheme.typography.labelSmall,
                                color = LimpiaColors.PrimaryFixed
                            )
                            Text(
                                text = when (activeBooking.stage) {
                                    TrackingStage.CONFIRMADO -> "Confirmado para ${activeBooking.etaTime}"
                                    TrackingStage.EN_CAMINO -> "Llegada estimada ${activeBooking.etaTime}"
                                    TrackingStage.EN_CURSO -> "Servicio en progreso"
                                    TrackingStage.FINALIZADO -> "Servicio completado"
                                },
                                style = MaterialTheme.typography.titleLarge,
                                color = Color.White
                            )
                            Text(
                                text = if (activeBooking.stage == TrackingStage.EN_CAMINO) {
                                    "En ${activeBooking.etaMinutes} min • ${activeBooking.transportMode}"
                                } else {
                                    "${activeBooking.dateLabel} • ${activeBooking.timeRange}"
                                },
                                fontSize = 12.sp,
                                color = LimpiaColors.OnPrimaryContainer
                            )
                        }
                        if (currentStageIdx < stages.lastIndex) {
                            OutlinedButton(
                                onClick = {
                                    onAdvanceStage(activeBooking.id, stages[currentStageIdx + 1])
                                },
                                border = BorderStroke(1.dp, Color.White.copy(alpha = 0.7f)),
                                colors = ButtonDefaults.outlinedButtonColors(contentColor = Color.White),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Text("Simular avance", fontSize = 11.sp)
                            }
                        }
                    }

                    // 4-Step Progress Row
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        stages.forEachIndexed { idx, stage ->
                            val reached = idx <= currentStageIdx
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                modifier = Modifier.weight(1f)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(26.dp)
                                        .clip(CircleShape)
                                        .background(
                                            if (reached) LimpiaColors.PrimaryFixed
                                            else Color.White.copy(alpha = 0.2f)
                                        ),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Icon(
                                        imageVector = if (reached) Icons.Filled.Check else Icons.Filled.Circle,
                                        contentDescription = null,
                                        tint = if (reached) LimpiaColors.OnPrimaryFixed else Color.White.copy(alpha = 0.6f),
                                        modifier = Modifier.size(14.dp)
                                    )
                                }
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(
                                    text = stage.label,
                                    fontSize = 10.sp,
                                    fontWeight = if (reached) FontWeight.Bold else FontWeight.Normal,
                                    color = if (reached) Color.White else Color.White.copy(alpha = 0.7f)
                                )
                            }
                        }
                    }
                }
            }
        }

        // Security PIN Card
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.TertiaryFixed.copy(alpha = 0.55f)),
                border = BorderStroke(1.dp, LimpiaColors.TertiaryFixedDim)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
                        Box(
                            modifier = Modifier
                                .size(42.dp)
                                .clip(RoundedCornerShape(12.dp))
                                .background(LimpiaColors.Tertiary),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(Icons.Filled.Shield, contentDescription = null, tint = Color.White)
                        }
                        Spacer(modifier = Modifier.width(12.dp))
                        Column {
                            Text(
                                text = "CÓDIGO PIN DE INGRESO",
                                style = MaterialTheme.typography.labelSmall,
                                color = LimpiaColors.OnTertiaryFixedVariant
                            )
                            Text(
                                text = "#${activeBooking.pin}",
                                style = MaterialTheme.typography.headlineMedium,
                                color = LimpiaColors.OnTertiaryFixed
                            )
                            Text(
                                text = "Solicita este código a tu especialista al llegar.",
                                fontSize = 11.sp,
                                color = LimpiaColors.OnTertiaryFixedVariant
                            )
                        }
                    }
                    FilledTonalButton(
                        onClick = {
                            clipboardManager.setText(AnnotatedString(activeBooking.pin))
                            onShowToast("Código PIN #${activeBooking.pin} copiado")
                        }
                    ) {
                        Icon(Icons.Filled.ContentCopy, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("Copiar", fontSize = 12.sp)
                    }
                }
            }
        }

        // Live Miraflores Map
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
            ) {
                Column {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(180.dp)
                    ) {
                        Image(
                            painter = painterResource(R.drawable.miraflores_map),
                            contentDescription = "Mapa de seguimiento en Miraflores",
                            contentScale = ContentScale.Crop,
                            modifier = Modifier.fillMaxSize()
                        )
                        Surface(
                            modifier = Modifier
                                .align(Alignment.TopStart)
                                .padding(12.dp),
                            shape = CircleShape,
                            color = LimpiaColors.SurfaceContainerLowest
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Icon(
                                    Icons.Filled.Home,
                                    contentDescription = null,
                                    tint = LimpiaColors.Primary,
                                    modifier = Modifier.size(14.dp)
                                )
                                Spacer(modifier = Modifier.width(4.dp))
                                Text("Tu Domicilio", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                        Surface(
                            modifier = Modifier
                                .align(Alignment.BottomEnd)
                                .padding(12.dp),
                            shape = RoundedCornerShape(12.dp),
                            color = LimpiaColors.Primary
                        ) {
                            Text(
                                text = "GPS en vivo • ${activeBooking.address.district}",
                                color = Color.White,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.SemiBold,
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                            )
                        }
                    }
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(14.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(Icons.Filled.LocationOn, contentDescription = null, tint = LimpiaColors.Primary)
                        Spacer(modifier = Modifier.width(8.dp))
                        Column {
                            Text(activeBooking.address.street, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                            Text(
                                "${activeBooking.address.district} • ${activeBooking.address.reference}",
                                fontSize = 12.sp,
                                color = LimpiaColors.OnSurfaceVariant
                            )
                        }
                    }
                }
            }
        }

        // Specialist Contact Card
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
            ) {
                Column(
                    modifier = Modifier.padding(14.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Image(
                            painter = painterResource(specialist.avatarRes),
                            contentDescription = specialist.shortName,
                            contentScale = ContentScale.Crop,
                            modifier = Modifier
                                .size(54.dp)
                                .clip(RoundedCornerShape(14.dp))
                        )
                        Spacer(modifier = Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Text(specialist.shortName, style = MaterialTheme.typography.titleMedium)
                                Spacer(modifier = Modifier.width(4.dp))
                                Icon(
                                    Icons.Filled.Verified,
                                    contentDescription = null,
                                    tint = LimpiaColors.Primary,
                                    modifier = Modifier.size(16.dp)
                                )
                            }
                            Text(
                                "${specialist.roleTitle} • ★ ${specialist.rating}",
                                fontSize = 12.sp,
                                color = LimpiaColors.OnSurfaceVariant
                            )
                        }
                    }
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        OutlinedButton(
                            onClick = { onShowToast("Conectando llamada segura enmascarada con ${specialist.shortName}...") },
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Icon(Icons.Filled.Call, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("Llamada segura", fontSize = 12.sp)
                        }
                        Button(
                            onClick = { onOpenChat(specialist) },
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(12.dp),
                            colors = ButtonDefaults.buttonColors(containerColor = LimpiaColors.Primary)
                        ) {
                            Icon(Icons.Filled.Chat, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("Chat en vivo", fontSize = 12.sp)
                        }
                    }
                }
            }
        }

        // Booking Summary & SOS / Help Actions
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
            ) {
                Column(
                    modifier = Modifier.padding(14.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text("Detalle de reserva ${activeBooking.code}", style = MaterialTheme.typography.titleMedium)
                    Text("Servicio: ${activeBooking.serviceTitle}", fontSize = 13.sp)
                    Text(
                        "Duración: ${activeBooking.durationHours} hrs • ${activeBooking.dormCount} dorms, ${activeBooking.bathCount} baños",
                        fontSize = 13.sp,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                    Text(
                        "Pago (${activeBooking.paymentMethod.title}): S/ ${String.format("%.2f", activeBooking.totalAmount)}",
                        fontSize = 13.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = LimpiaColors.Primary
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        OutlinedButton(
                            onClick = { showSosDialog = true },
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(12.dp),
                            colors = ButtonDefaults.outlinedButtonColors(contentColor = LimpiaColors.Error),
                            border = BorderStroke(1.dp, LimpiaColors.Error.copy(alpha = 0.5f))
                        ) {
                            Icon(Icons.Filled.Warning, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("SOS 24/7", fontSize = 12.sp)
                        }
                        OutlinedButton(
                            onClick = { showRescheduleDialog = true },
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Icon(Icons.Filled.SupportAgent, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("Reprogramar", fontSize = 12.sp)
                        }
                    }
                }
            }
        }
    }

    if (showSosDialog) {
        AlertDialog(
            onDismissRequest = { showSosDialog = false },
            containerColor = LimpiaColors.SurfaceContainerLowest,
            title = { Text("Asistencia SOS 24/7") },
            text = {
                Text("Nuestro equipo de seguridad en Lima monitorea tu servicio en tiempo real. ¿Deseas activar una llamada inmediata de soporte o reportar una incidencia?")
            },
            confirmButton = {
                Button(
                    onClick = {
                        showSosDialog = false
                        onShowToast("Central de Seguridad Lima alertada. Te llamaremos en segundos.")
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = LimpiaColors.Error)
                ) {
                    Text("Contactar Central")
                }
            },
            dismissButton = {
                TextButton(onClick = { showSosDialog = false }) { Text("Cancelar") }
            }
        )
    }

    if (showRescheduleDialog) {
        AlertDialog(
            onDismissRequest = { showRescheduleDialog = false },
            containerColor = LimpiaColors.SurfaceContainerLowest,
            title = { Text("Reprogramar o solicitar ayuda") },
            text = {
                Text("Puedes reprogramar la reserva ${activeBooking.code} sin penalidad hasta 2 horas antes del turno programado.")
            },
            confirmButton = {
                Button(
                    onClick = {
                        showRescheduleDialog = false
                        onShowToast("Solicitud de soporte enviada para ${activeBooking.code}")
                    }
                ) {
                    Text("Solicitar cambio")
                }
            },
            dismissButton = {
                TextButton(onClick = { showRescheduleDialog = false }) { Text("Cerrar") }
            }
        )
    }
}
