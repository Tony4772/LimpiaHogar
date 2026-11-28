package pe.limpiahogar.app.ui.screens.pro

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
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
import pe.limpiahogar.app.model.AvailableShift
import pe.limpiahogar.app.ui.theme.LimpiaColors

@Composable
fun TurnosDisponiblesScreen(
    isOnline: Boolean,
    availableShifts: List<AvailableShift>,
    onToggleOnline: () -> Unit,
    onAcceptShift: (AvailableShift) -> Unit,
    onShowToast: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val preferredDistricts = listOf("Todos", "Miraflores", "San Isidro", "Surco")
    var selectedDistrict by remember { mutableStateOf("Todos") }
    var inspectingShift by remember { mutableStateOf<AvailableShift?>(null) }

    val filteredShifts = remember(availableShifts, selectedDistrict) {
        if (selectedDistrict == "Todos") availableShifts
        else availableShifts.filter { it.district == selectedDistrict }
    }

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(LimpiaColors.Surface),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Rosa Pro Header + Availability Switch
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Image(
                            painter = painterResource(R.drawable.rosa_huaman),
                            contentDescription = "Rosa Huamán",
                            contentScale = ContentScale.Crop,
                            modifier = Modifier
                                .size(54.dp)
                                .clip(CircleShape)
                        )
                        Spacer(modifier = Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text("¡Hola, Rosa Huamán!", style = MaterialTheme.typography.titleLarge)
                            Text(
                                "Especialista Nivel Oro • Lima Centro-Sur",
                                fontSize = 12.sp,
                                color = LimpiaColors.OnSurfaceVariant
                            )
                        }
                    }

                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(14.dp))
                            .background(
                                if (isOnline) LimpiaColors.PrimaryFixed.copy(alpha = 0.35f)
                                else LimpiaColors.SurfaceContainerLow
                            )
                            .padding(horizontal = 14.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = if (isOnline) "Conectada para servicios" else "Disponibilidad en pausa",
                                fontWeight = FontWeight.Bold,
                                fontSize = 14.sp,
                                color = LimpiaColors.OnSurface
                            )
                            Text(
                                text = if (isOnline) "Recibiendo solicitudes inmediatas"
                                else "Activa para recibir nuevas solicitudes",
                                fontSize = 11.sp,
                                color = LimpiaColors.OnSurfaceVariant
                            )
                        }
                        Switch(
                            checked = isOnline,
                            onCheckedChange = { onToggleOnline() },
                            colors = SwitchDefaults.colors(
                                checkedThumbColor = Color.White,
                                checkedTrackColor = LimpiaColors.Primary
                            )
                        )
                    }
                }
            }
        }

        // 3 Summary Metric Cards
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                ProMetricCard("Hoy", "S/ 96.00", modifier = Modifier.weight(1f))
                ProMetricCard("Agenda", "2 turnos", modifier = Modifier.weight(1f))
                ProMetricCard("Calificación", "4.96 ★", modifier = Modifier.weight(1f))
            }
        }

        // Preferred District Filter Chips
        item {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("Solicitudes cerca de ti", style = MaterialTheme.typography.titleMedium)
                LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    items(preferredDistricts) { district ->
                        FilterChip(
                            selected = district == selectedDistrict,
                            onClick = { selectedDistrict = district },
                            label = { Text(district) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = LimpiaColors.Primary,
                                selectedLabelColor = Color.White
                            )
                        )
                    }
                }
            }
        }

        // Shift Feed
        if (filteredShifts.isEmpty()) {
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(24.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Icon(
                            Icons.Filled.CheckCircle,
                            contentDescription = null,
                            tint = LimpiaColors.Primary,
                            modifier = Modifier.size(34.dp)
                        )
                        Text("Sin más solicitudes pendientes", fontWeight = FontWeight.Bold)
                        Text(
                            "Revisa tu Agenda para gestionar los turnos ya aceptados.",
                            fontSize = 12.sp,
                            color = LimpiaColors.OnSurfaceVariant
                        )
                    }
                }
            }
        } else {
            items(filteredShifts, key = { it.id }) { shift ->
                AvailableShiftCard(
                    shift = shift,
                    onInspect = { inspectingShift = shift },
                    onAccept = { onAcceptShift(shift) }
                )
            }
        }

        // Rimac & SOS Ruta Cards
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Card(
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLow)
                ) {
                    Column(
                        modifier = Modifier.padding(12.dp),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Icon(Icons.Filled.Shield, contentDescription = null, tint = LimpiaColors.Primary)
                        Text("Seguro Rímac Pro", fontWeight = FontWeight.Bold, fontSize = 13.sp)
                        Text("Cobertura activa durante todo tu turno.", fontSize = 11.sp, color = LimpiaColors.OnSurfaceVariant)
                    }
                }
                Card(
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = LimpiaColors.ErrorContainer.copy(alpha = 0.5f)),
                    onClick = { onShowToast("Asistencia SOS Ruta 24/7 disponible. Tu ubicación está protegida.") }
                ) {
                    Column(
                        modifier = Modifier.padding(12.dp),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Icon(Icons.Filled.Sos, contentDescription = null, tint = LimpiaColors.Error)
                        Text("24/7 SOS Ruta", fontWeight = FontWeight.Bold, fontSize = 13.sp, color = LimpiaColors.OnErrorContainer)
                        Text("Botón de apoyo inmediato en trayecto.", fontSize = 11.sp, color = LimpiaColors.OnErrorContainer)
                    }
                }
            }
        }
    }

    inspectingShift?.let { shift ->
        AlertDialog(
            onDismissRequest = { inspectingShift = null },
            containerColor = LimpiaColors.SurfaceContainerLowest,
            title = { Text(shift.title, style = MaterialTheme.typography.titleLarge) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("Cliente: ${shift.clientName} (★ ${shift.clientRating})", fontWeight = FontWeight.SemiBold)
                    Text("Zona: ${shift.addressHint}, ${shift.district} (${shift.distanceKm} km)")
                    Text("Horario: ${shift.timeLabel} • ${shift.hours} horas")
                    Text("Hogar: ${shift.homeSizeNote}")
                    Text("Insumos: ${shift.suppliesNote}")
                    shift.petNote?.let { Text("Mascotas: $it", color = LimpiaColors.Tertiary) }
                    HorizontalDivider()
                    Text(
                        "Pago neto garantizado: S/ ${String.format("%.2f", shift.netPay)}",
                        fontWeight = FontWeight.Bold,
                        color = LimpiaColors.Primary,
                        fontSize = 16.sp
                    )
                }
            },
            confirmButton = {
                Button(
                    onClick = {
                        onAcceptShift(shift)
                        inspectingShift = null
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = LimpiaColors.Primary)
                ) {
                    Text("Aceptar turno")
                }
            },
            dismissButton = {
                TextButton(onClick = { inspectingShift = null }) { Text("Cerrar") }
            }
        )
    }
}

