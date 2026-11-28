package pe.limpiahogar.app.ui.screens.pro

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
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import pe.limpiahogar.app.R
import pe.limpiahogar.app.model.ScheduledShift
import pe.limpiahogar.app.model.TrackingStage
import pe.limpiahogar.app.ui.theme.LimpiaColors

@Composable
fun MiAgendaScreen(
    scheduledShifts: List<ScheduledShift>,
    onAdvanceShiftStatus: (String) -> Unit,
    onOpenChatWithMariana: () -> Unit,
    onShowToast: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val weekDays = listOf(
        "lun-21" to "Lun 21",
        "mar-22" to "Mar 22",
        "mie-23" to "Mié 23",
        "jue-24" to "Jue 24",
        "vie-25" to "Vie 25",
        "sab-26" to "Sáb 26"
    )
    var selectedDay by remember { mutableStateOf("mar-22") }
    var credentialPinShift by remember { mutableStateOf<ScheduledShift?>(null) }

    val dayShifts = remember(scheduledShifts, selectedDay) {
        scheduledShifts.filter { it.dayKey == selectedDay }
    }

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(LimpiaColors.Surface),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Motivational Banner
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.Primary)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            "AGENDA SEMANAL • OCTUBRE",
                            style = MaterialTheme.typography.labelSmall,
                            color = LimpiaColors.PrimaryFixed
                        )
                        Text(
                            "¡Gran semana, Rosa!",
                            style = MaterialTheme.typography.titleLarge,
                            color = Color.White
                        )
                        Text(
                            "Tienes ${scheduledShifts.size} turnos confirmados con 100% de puntualidad.",
                            fontSize = 12.sp,
                            color = LimpiaColors.OnPrimaryContainer
                        )
                    }
                    Icon(
                        Icons.Filled.EventAvailable,
                        contentDescription = null,
                        tint = LimpiaColors.PrimaryFixed,
                        modifier = Modifier.size(34.dp)
                    )
                }
            }
        }

        // 6-Day Week Strip
        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(weekDays) { (key, label) ->
                    val selected = key == selectedDay
                    val count = scheduledShifts.count { it.dayKey == key }
                    Surface(
                        modifier = Modifier.clickable { selectedDay = key },
                        shape = RoundedCornerShape(14.dp),
                        color = if (selected) LimpiaColors.Primary else LimpiaColors.SurfaceContainerLowest,
                        border = BorderStroke(
                            1.dp,
                            if (selected) LimpiaColors.Primary else LimpiaColors.OutlineVariant.copy(alpha = 0.5f)
                        )
                    ) {
                        Column(
                            modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Text(
                                text = label,
                                fontWeight = FontWeight.Bold,
                                fontSize = 12.sp,
                                color = if (selected) Color.White else LimpiaColors.OnSurface
                            )
                            Text(
                                text = "$count turno(s)",
                                fontSize = 10.sp,
                                color = if (selected) LimpiaColors.PrimaryFixed else LimpiaColors.OnSurfaceVariant
                            )
                        }
                    }
                }
            }
        }

        if (dayShifts.isEmpty()) {
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(24.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Text("Día libre en tu agenda", fontWeight = FontWeight.Bold)
                        Text(
                            "Puedes explorar turnos disponibles en la pestaña Servicios.",
                            fontSize = 12.sp,
                            color = LimpiaColors.OnSurfaceVariant
                        )
                    }
                }
            }
        } else {
            items(dayShifts, key = { it.id }) { shift ->
                val isPrimary = shift.countdownLabel != null
                Card(
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                    border = BorderStroke(
                        1.dp,
                        if (isPrimary) LimpiaColors.Primary else LimpiaColors.OutlineVariant.copy(alpha = 0.45f)
                    )
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Box(
                                modifier = Modifier
                                    .clip(CircleShape)
                                    .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.5f))
                                    .padding(horizontal = 10.dp, vertical = 4.dp)
                            ) {
                                Text(
                                    text = shift.countdownLabel ?: shift.status.label,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = LimpiaColors.OnPrimaryFixedVariant
                                )
                            }
                            Text(
                                text = "S/ ${String.format("%.2f", shift.earnings)}",
                                style = MaterialTheme.typography.titleLarge,
                                color = LimpiaColors.Primary
                            )
                        }

                        Column {
                            Text(shift.title, style = MaterialTheme.typography.titleMedium)
                            Text(
                                "${shift.timeRange} • ${shift.hoursLabel}",
                                fontSize = 12.sp,
                                color = LimpiaColors.OnSurfaceVariant
                            )
                        }

                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Image(
                                painter = painterResource(shift.clientAvatarRes),
                                contentDescription = shift.clientName,
                                contentScale = ContentScale.Crop,
                                modifier = Modifier
                                    .size(44.dp)
                                    .clip(CircleShape)
                            )
                            Spacer(modifier = Modifier.width(10.dp))
                            Column(modifier = Modifier.weight(1f)) {
                                Text("${shift.clientName} • ★ ${shift.clientRating}", fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                Text(shift.address, fontSize = 12.sp, color = LimpiaColors.OnSurfaceVariant)
                            }
                        }

                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(12.dp))
                                .background(LimpiaColors.SurfaceContainerLow)
                                .padding(12.dp)
                        ) {
                            Text(shift.instructions, fontSize = 12.sp, color = LimpiaColors.OnSurfaceVariant)
                        }

                        if (isPrimary) {
                            Image(
                                painter = painterResource(R.drawable.miraflores_map),
                                contentDescription = "Mapa de ruta",
                                contentScale = ContentScale.Crop,
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(120.dp)
                                    .clip(RoundedCornerShape(14.dp))
                            )
                        }

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            OutlinedButton(
                                onClick = { onShowToast("Abriendo ruta hacia ${shift.district}...") },
                                modifier = Modifier.weight(1f),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Icon(Icons.Filled.Map, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(modifier = Modifier.width(4.dp))
                                Text("Mapa", fontSize = 12.sp)
                            }
                            OutlinedButton(
                                onClick = onOpenChatWithMariana,
                                modifier = Modifier.weight(1f),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Icon(Icons.Filled.Chat, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(modifier = Modifier.width(4.dp))
                                Text("Chat", fontSize = 12.sp)
                            }
                            OutlinedButton(
                                onClick = { credentialPinShift = shift },
                                modifier = Modifier.weight(1f),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Icon(Icons.Filled.QrCode, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(modifier = Modifier.width(4.dp))
                                Text("PIN", fontSize = 12.sp)
                            }
                        }

                        if (shift.status != TrackingStage.FINALIZADO) {
                            Button(
                                onClick = { onAdvanceShiftStatus(shift.id) },
                                modifier = Modifier.fillMaxWidth(),
                                shape = RoundedCornerShape(14.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = LimpiaColors.Primary)
                            ) {
                                Text(
                                    text = when (shift.status) {
                                        TrackingStage.CONFIRMADO -> "Iniciar viaje / En camino"
                                        TrackingStage.EN_CAMINO -> "Llegué al domicilio / Iniciar"
                                        TrackingStage.EN_CURSO -> "Finalizar servicio y cobrar S/ ${shift.earnings.toInt()}"
                                        TrackingStage.FINALIZADO -> "Completado"
                                    },
                                    fontWeight = FontWeight.Bold
                                )
                            }
                        } else {
                            Box(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.5f))
                                    .padding(10.dp),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    "Turno completado • Pago acreditado",
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 12.sp,
                                    color = LimpiaColors.OnPrimaryFixed
                                )
                            }
                        }
                    }
                }
            }
        }

        // Proteccion Pro Card
        item {
            Card(
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLow)
            ) {
                Row(
                    modifier = Modifier.padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(Icons.Filled.VerifiedUser, contentDescription = null, tint = LimpiaColors.Primary)
                    Spacer(modifier = Modifier.width(10.dp))
                    Column {
                        Text("Protección Pro Activa", fontWeight = FontWeight.Bold, fontSize = 13.sp)
                        Text(
                            "Cada turno cuenta con check-in seguro, verificación de domicilio y pago garantizado.",
                            fontSize = 11.sp,
                            color = LimpiaColors.OnSurfaceVariant
                        )
                    }
                }
            }
        }
    }

    credentialPinShift?.let { shift ->
        AlertDialog(
            onDismissRequest = { credentialPinShift = null },
            containerColor = LimpiaColors.SurfaceContainerLowest,
            title = { Text("Código de acreditación") },
            text = {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("Muestra este código en conserjería o al cliente:")
                    Text(
                        text = shift.pinCode,
                        style = MaterialTheme.typography.headlineLarge,
                        color = LimpiaColors.Primary
                    )
                    Text(
                        text = "${shift.clientName} • ${shift.district}",
                        fontSize = 12.sp,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                }
            },
            confirmButton = {
                TextButton(onClick = { credentialPinShift = null }) { Text("Cerrar") }
            }
        )
    }
}
