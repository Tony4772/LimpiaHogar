package pe.limpiahogar.app.ui.screens.client

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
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
import pe.limpiahogar.app.model.ClientAddress
import pe.limpiahogar.app.ui.theme.LimpiaColors

@Composable
fun MiPerfilClientScreen(
    activeAddress: ClientAddress,
    bookingsCount: Int,
    onManageAddresses: () -> Unit,
    onSwitchToPro: () -> Unit,
    onShowToast: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(LimpiaColors.Surface),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Client Profile Card
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Image(
                        painter = painterResource(R.drawable.mariana_costa),
                        contentDescription = "Mariana Costa",
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .size(64.dp)
                            .clip(CircleShape)
                    )
                    Spacer(modifier = Modifier.width(14.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Mariana Costa", style = MaterialTheme.typography.titleLarge)
                        Text(
                            "mariana.costa@lima.pe • +51 987 654 321",
                            fontSize = 12.sp,
                            color = LimpiaColors.OnSurfaceVariant
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        Box(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.45f))
                                .padding(horizontal = 10.dp, vertical = 3.dp)
                        ) {
                            Text(
                                "Cliente Verificada • $bookingsCount reserva(s)",
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold,
                                color = LimpiaColors.OnPrimaryFixedVariant
                            )
                        }
                    }
                }
            }
        }

        // Saved Address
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
                        Text("Direcciones guardadas", style = MaterialTheme.typography.titleMedium)
                        TextButton(onClick = onManageAddresses) {
                            Text("Administrar")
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
                        Spacer(modifier = Modifier.width(10.dp))
                        Column {
                            Text(activeAddress.label, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                            Text("${activeAddress.street}, ${activeAddress.district}", fontSize = 12.sp)
                            Text("Ref: ${activeAddress.reference}", fontSize = 11.sp, color = LimpiaColors.OnSurfaceVariant)
                        }
                    }
                }
            }
        }

        // Payment Methods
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
                    Text("Métodos de pago en Perú", style = MaterialTheme.typography.titleMedium)
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(12.dp))
                            .background(LimpiaColors.SurfaceContainerLow)
                            .padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(Icons.Filled.QrCode2, contentDescription = null, tint = LimpiaColors.Primary)
                            Spacer(modifier = Modifier.width(10.dp))
                            Column {
                                Text("Yape / Plin Instantáneo", fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                Text("987 *** 321 • Predeterminado", fontSize = 11.sp, color = LimpiaColors.OnSurfaceVariant)
                            }
                        }
                        Icon(Icons.Filled.CheckCircle, contentDescription = null, tint = LimpiaColors.Primary)
                    }
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(12.dp))
                            .background(LimpiaColors.SurfaceContainerLow)
                            .padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(Icons.Filled.CreditCard, contentDescription = null, tint = LimpiaColors.Secondary)
                            Spacer(modifier = Modifier.width(10.dp))
                            Column {
                                Text("Visa Débito BCP **** 4821", fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                Text("Vence 09/28 • Pagos protegidos", fontSize = 11.sp, color = LimpiaColors.OnSurfaceVariant)
                            }
                        }
                        TextButton(onClick = { onShowToast("Tarjeta Visa BCP verificada y activa") }) {
                            Text("Ver")
                        }
                    }
                }
            }
        }

        // Switch to LimpiaHogar Pro Mode
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.Primary)
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Filled.WorkOutline, contentDescription = null, tint = LimpiaColors.PrimaryFixed)
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = "PORTAL ESPECIALISTA",
                            style = MaterialTheme.typography.labelSmall,
                            color = LimpiaColors.PrimaryFixed
                        )
                    }
                    Text(
                        text = "Cambiar a LimpiaHogar Pro",
                        style = MaterialTheme.typography.titleLarge,
                        color = Color.White
                    )
                    Text(
                        text = "Explora la experiencia de Rosa Huamán: turnos disponibles en Miraflores, agenda semanal, cobros Yape/BCP y carné digital.",
                        fontSize = 13.sp,
                        color = LimpiaColors.OnPrimaryContainer
                    )
                    Button(
                        onClick = onSwitchToPro,
                        shape = RoundedCornerShape(12.dp),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = LimpiaColors.PrimaryFixed,
                            contentColor = LimpiaColors.OnPrimaryFixed
                        ),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text("Ir a LimpiaHogar Pro", fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
    }
}