@Composable
private fun ProMetricCard(label: String, value: String, modifier: Modifier = Modifier) {
    Card(
        modifier = modifier,
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
        border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
    ) {
        Column(
            modifier = Modifier.padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(2.dp)
        ) {
            Text(label, fontSize = 11.sp, color = LimpiaColors.OnSurfaceVariant)
            Text(value, fontWeight = FontWeight.Bold, fontSize = 15.sp, color = LimpiaColors.Primary)
        }
    }
}

@Composable
private fun AvailableShiftCard(
    shift: AvailableShift,
    onInspect: () -> Unit,
    onAccept: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
        border = BorderStroke(
            width = 1.dp,
            color = if (shift.isUrgent) LimpiaColors.Primary else LimpiaColors.OutlineVariant.copy(alpha = 0.45f)
        )
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(
                            if (shift.isUrgent) LimpiaColors.PrimaryFixed
                            else LimpiaColors.SurfaceContainerLow
                        )
                        .padding(horizontal = 10.dp, vertical = 4.dp)
                ) {
                    Text(
                        text = shift.badgeLabel,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        color = if (shift.isUrgent) LimpiaColors.OnPrimaryFixed else LimpiaColors.OnSurfaceVariant
                    )
                }
                Text(
                    text = "S/ ${String.format("%.2f", shift.netPay)}",
                    style = MaterialTheme.typography.titleLarge,
                    color = LimpiaColors.Primary
                )
            }

            Text(shift.title, style = MaterialTheme.typography.titleMedium)
            Text(
                "${shift.district} • ${shift.addressHint} (${shift.distanceKm} km)",
                fontSize = 12.sp,
                color = LimpiaColors.OnSurfaceVariant
            )

            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                AssistChip(
                    onClick = {},
                    label = { Text("${shift.timeLabel} • ${shift.hours}h", fontSize = 11.sp) }
                )
                AssistChip(
                    onClick = {},
                    label = { Text("${shift.clientName} ★ ${shift.clientRating}", fontSize = 11.sp) }
                )
            }

            Text(
                text = "${shift.homeSizeNote} • ${shift.suppliesNote}",
                fontSize = 12.sp,
                color = LimpiaColors.OnSurfaceVariant
            )

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                OutlinedButton(
                    onClick = onInspect,
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Text("Revisar")
                }
                Button(
                    onClick = onAccept,
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = LimpiaColors.Primary)
                ) {
                    Text("Aceptar turno")
                }
            }
        }
    }
}
