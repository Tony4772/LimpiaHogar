package pe.limpiahogar.app.ui.screens.client

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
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
import pe.limpiahogar.app.model.ClientAddress
import pe.limpiahogar.app.model.PaymentMethodId
import pe.limpiahogar.app.model.Specialist
import pe.limpiahogar.app.ui.theme.LimpiaColors
import kotlin.math.ceil

@Composable
fun ReservarServicioScreen(
    specialist: Specialist,
    serviceTitle: String,
    activeAddress: ClientAddress,
    onEditAddress: () -> Unit,
    onConfirmBooking: (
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
    ) -> Unit,
    modifier: Modifier = Modifier
) {
    val dateOptions = listOf("Hoy 22 Oct", "Mañana 23 Oct", "Jueves 24 Oct")
    val shiftOptions = listOf(
        "Mañana" to "8:00 AM - 1:00 PM",
        "Tarde" to "2:00 PM - 7:00 PM"
    )

    var selectedDate by remember { mutableStateOf(dateOptions.first()) }
    var selectedShiftIdx by remember { mutableIntStateOf(0) }
    var dormCount by remember { mutableIntStateOf(2) }
    var bathCount by remember { mutableIntStateOf(2) }
    var includeSupplies by remember { mutableStateOf(false) }
    var includeIroning by remember { mutableStateOf(false) }
    var accessNotes by remember { mutableStateOf("Timbre 4B en recepción. Dejar DNI en conserjería.") }
    var selectedPayment by remember { mutableStateOf(PaymentMethodId.YAPE_PLIN) }

    val recommendedHours = remember(dormCount, bathCount) {
        2 + ceil((dormCount + bathCount) * 0.5).toInt()
    }
    val baseCost = recommendedHours * specialist.hourlyRate
    val suppliesCost = if (includeSupplies) 15 else 0
    val ironingCost = if (includeIroning) specialist.hourlyRate else 0
    val protectionFee = 5
    val totalAmount = (baseCost + suppliesCost + ironingCost + protectionFee).toDouble()

    Box(modifier = modifier.fillMaxSize()) {
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .background(LimpiaColors.Surface),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 104.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            // Paso 2 de 2 Progress
            item {
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "PASO 2 DE 2 • CONFIGURAR RESERVA",
                            style = MaterialTheme.typography.labelSmall,
                            color = LimpiaColors.Primary
                        )
                        Text(
                            text = "100%",
                            style = MaterialTheme.typography.labelSmall,
                            color = LimpiaColors.Primary
                        )
                    }
                    LinearProgressIndicator(
                        progress = { 1f },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(6.dp)
                            .clip(CircleShape),
                        color = LimpiaColors.Primary,
                        trackColor = LimpiaColors.SurfaceContainer
                    )
                }
            }

            // Selected Specialist Summary
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                    border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(14.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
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
                            Text(
                                text = serviceTitle,
                                style = MaterialTheme.typography.labelSmall,
                                color = LimpiaColors.Primary
                            )
                            Text(
                                text = specialist.shortName,
                                style = MaterialTheme.typography.titleMedium,
                                color = LimpiaColors.OnSurface
                            )
                            Text(
                                text = "S/ ${specialist.hourlyRate}/hora • ★ ${specialist.rating} (${specialist.reviewCount})",
                                fontSize = 12.sp,
                                color = LimpiaColors.OnSurfaceVariant
                            )
                        }
                    }
                }
            }

            // Date & Shift Selector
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
                        Text("Fecha y horario", style = MaterialTheme.typography.titleMedium)

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            dateOptions.forEach { d ->
                                val selected = d == selectedDate
                                Surface(
                                    modifier = Modifier
                                        .weight(1f)
                                        .clickable { selectedDate = d },
                                    shape = RoundedCornerShape(12.dp),
                                    color = if (selected) LimpiaColors.Primary else LimpiaColors.SurfaceContainerLow
                                ) {
                                    Text(
                                        text = d,
                                        modifier = Modifier.padding(vertical = 10.dp, horizontal = 6.dp),
                                        fontSize = 12.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        color = if (selected) Color.White else LimpiaColors.OnSurface
                                    )
                                }
                            }
                        }

                        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            shiftOptions.forEachIndexed { idx, (label, range) ->
                                val selected = idx == selectedShiftIdx
                                Surface(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clickable { selectedShiftIdx = idx },
                                    shape = RoundedCornerShape(14.dp),
                                    color = if (selected) LimpiaColors.PrimaryFixed.copy(alpha = 0.35f)
                                    else LimpiaColors.SurfaceContainerLow,
                                    border = BorderStroke(
                                        width = 1.dp,
                                        color = if (selected) LimpiaColors.Primary else Color.Transparent
                                    )
                                ) {
                                    Row(
                                        modifier = Modifier.padding(12.dp),
                                        verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.SpaceBetween
                                    ) {
                                        Column {
                                            Text(
                                                text = "Turno $label",
                                                fontWeight = FontWeight.Bold,
                                                fontSize = 13.sp,
                                                color = LimpiaColors.OnSurface
                                            )
                                            Text(
                                                text = range,
                                                fontSize = 12.sp,
                                                color = LimpiaColors.OnSurfaceVariant
                                            )
                                        }
                                        RadioButton(
                                            selected = selected,
                                            onClick = { selectedShiftIdx = idx },
                                            colors = RadioButtonDefaults.colors(selectedColor = LimpiaColors.Primary)
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // Home Size & Recommended Hours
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
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text("Tamaño del hogar", style = MaterialTheme.typography.titleMedium)
                            Box(
                                modifier = Modifier
                                    .clip(CircleShape)
                                    .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.45f))
                                    .padding(horizontal = 10.dp, vertical = 4.dp)
                            ) {
                                Text(
                                    text = "$recommendedHours hrs sugeridas",
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = LimpiaColors.OnPrimaryFixedVariant
                                )
                            }
                        }

                        CounterRow(
                            label = "Dormitorios",
                            value = dormCount,
                            onDecrement = { if (dormCount > 1) dormCount-- },
                            onIncrement = { if (dormCount < 6) dormCount++ }
                        )
                        HorizontalDivider(color = LimpiaColors.SurfaceContainerLow)
                        CounterRow(
                            label = "Baños",
                            value = bathCount,
                            onDecrement = { if (bathCount > 1) bathCount-- },
                            onIncrement = { if (bathCount < 5) bathCount++ }
                        )

                        HorizontalDivider(color = LimpiaColors.SurfaceContainerLow)
                        Text("Adicionales opcionales", style = MaterialTheme.typography.labelLarge)

                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(12.dp))
                                .background(LimpiaColors.SurfaceContainerLow)
                                .clickable { includeSupplies = !includeSupplies }
                                .padding(horizontal = 12.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text("Incluir insumos básicos", fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                                Text("Desinfectantes, paños y limpiavidrios (+S/ 15)", fontSize = 11.sp, color = LimpiaColors.OnSurfaceVariant)
                            }
                            Checkbox(
                                checked = includeSupplies,
                                onCheckedChange = { includeSupplies = it },
                                colors = CheckboxDefaults.colors(checkedColor = LimpiaColors.Primary)
                            )
                        }

                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(12.dp))
                                .background(LimpiaColors.SurfaceContainerLow)
                                .clickable { includeIroning = !includeIroning }
                                .padding(horizontal = 12.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text("Planchado de prendas (+1 hora)", fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                                Text("Camisas y ropa delicada (+S/ ${specialist.hourlyRate})", fontSize = 11.sp, color = LimpiaColors.OnSurfaceVariant)
                            }
                            Checkbox(
                                checked = includeIroning,
                                onCheckedChange = { includeIroning = it },
                                colors = CheckboxDefaults.colors(checkedColor = LimpiaColors.Primary)
                            )
                        }
                    }
                }
            }

            // Address & Access Notes
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                    border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
                ) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text("Dirección de servicio", style = MaterialTheme.typography.titleMedium)
                            TextButton(onClick = onEditAddress) {
                                Text("Cambiar")
                            }
                        }
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(12.dp))
                                .background(LimpiaColors.SurfaceContainerLow)
                                .padding(12.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Icon(Icons.Filled.LocationOn, contentDescription = null, tint = LimpiaColors.Primary)
                            Spacer(modifier = Modifier.width(8.dp))
                            Column {
                                Text(activeAddress.label, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                Text("${activeAddress.street}, ${activeAddress.district}", fontSize = 12.sp)
                            }
                        }
                        OutlinedTextField(
                            value = accessNotes,
                            onValueChange = { accessNotes = it },
                            label = { Text("Instrucciones de acceso / Portería") },
                            modifier = Modifier.fillMaxWidth(),
                            minLines = 2
                        )
                    }
                }
            }

            // Payment Method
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
                        Text("Método de pago", style = MaterialTheme.typography.titleMedium)
                        PaymentMethodId.entries.forEach { method ->
                            val selected = selectedPayment == method
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(
                                        if (selected) LimpiaColors.PrimaryFixed.copy(alpha = 0.3f)
                                        else LimpiaColors.SurfaceContainerLow
                                    )
                                    .clickable { selectedPayment = method }
                                    .padding(horizontal = 12.dp, vertical = 10.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Icon(
                                        imageVector = when (method) {
                                            PaymentMethodId.YAPE_PLIN -> Icons.Filled.QrCode2
                                            PaymentMethodId.TARJETA -> Icons.Filled.CreditCard
                                            PaymentMethodId.EFECTIVO -> Icons.Filled.Payments
                                        },
                                        contentDescription = null,
                                        tint = LimpiaColors.Primary
                                    )
                                    Spacer(modifier = Modifier.width(10.dp))
                                    Text(method.title, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                                }
                                RadioButton(
                                    selected = selected,
                                    onClick = { selectedPayment = method },
                                    colors = RadioButtonDefaults.colors(selectedColor = LimpiaColors.Primary)
                                )
                            }
                        }
                    }
                }
            }

            // Cost Breakdown
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLow)
                ) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text("Resumen del cobro", style = MaterialTheme.typography.titleMedium)
                        BreakdownRow("$recommendedHours hrs x S/ ${specialist.hourlyRate}", "S/ $baseCost.00")
                        if (includeSupplies) {
                            BreakdownRow("Insumos básicos de limpieza", "S/ 15.00")
                        }
                        if (includeIroning) {
                            BreakdownRow("Planchado adicional (+1 h)", "S/ ${specialist.hourlyRate}.00")
                        }
                        BreakdownRow("Protección y respaldo LimpiaHogar", "S/ $protectionFee.00")
                        HorizontalDivider(
                            modifier = Modifier.padding(vertical = 4.dp),
                            color = LimpiaColors.OutlineVariant
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text("Total a pagar", fontWeight = FontWeight.Bold, fontSize = 15.sp)
                            Text(
                                "S/ ${String.format("%.2f", totalAmount)}",
                                fontWeight = FontWeight.Bold,
                                fontSize = 17.sp,
                                color = LimpiaColors.Primary
                            )
                        }
                    }
                }
            }
        }

        // Sticky Bottom Checkout Bar
        Surface(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth(),
            color = LimpiaColors.SurfaceContainerLowest,
            shadowElevation = 10.dp
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .navigationBarsPadding()
                    .padding(horizontal = 16.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column {
                    Text(
                        text = "TOTAL ESTIMADO",
                        style = MaterialTheme.typography.labelSmall,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                    Text(
                        text = "S/ ${String.format("%.2f", totalAmount)}",
                        style = MaterialTheme.typography.titleLarge,
                        color = LimpiaColors.Primary
                    )
                }
                Button(
                    onClick = {
                        val (shiftLabel, timeRange) = shiftOptions[selectedShiftIdx]
                        val totalHours = recommendedHours + if (includeIroning) 1 else 0
                        onConfirmBooking(
                            specialist,
                            serviceTitle,
                            selectedDate,
                            shiftLabel,
                            timeRange,
                            totalHours,
                            dormCount,
                            bathCount,
                            includeSupplies,
                            includeIroning,
                            accessNotes,
                            selectedPayment,
                            totalAmount
                        )
                    },
                    shape = RoundedCornerShape(14.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = LimpiaColors.Primary),
                    contentPadding = PaddingValues(horizontal = 22.dp, vertical = 12.dp)
                ) {
                    Text("Confirmar Reserva", fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}

@Composable
private fun CounterRow(
    label: String,
    value: Int,
    onDecrement: () -> Unit,
    onIncrement: () -> Unit
) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(label, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            FilledTonalIconButton(onClick = onDecrement, modifier = Modifier.size(34.dp)) {
                Icon(Icons.Filled.Remove, contentDescription = "Menos")
            }
            Text(value.toString(), fontWeight = FontWeight.Bold, fontSize = 15.sp)
            FilledTonalIconButton(onClick = onIncrement, modifier = Modifier.size(34.dp)) {
                Icon(Icons.Filled.Add, contentDescription = "Más")
            }
        }
    }
}

@Composable
private fun BreakdownRow(label: String, amount: String) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(label, fontSize = 13.sp, color = LimpiaColors.OnSurfaceVariant)
        Text(amount, fontSize = 13.sp, fontWeight = FontWeight.Medium, color = LimpiaColors.OnSurface)
    }
}
