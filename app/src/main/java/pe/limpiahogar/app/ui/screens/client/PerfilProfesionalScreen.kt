package pe.limpiahogar.app.ui.screens.client

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.Chat
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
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
fun PerfilProfesionalScreen(
    specialist: Specialist,
    onBook: (Specialist) -> Unit,
    onOpenChat: (Specialist) -> Unit
) {
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(LimpiaColors.Surface)
    ) {
        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 104.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Hero Card
            item {
                Surface(
                    shape = RoundedCornerShape(18.dp),
                    color = LimpiaColors.SurfaceContainerLowest,
                    shadowElevation = 3.dp,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Row(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                            Image(
                                painter = painterResource(specialist.avatarRes),
                                contentDescription = specialist.name,
                                contentScale = ContentScale.Crop,
                                modifier = Modifier
                                    .size(76.dp)
                                    .clip(CircleShape)
                            )
                            Column(modifier = Modifier.weight(1f)) {
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Text(
                                        specialist.name,
                                        style = MaterialTheme.typography.titleLarge,
                                        fontWeight = FontWeight.Bold
                                    )
                                    Spacer(modifier = Modifier.width(4.dp))
                                    Icon(
                                        Icons.Filled.Verified,
                                        contentDescription = null,
                                        tint = LimpiaColors.Primary,
                                        modifier = Modifier.size(18.dp)
                                    )
                                }
                                Text(
                                    "${specialist.age} años • ${specialist.roleTitle}",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = LimpiaColors.OnSurfaceVariant
                                )
                                Spacer(modifier = Modifier.height(6.dp))
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Row(
                                        modifier = Modifier
                                            .clip(CircleShape)
                                            .background(LimpiaColors.TertiaryFixed)
                                            .padding(horizontal = 8.dp, vertical = 2.dp),
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Icon(
                                            Icons.Filled.Star,
                                            contentDescription = null,
                                            tint = LimpiaColors.Tertiary,
                                            modifier = Modifier.size(14.dp)
                                        )
                                        Spacer(modifier = Modifier.width(3.dp))
                                        Text(
                                            String.format("%.2f", specialist.rating),
                                            fontSize = 12.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = LimpiaColors.Tertiary
                                        )
                                    }
                                    Spacer(modifier = Modifier.width(6.dp))
                                    Text(
                                        "(${specialist.reviewCount} reseñas de hogares)",
                                        fontSize = 12.sp,
                                        color = LimpiaColors.Secondary
                                    )
                                }
                            }
                        }

                        Spacer(modifier = Modifier.height(12.dp))
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(10.dp))
                                .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.35f))
                                .padding(horizontal = 12.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Icon(
                                Icons.Filled.NearMe,
                                contentDescription = null,
                                tint = LimpiaColors.Primary,
                                modifier = Modifier.size(18.dp)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                "Disponible hoy en ${specialist.availabilityBanner}",
                                fontSize = 12.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = LimpiaColors.OnPrimaryFixedVariant
                            )
                        }
                    }
                }
            }

            // Verification Card
            item {
                Surface(
                    shape = RoundedCornerShape(18.dp),
                    color = LimpiaColors.SurfaceContainerLow,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(
                                Icons.Filled.Security,
                                contentDescription = null,
                                tint = LimpiaColors.Primary,
                                modifier = Modifier.size(20.dp)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                "Verificación & Confianza Garantizada",
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Bold
                            )
                        }
                        VerificationRow(
                            "DNI Verificado por RENIEC",
                            "Identidad biométrica validada en plataforma oficial."
                        )
                        VerificationRow(
                            "Certificado Único Laboral & PNP",
                            "Sin antecedentes policiales, penales ni judiciales comprobado."
                        )
                        VerificationRow(
                            "Salud y Referencias Telefónicas",
                            "Exámenes médicos al día y 3 hogares contactados con récord intachable."
                        )
                    }
                }
            }

            // 3 Metrics Row
            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    StatTile(Modifier.weight(1f), "${specialist.experienceYears} años", "Experiencia")
                    StatTile(Modifier.weight(1f), specialist.punctuality, "Puntualidad")
                    StatTile(Modifier.weight(1f), "S/ ${specialist.hourlyRate}", "Por hora")
                }
            }

            // Bio
            item {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        "Acerca de ${specialist.shortName.substringBefore(" ")}",
                        style = MaterialTheme.typography.titleLarge
                    )
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = LimpiaColors.SurfaceContainerLowest,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            specialist.bio.forEach { p ->
                                Text(p, style = MaterialTheme.typography.bodyMedium, color = LimpiaColors.OnSurfaceVariant)
                            }
                        }
                    }
                }
            }

            // Coverage & Map
            item {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text("Zonas de atención en Lima", style = MaterialTheme.typography.titleLarge)
                        Text("Cobertura activa", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = LimpiaColors.Primary)
                    }
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = LimpiaColors.SurfaceContainerLowest,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                            Text(
                                specialist.coverageZones.joinToString(" · "),
                                style = MaterialTheme.typography.labelLarge,
                                color = LimpiaColors.Primary
                            )
                            Box(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(140.dp)
                                    .clip(RoundedCornerShape(12.dp))
                            ) {
                                Image(
                                    painter = painterResource(R.drawable.miraflores_map),
                                    contentDescription = "Mapa Lima Moderna",
                                    contentScale = ContentScale.Crop,
                                    modifier = Modifier.fillMaxSize()
                                )
                                Box(
                                    modifier = Modifier
                                        .fillMaxSize()
                                        .background(
                                            Brush.verticalGradient(
                                                listOf(Color.Transparent, Color.Black.copy(alpha = 0.55f))
                                            )
                                        )
                                        .padding(10.dp),
                                    contentAlignment = Alignment.BottomStart
                                ) {
                                    Text(
                                        "Ruta optimizada en Lima Moderna",
                                        color = Color.White,
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.Bold
                                    )
                                }
                            }
                        }
                    }
                }
            }

            // Reviews
            item {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text("Opiniones verificadas", style = MaterialTheme.typography.titleLarge)
                    specialist.reviews.forEach { rev ->
                        Surface(
                            shape = RoundedCornerShape(16.dp),
                            color = LimpiaColors.SurfaceContainerLowest,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(modifier = Modifier.padding(14.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Box(
                                            modifier = Modifier
                                                .size(32.dp)
                                                .clip(CircleShape)
                                                .background(LimpiaColors.SecondaryContainer),
                                            contentAlignment = Alignment.Center
                                        ) {
                                            Text(rev.initials, fontWeight = FontWeight.Bold, fontSize = 12.sp)
                                        }
                                        Spacer(modifier = Modifier.width(8.dp))
                                        Column {
                                            Text(rev.author, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                                            Text(rev.location, fontSize = 11.sp, color = LimpiaColors.Secondary)
                                        }
                                    }
                                    Row {
                                        repeat(rev.rating) {
                                            Icon(
                                                Icons.Filled.Star,
                                                contentDescription = null,
                                                tint = LimpiaColors.Tertiary,
                                                modifier = Modifier.size(15.dp)
                                            )
                                        }
                                    }
                                }
                                Spacer(modifier = Modifier.height(8.dp))
                                Text("“${rev.comment}”", style = MaterialTheme.typography.bodyMedium, color = LimpiaColors.OnSurfaceVariant)
                                Spacer(modifier = Modifier.height(6.dp))
                                Text(rev.dateLabel, fontSize = 11.sp, color = LimpiaColors.Outline)
                            }
                        }
                    }
                }
            }
        }

        // Sticky Bottom CTA Dock
        Surface(
            color = LimpiaColors.SurfaceContainerLowest.copy(alpha = 0.96f),
            shadowElevation = 10.dp,
            modifier = Modifier.align(Alignment.BottomCenter)
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .navigationBarsPadding()
                    .padding(horizontal = 16.dp, vertical = 12.dp),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                FilledTonalIconButton(
                    onClick = { onOpenChat(specialist) },
                    modifier = Modifier.size(52.dp),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Icon(Icons.Outlined.Chat, contentDescription = "Chatear")
                }

                Button(
                    onClick = { onBook(specialist) },
                    shape = RoundedCornerShape(14.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = LimpiaColors.Primary),
                    modifier = Modifier
                        .weight(1f)
                        .height(52.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(
                                "Reservar con ${specialist.shortName.substringBefore(" ")}",
                                fontWeight = FontWeight.Bold,
                                fontSize = 14.sp
                            )
                            Text(
                                "Confirmación inmediata",
                                fontSize = 11.sp,
                                color = LimpiaColors.PrimaryFixed
                            )
                        }
                        Text(
                            "S/ ${specialist.hourlyRate}/h",
                            fontSize = 18.sp,
                            fontWeight = FontWeight.ExtraBold
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun VerificationRow(title: String, desc: String) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(12.dp))
            .background(LimpiaColors.SurfaceContainerLowest)
            .padding(10.dp),
        horizontalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Box(
            modifier = Modifier
                .size(26.dp)
                .clip(CircleShape)
                .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.4f)),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                Icons.Filled.Check,
                contentDescription = null,
                tint = LimpiaColors.Primary,
                modifier = Modifier.size(16.dp)
            )
        }
        Column {
            Text(title, fontSize = 12.sp, fontWeight = FontWeight.Bold)
            Text(desc, fontSize = 12.sp, color = LimpiaColors.OnSurfaceVariant)
        }
    }
}

@Composable
private fun StatTile(modifier: Modifier, value: String, label: String) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = LimpiaColors.SurfaceContainerLowest,
        shadowElevation = 1.dp,
        modifier = modifier
    ) {
        Column(
            modifier = Modifier.padding(12.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(value, fontWeight = FontWeight.Bold, fontSize = 16.sp, color = LimpiaColors.OnSurface)
            Text(label, fontSize = 12.sp, color = LimpiaColors.Secondary)
        }
    }
}
