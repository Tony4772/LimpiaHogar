package pe.limpiahogar.app.ui.screens.pro

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import pe.limpiahogar.app.model.PayoutMethod
import pe.limpiahogar.app.model.WalletTransaction
import pe.limpiahogar.app.ui.theme.LimpiaColors

@Composable
fun MisGananciasScreen(
    availableBalance: Double,
    weeklyEarnings: Double,
    payoutMethods: List<PayoutMethod>,
    transactions: List<WalletTransaction>,
    onWithdraw: (Double, String) -> Unit,
    onAddPayoutMethod: (String, String) -> Unit,
    modifier: Modifier = Modifier
) {
    var periodIndex by remember { mutableIntStateOf(0) }
    val periods = listOf("Semanal", "Mensual", "Histórico")
    var withdrawTarget by remember { mutableStateOf<String?>(null) }
    var withdrawAmount by remember { mutableStateOf("") }
    var showAddMethodDialog by remember { mutableStateOf(false) }
    var newMethodTitle by remember { mutableStateOf("") }
    var newMethodAccount by remember { mutableStateOf("") }

    val chartBars = when (periodIndex) {
        0 -> listOf("L" to 72f, "M" to 96f, "M" to 120f, "J" to 80f, "V" to 140f, "S" to 132f, "D" to 80f)
        1 -> listOf("S1" to 540f, "S2" to 620f, "S3" to 680f, "S4" to 720f)
        else -> listOf("Jul" to 2100f, "Ago" to 2350f, "Sep" to 2510f, "Oct" to 2680f)
    }
    val maxVal = chartBars.maxOf { it.second }.coerceAtLeast(1f)

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(LimpiaColors.Surface),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Emerald Gradient Wallet Hero
        item {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(22.dp))
                    .background(
                        Brush.linearGradient(
                            colors = listOf(LimpiaColors.Primary, LimpiaColors.PrimaryContainer)
                        )
                    )
                    .padding(18.dp)
            ) {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text(
                        text = "SALDO DISPONIBLE PEN",
                        style = MaterialTheme.typography.labelSmall,
                        color = LimpiaColors.PrimaryFixed
                    )
                    Text(
                        text = "S/ ${String.format("%.2f", availableBalance)}",
                        style = MaterialTheme.typography.headlineLarge,
                        color = Color.White
                    )
                    Text(
                        text = "Acumulado semanal: S/ ${String.format("%.2f", weeklyEarnings)} • 0% comisión de retiro",
                        fontSize = 12.sp,
                        color = LimpiaColors.OnPrimaryContainer
                    )
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Button(
                            onClick = {
                                withdrawAmount = availableBalance.toInt().toString()
                                withdrawTarget = "Yape / Plin (987 *** 321)"
                            },
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(12.dp),
                            colors = ButtonDefaults.buttonColors(
                                containerColor = LimpiaColors.PrimaryFixed,
                                contentColor = LimpiaColors.OnPrimaryFixed
                            )
                        ) {
                            Text("Retirar Yape/Plin", fontWeight = FontWeight.Bold, fontSize = 12.sp)
                        }
                        OutlinedButton(
                            onClick = {
                                withdrawAmount = availableBalance.toInt().toString()
                                withdrawTarget = "Cuenta BCP Soles"
                            },
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(12.dp),
                            border = BorderStroke(1.dp, Color.White.copy(alpha = 0.7f)),
                            colors = ButtonDefaults.outlinedButtonColors(contentColor = Color.White)
                        ) {
                            Text("Transferir BCP", fontWeight = FontWeight.Bold, fontSize = 12.sp)
                        }
                    }
                }
            }
        }

        // Transparency Banner
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(14.dp))
                    .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.35f))
                    .padding(12.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(Icons.Filled.Verified, contentDescription = null, tint = LimpiaColors.Primary)
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    "Pagos transparentes: recibes el 100% de tu tarifa por hora más el 100% de tus propinas.",
                    fontSize = 12.sp,
                    color = LimpiaColors.OnPrimaryFixed
                )
            }
        }

        // Segmented Period Selector + Chart
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(12.dp))
                            .background(LimpiaColors.SurfaceContainerLow)
                            .padding(4.dp)
                    ) {
                        periods.forEachIndexed { idx, label ->
                            val selected = idx == periodIndex
                            Box(
                                modifier = Modifier
                                    .weight(1f)
                                    .clip(RoundedCornerShape(10.dp))
                                    .background(if (selected) LimpiaColors.Primary else Color.Transparent)
                                    .clickable { periodIndex = idx }
                                    .padding(vertical = 8.dp),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    text = label,
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = if (selected) Color.White else LimpiaColors.OnSurfaceVariant
                                )
                            }
                        }
                    }

                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(130.dp),
                        horizontalArrangement = Arrangement.SpaceEvenly,
                        verticalAlignment = Alignment.Bottom
                    ) {
                        chartBars.forEach { (label, value) ->
                            val fraction = (value / maxVal).coerceIn(0.15f, 1f)
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                verticalArrangement = Arrangement.Bottom,
                                modifier = Modifier.fillMaxHeight()
                            ) {
                                Text(
                                    text = "S/${value.toInt()}",
                                    fontSize = 9.sp,
                                    color = LimpiaColors.OnSurfaceVariant
                                )
                                Spacer(modifier = Modifier.height(4.dp))
                                Box(
                                    modifier = Modifier
                                        .width(24.dp)
                                        .height((85f * fraction).dp)
                                        .clip(RoundedCornerShape(topStart = 8.dp, topEnd = 8.dp))
                                        .background(LimpiaColors.Primary)
                                )
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(label, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }

                    HorizontalDivider(color = LimpiaColors.SurfaceContainerLow)
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text("Propinas recibidas esta semana", fontSize = 12.sp, color = LimpiaColors.OnSurfaceVariant)
                        Text("S/ 45.00 (100% para ti)", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = LimpiaColors.Primary)
                    }
                }
            }
        }

        // Payout Methods
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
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
                        Text("Cuentas de cobro", style = MaterialTheme.typography.titleMedium)
                        TextButton(onClick = { showAddMethodDialog = true }) {
                            Text("+ Agregar")
                        }
                    }
                    payoutMethods.forEach { pm ->
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(12.dp))
                                .background(LimpiaColors.SurfaceContainerLow)
                                .padding(12.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
                                Icon(
                                    imageVector = if (pm.isYape) Icons.Filled.QrCode2 else Icons.Filled.AccountBalance,
                                    contentDescription = null,
                                    tint = LimpiaColors.Primary
                                )
                                Spacer(modifier = Modifier.width(10.dp))
                                Column {
                                    Text(pm.title, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                    Text(pm.details, fontSize = 11.sp, color = LimpiaColors.OnSurfaceVariant)
                                }
                            }
                            Box(
                                modifier = Modifier
                                    .clip(CircleShape)
                                    .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.5f))
                                    .padding(horizontal = 8.dp, vertical = 3.dp)
                            ) {
                                Text(pm.badge, fontSize = 10.sp, fontWeight = FontWeight.Bold, color = LimpiaColors.OnPrimaryFixed)
                            }
                        }
                    }
                }
            }
        }

        // Recent Transactions
        item {
            Text("Movimientos recientes", style = MaterialTheme.typography.titleMedium)
        }
        items(transactions, key = { it.id }) { tx ->
            Card(
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(tx.title, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                        Text("${tx.subtitle} • ${tx.durationOrStatus}", fontSize = 11.sp, color = LimpiaColors.OnSurfaceVariant)
                        tx.tipAmount?.let {
                            Text("Incluye propina +S/ ${it.toInt()}", fontSize = 11.sp, color = LimpiaColors.Tertiary)
                        }
                    }
                    Text(
                        text = "${if (tx.isCredit) "+" else "-"}S/ ${String.format("%.2f", tx.amount)}",
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp,
                        color = if (tx.isCredit) LimpiaColors.Primary else LimpiaColors.Secondary
                    )
                }
            }
        }
    }

    withdrawTarget?.let { target ->
        AlertDialog(
            onDismissRequest = { withdrawTarget = null },
            containerColor = LimpiaColors.SurfaceContainerLowest,
            title = { Text("Retirar a $target") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("Saldo disponible: S/ ${String.format("%.2f", availableBalance)}")
                    OutlinedTextField(
                        value = withdrawAmount,
                        onValueChange = { withdrawAmount = it },
                        label = { Text("Monto en Soles (S/)") },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        singleLine = true
                    )
                }
            },
            confirmButton = {
                Button(
                    onClick = {
                        val amt = withdrawAmount.toDoubleOrNull() ?: 0.0
                        if (amt > 0.0 && amt <= availableBalance) {
                            onWithdraw(amt, target)
                            withdrawTarget = null
                        }
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = LimpiaColors.Primary)
                ) {
                    Text("Confirmar retiro")
                }
            },
            dismissButton = {
                TextButton(onClick = { withdrawTarget = null }) { Text("Cancelar") }
            }
        )
    }

    if (showAddMethodDialog) {
        AlertDialog(
            onDismissRequest = { showAddMethodDialog = false },
            containerColor = LimpiaColors.SurfaceContainerLowest,
            title = { Text("Vincular cuenta o billetera") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = newMethodTitle,
                        onValueChange = { newMethodTitle = it },
                        label = { Text("Banco o billetera (ej. Interbank / Plin)") },
                        singleLine = true
                    )
                    OutlinedTextField(
                        value = newMethodAccount,
                        onValueChange = { newMethodAccount = it },
                        label = { Text("Número de cuenta o celular") },
                        singleLine = true
                    )
                }
            },
            confirmButton = {
                Button(
                    onClick = {
                        if (newMethodTitle.isNotBlank() && newMethodAccount.isNotBlank()) {
                            onAddPayoutMethod(newMethodTitle.trim(), newMethodAccount.trim())
                            newMethodTitle = ""
                            newMethodAccount = ""
                            showAddMethodDialog = false
                        }
                    }
                ) {
                    Text("Vincular")
                }
            },
            dismissButton = {
                TextButton(onClick = { showAddMethodDialog = false }) { Text("Cancelar") }
            }
        )
    }
}
