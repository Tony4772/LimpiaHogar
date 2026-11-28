package pe.limpiahogar.app.ui.screens.pro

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
import pe.limpiahogar.app.model.Specialist
import pe.limpiahogar.app.ui.theme.LimpiaColors

@Composable
fun MiPerfilProScreen(
    rosaProfile: Specialist,
    onSwitchToClient: () -> Unit,
    onShowToast: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    var hourlyRate by remember { mutableIntStateOf(rosaProfile.hourlyRate) }
    var petFriendly by remember { mutableStateOf(rosaProfile.petFriendly) }
    var showEditPrefs by remember { mutableStateOf(false) }
    var showQrBadge by remember { mutableStateOf(false) }

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(LimpiaColors.Surface),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Rosa Pro Hero Card
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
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
                            contentDescription = rosaProfile.name,
                            contentScale = ContentScale.Crop,
                            modifier = Modifier
                                .size(72.dp)
                                .clip(RoundedCornerShape(18.dp))
                        )
                        Spacer(modifier = Modifier.width(14.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Text(rosaProfile.name, style = MaterialTheme.typography.titleLarge)
                                Spacer(modifier = Modifier.width(4.dp))
                                Icon(
                                    Icons.Filled.Verified,
                                    contentDescription = null,
                                    tint = LimpiaColors.Primary,
                                    modifier = Modifier.size(18.dp)
                                )
                            }
                            Text(
                                "Especialista Nivel Oro • S/ $hourlyRate/hora",
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = LimpiaColors.Primary
                            )
                            Text(
                                "${rosaProfile.serviceCount} servicios completados en Lima",
                                fontSize = 12.sp,
                                color = LimpiaColors.OnSurfaceVariant
                            )
                        }
                    }

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        ProStatBox("Calificación", "4.98 ★", Modifier.weight(1f))
                        ProStatBox("Puntualidad", "100%", Modifier.weight(1f))
                        ProStatBox("Años exp.", "${rosaProfile.experienceYears} años", Modifier.weight(1f))
                    }

                    OutlinedButton(
                        onClick = { showQrBadge = true },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Icon(Icons.Filled.QrCode2, contentDescription = null, modifier = Modifier.size(18.dp))
                        Spacer(modifier = Modifier.width(8.dp))
                        Text("Ver / Descargar carné digital oficial")
                    }
                }
            }
        }

        // Credentials 4/4
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text("Credenciales verificadas (4/4)", style = MaterialTheme.typography.titleMedium)
                    CredentialItem("DNI validado vía RENIEC")
                    CredentialItem("Certificado de Antecedentes PNP vigente")
                    CredentialItem("Certificación en Bioseguridad LimpiaHogar")
                    CredentialItem("Carné de sanidad y salud al día")
                }
            }
        }

        // Work Preferences
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.SurfaceContainerLowest),
                border = BorderStroke(1.dp, LimpiaColors.OutlineVariant.copy(alpha = 0.45f))
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Preferencias de Trabajo", style = MaterialTheme.typography.titleMedium)
                        TextButton(onClick = { showEditPrefs = true }) { Text("Editar") }
                    }
                    Text("Tarifa base: S/ $hourlyRate por hora", fontSize = 13.sp)
                    Text("Zonas activas: ${rosaProfile.coverageZones.joinToString(", ")}", fontSize = 13.sp, color = LimpiaColors.OnSurfaceVariant)
                    Text(
                        "Hogares con mascotas: ${if (petFriendly) "Sí acepto (Pet Friendly)" else "Solo sin mascotas"}",
                        fontSize = 13.sp,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                }
            }
        }

        // Switch Back to Client Mode
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = LimpiaColors.Primary)
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        "CAMBIAR DE PERFIL",
                        style = MaterialTheme.typography.labelSmall,
                        color = LimpiaColors.PrimaryFixed
                    )
                    Text(
                        "Volver a Modo Cliente (Mariana)",
                        style = MaterialTheme.typography.titleLarge,
                        color = Color.White
                    )
                    Text(
                        "Regresa a la vista de cliente para buscar especialistas en Lima, configurar reservas y probar el seguimiento en vivo.",
                        fontSize = 13.sp,
                        color = LimpiaColors.OnPrimaryContainer
                    )
                    Button(
                        onClick = onSwitchToClient,
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = LimpiaColors.PrimaryFixed,
                            contentColor = LimpiaColors.OnPrimaryFixed
                        )
                    ) {
                        Text("Cambiar a LimpiaHogar Cliente", fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
    }

    if (showEditPrefs) {
        AlertDialog(
            onDismissRequest = { showEditPrefs = false },
            containerColor = LimpiaColors.SurfaceContainerLowest,
            title = { Text("Preferencias de Trabajo") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Tarifa por hora: S/ $hourlyRate")
                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            FilledTonalButton(onClick = { if (hourlyRate > 18) hourlyRate-- }) { Text("-") }
                            FilledTonalButton(onClick = { if (hourlyRate < 40) hourlyRate++ }) { Text("+") }
                        }
                    }
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Aceptar hogares con mascotas")
                        Switch(checked = petFriendly, onCheckedChange = { petFriendly = it })
                    }
                }
            },
            confirmButton = {
                Button(
                    onClick = {
                        showEditPrefs = false
                        onShowToast("Preferencias actualizadas: S/ $hourlyRate/hora")
                    }
                ) {
                    Text("Guardar")
                }
            }
        )
    }

    if (showQrBadge) {
        AlertDialog(
            onDismissRequest = { showQrBadge = false },
            containerColor = LimpiaColors.SurfaceContainerLowest,
            title = { Text("Carné Digital LimpiaHogar Pro") },
            text = {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Image(
                        painter = painterResource(R.drawable.rosa_huaman),
                        contentDescription = rosaProfile.name,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .size(72.dp)
                            .clip(CircleShape)
                    )
                    Text(rosaProfile.name, fontWeight = FontWeight.Bold)
                    Text("ID Verificada: LH-PRO-48291", fontSize = 12.sp, color = LimpiaColors.Primary)
                    Icon(
                        Icons.Filled.QrCode2,
                        contentDescription = "QR Oficial",
                        modifier = Modifier.size(110.dp),
                        tint = LimpiaColors.OnSurface
                    )
                    Text(
                        "Válido para ingreso en condominios y edificios de Lima.",
                        fontSize = 11.sp,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                }
            },
            confirmButton = {
                Button(
                    onClick = {
                        showQrBadge = false
                        onShowToast("Carné digital guardado en tu dispositivo")
                    }
                ) {
                    Text("Descargar")
                }
            },
            dismissButton = {
                TextButton(onClick = { showQrBadge = false }) { Text("Cerrar") }
            }
        )
    }
}

@Composable
private fun ProStatBox(label: String, value: String, modifier: Modifier = Modifier) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(12.dp))
            .background(LimpiaColors.SurfaceContainerLow)
            .padding(10.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(value, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = LimpiaColors.Primary)
        Text(label, fontSize = 10.sp, color = LimpiaColors.OnSurfaceVariant)
    }
}

@Composable
private fun CredentialItem(text: String) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Icon(Icons.Filled.CheckCircle, contentDescription = null, tint = LimpiaColors.Primary, modifier = Modifier.size(18.dp))
        Spacer(modifier = Modifier.width(8.dp))
        Text(text, fontSize = 13.sp)
    }
}
