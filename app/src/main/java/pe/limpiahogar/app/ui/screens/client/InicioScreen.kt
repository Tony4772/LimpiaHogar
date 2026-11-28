package pe.limpiahogar.app.ui.screens.client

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
import androidx.compose.material.icons.outlined.Chat
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import pe.limpiahogar.app.model.*
import pe.limpiahogar.app.ui.theme.LimpiaColors

@Composable
fun InicioScreen(
    specialists: List<Specialist>,
    activeAddress: ClientAddress,
    selectedDistrict: String,
    onSelectDistrict: (String) -> Unit,
    onOpenAddressDialog: () -> Unit,
    onViewSpecialist: (Specialist) -> Unit,
    onBookSpecialist: (Specialist, String) -> Unit,
    onOpenChat: (Specialist) -> Unit,
    onViewAllSpecialists: () -> Unit
) {
    var searchQuery by remember { mutableStateOf("") }
    var quickFilter by remember { mutableStateOf("all") }

    val filteredSpecialists = remember(specialists, searchQuery, selectedDistrict, quickFilter) {
        specialists.filter { sp ->
            val matchesQuery = searchQuery.isBlank() ||
                sp.name.contains(searchQuery, ignoreCase = true) ||
                sp.specialtySubtitle.contains(searchQuery, ignoreCase = true)
            val matchesDist = selectedDistrict == "Todos" ||
                sp.district == selectedDistrict ||
                sp.coverageZones.contains(selectedDistrict)
            val matchesQuick = when (quickFilter) {
                "top" -> sp.rating >= 4.8
                "today" -> sp.availableToday
                else -> true
            }
            matchesQuery && matchesDist && matchesQuick
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(LimpiaColors.Surface),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)
    ) {
        // 1. Greeting, Address & District Chips
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.Top
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Hola, Mariana 👋",
                            style = MaterialTheme.typography.headlineLarge,
                            color = LimpiaColors.OnSurface
                        )
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            modifier = Modifier
                                .clickable(onClick = onOpenAddressDialog)
                                .padding(vertical = 2.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Filled.NearMe,
                                contentDescription = null,
                                tint = LimpiaColors.Primary,
                                modifier = Modifier.size(16.dp)
                            )
                            Spacer(modifier = Modifier.width(4.dp))
                            Text(
                                text = activeAddress.street,
                                style = MaterialTheme.typography.bodyMedium,
                                fontWeight = FontWeight.SemiBold,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                            Icon(
                                imageVector = Icons.Filled.KeyboardArrowDown,
                                contentDescription = null,
                                tint = LimpiaColors.Primary,
                                modifier = Modifier.size(18.dp)
                            )
                        }
                    }

                    Row(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.45f))
                            .padding(horizontal = 10.dp, vertical = 6.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = Icons.Filled.VerifiedUser,
                            contentDescription = null,
                            tint = LimpiaColors.Primary,
                            modifier = Modifier.size(14.dp)
                        )
                        Spacer(modifier = Modifier.width(4.dp))
                        Text(
                            text = "LIMA SEGURA",
                            style = MaterialTheme.typography.labelSmall,
                            color = LimpiaColors.OnPrimaryFixedVariant
                        )
                    }
                }

                LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    items(MockData.districts) { dist ->
                        val active = selectedDistrict == dist
                        FilterChip(
                            selected = active,
                            onClick = { onSelectDistrict(if (active) "Todos" else dist) },
                            label = { Text(dist, fontSize = 12.sp, fontWeight = FontWeight.SemiBold) },
                            leadingIcon = if (active) {
                                {
                                    Icon(
                                        Icons.Filled.Check,
                                        contentDescription = null,
                                        modifier = Modifier.size(16.dp)
                                    )
                                }
                            } else null,
                            shape = CircleShape,
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = LimpiaColors.Primary,
                                selectedLabelColor = LimpiaColors.OnPrimary,
                                selectedLeadingIconColor = LimpiaColors.OnPrimary,
                                containerColor = LimpiaColors.SurfaceContainer,
                                labelColor = LimpiaColors.OnSurfaceVariant
                            ),
                            border = null
                        )
                    }
                }
            }
        }

        // 2. Search & Quick Filter Pills
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                OutlinedTextField(
                    value = searchQuery,
                    onValueChange = { searchQuery = it },
                    placeholder = { Text("Buscar por servicio o especialista...") },
                    leadingIcon = {
                        Icon(Icons.Filled.Search, contentDescription = null, tint = LimpiaColors.Outline)
                    },
                    singleLine = true,
                    shape = RoundedCornerShape(14.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedContainerColor = LimpiaColors.SurfaceContainerLowest,
                        unfocusedContainerColor = LimpiaColors.SurfaceContainerLowest,
                        unfocusedBorderColor = Color.Transparent,
                        focusedBorderColor = LimpiaColors.Primary
                    ),
                    modifier = Modifier.fillMaxWidth()
                )

                LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    item {
                        FilterChip(
                            selected = quickFilter == "pnp",
                            onClick = { quickFilter = if (quickFilter == "pnp") "all" else "pnp" },
                            label = { Text("DNI PNP 100%", fontSize = 11.sp) },
                            leadingIcon = {
                                Icon(
                                    Icons.Filled.VerifiedUser,
                                    contentDescription = null,
                                    modifier = Modifier.size(14.dp)
                                )
                            }
                        )
                    }
                    item {
                        FilterChip(
                            selected = quickFilter == "top",
                            onClick = { quickFilter = if (quickFilter == "top") "all" else "top" },
                            label = { Text("4.8+ estrellas", fontSize = 11.sp) },
                            leadingIcon = {
                                Icon(
                                    Icons.Filled.Star,
                                    contentDescription = null,
                                    modifier = Modifier.size(14.dp)
                                )
                            }
                        )
                    }
                    item {
                        FilterChip(
                            selected = quickFilter == "today",
                            onClick = { quickFilter = if (quickFilter == "today") "all" else "today" },
                            label = { Text("Hoy mismo", fontSize = 11.sp) },
                            leadingIcon = {
                                Icon(
                                    Icons.Filled.Bolt,
                                    contentDescription = null,
                                    modifier = Modifier.size(14.dp)
                                )
                            }
                        )
                    }
                }
            }
        }

        // 3. Banner Garantía LimpiaHogar
        item {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(18.dp))
                    .background(
                        Brush.horizontalGradient(
                            listOf(LimpiaColors.Primary, LimpiaColors.PrimaryContainer)
                        )
                    )
                    .padding(16.dp)
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Box(
                        modifier = Modifier
                            .size(44.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(Color.White.copy(alpha = 0.2f)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            Icons.Filled.Verified,
                            contentDescription = null,
                            tint = LimpiaColors.PrimaryFixed,
                            modifier = Modifier.size(26.dp)
                        )
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(
                                text = "Garantía de Confianza",
                                style = MaterialTheme.typography.titleLarge,
                                color = Color.White,
                                fontWeight = FontWeight.Bold
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Box(
                                modifier = Modifier
                                    .clip(CircleShape)
                                    .background(LimpiaColors.TertiaryFixed)
                                    .padding(horizontal = 6.dp, vertical = 2.dp)
                            ) {
                                Text(
                                    text = "OFICIAL",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = LimpiaColors.OnTertiaryFixed
                                )
                            }
                        }
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "100% profesionales verificadas con antecedentes penales y policiales ante la PNP.",
                            style = MaterialTheme.typography.bodySmall,
                            color = LimpiaColors.OnPrimaryContainer
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(
                                    Icons.Filled.Security,
                                    contentDescription = null,
                                    tint = LimpiaColors.PrimaryFixed,
                                    modifier = Modifier.size(15.dp)
                                )
                                Spacer(modifier = Modifier.width(4.dp))
                                Text(
                                    "Seguro S/ 10,000",
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = LimpiaColors.OnPrimaryContainer
                                )
                            }
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(
                                    Icons.Filled.SentimentVerySatisfied,
                                    contentDescription = null,
                                    tint = LimpiaColors.PrimaryFixed,
                                    modifier = Modifier.size(15.dp)
                                )
                                Spacer(modifier = Modifier.width(4.dp))
                                Text(
                                    "Re-limpieza gratis",
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = LimpiaColors.OnPrimaryContainer
                                )
                            }
                        }
                    }
                }
            }
        }

        // 4. Service Categories Carousel
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column {
                        Text(
                            "Servicios para tu hogar",
                            style = MaterialTheme.typography.titleLarge,
                            color = LimpiaColors.OnSurface
                        )
                        Text(
                            "Tarifas transparentes por hora",
                            style = MaterialTheme.typography.bodySmall,
                            color = LimpiaColors.OnSurfaceVariant
                        )
                    }
                    TextButton(onClick = onViewAllSpecialists) {
                        Text("Ver todos", color = LimpiaColors.Primary, fontWeight = FontWeight.Bold)
                    }
                }

                LazyRow(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    items(MockData.categories) { cat ->
                        val catIcon = when (cat.id) {
                            "profunda" -> Icons.Filled.Sanitizer
                            "planchado" -> Icons.Filled.Iron
                            "post-mudanza" -> Icons.Filled.LocalShipping
                            else -> Icons.Filled.CleaningServices
                        }
                        Surface(
                            shape = RoundedCornerShape(16.dp),
                            color = LimpiaColors.SurfaceContainerLowest,
                            shadowElevation = 1.dp,
                            modifier = Modifier
                                .width(156.dp)
                                .clickable { onBookSpecialist(specialists.first(), cat.title) }
                        ) {
                            Column(modifier = Modifier.padding(14.dp)) {
                                Box(
                                    modifier = Modifier
                                        .size(44.dp)
                                        .clip(RoundedCornerShape(12.dp))
                                        .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.45f)),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Icon(catIcon, contentDescription = null, tint = LimpiaColors.Primary)
                                }
                                Spacer(modifier = Modifier.height(10.dp))
                                Text(
                                    cat.title,
                                    style = MaterialTheme.typography.labelLarge,
                                    color = LimpiaColors.OnSurface
                                )
                                Text(
                                    cat.subtitle,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = LimpiaColors.OnSurfaceVariant
                                )
                                Spacer(modifier = Modifier.height(10.dp))
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clip(RoundedCornerShape(8.dp))
                                        .background(LimpiaColors.SurfaceContainerLow)
                                        .padding(horizontal = 8.dp, vertical = 6.dp),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Text("Desde", fontSize = 10.sp, color = LimpiaColors.Outline)
                                    Text(
                                        "S/ ${cat.priceFrom}/h",
                                        fontSize = 12.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = LimpiaColors.Primary
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        // 5. Verified Specialists Header
        item {
            Column {
                Text(
                    "Especialistas cerca de ti",
                    style = MaterialTheme.typography.titleLarge,
                    color = LimpiaColors.OnSurface
                )
                Text(
                    if (selectedDistrict == "Todos") "Disponibles en Lima Metropolitana"
                    else "Disponibles en $selectedDistrict y distritos vecinos",
                    style = MaterialTheme.typography.bodySmall,
                    color = LimpiaColors.OnSurfaceVariant
                )
            }
        }

        // Specialist Cards
        items(filteredSpecialists, key = { it.id }) { sp ->
            SpecialistHomeCard(
                specialist = sp,
                onClickProfile = { onViewSpecialist(sp) },
                onClickBook = { onBookSpecialist(sp, "Limpieza Integral Doméstica") },
                onClickChat = { onOpenChat(sp) }
            )
        }

        // 6. Testimonials Carousel
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        Icons.Filled.Forum,
                        contentDescription = null,
                        tint = LimpiaColors.Primary,
                        modifier = Modifier.size(20.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("Experiencias en Lima", style = MaterialTheme.typography.titleLarge)
                }
                LazyRow(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    items(MockData.testimonials) { t ->
                        Surface(
                            shape = RoundedCornerShape(16.dp),
                            color = LimpiaColors.SurfaceContainerLow,
                            modifier = Modifier.width(256.dp)
                        ) {
                            Column(modifier = Modifier.padding(14.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Row {
                                        repeat(t.rating) {
                                            Icon(
                                                Icons.Filled.Star,
                                                contentDescription = null,
                                                tint = LimpiaColors.Tertiary,
                                                modifier = Modifier.size(16.dp)
                                            )
                                        }
                                    }
                                    Text(t.dateLabel, fontSize = 11.sp, color = LimpiaColors.Outline)
                                }
                                Spacer(modifier = Modifier.height(8.dp))
                                Text(
                                    "\"${t.quote}\"",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = LimpiaColors.OnSurface
                                )
                                Spacer(modifier = Modifier.height(10.dp))
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Box(
                                        modifier = Modifier
                                            .size(28.dp)
                                            .clip(CircleShape)
                                            .background(LimpiaColors.SecondaryContainer),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Text(
                                            t.initials,
                                            fontSize = 11.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = LimpiaColors.Secondary
                                        )
                                    }
                                    Spacer(modifier = Modifier.width(8.dp))
                                    Column {
                                        Text(t.author, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                                        Text(t.district, fontSize = 10.sp, color = LimpiaColors.Outline)
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        // 7. Payment Trust Footer
        item {
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = LimpiaColors.SurfaceContainerLowest,
                shadowElevation = 1.dp,
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Filled.Payments, contentDescription = null, tint = LimpiaColors.Primary)
                        Spacer(modifier = Modifier.width(10.dp))
                        Column {
                            Text("Pagos 100% Seguros", style = MaterialTheme.typography.labelLarge)
                            Text(
                                "Paga con Yape, Plin o Tarjeta",
                                style = MaterialTheme.typography.bodySmall,
                                color = LimpiaColors.Outline
                            )
                        }
                    }
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        listOf("YAPE", "PLIN").forEach { tag ->
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(6.dp))
                                    .background(LimpiaColors.SurfaceContainer)
                                    .padding(horizontal = 8.dp, vertical = 4.dp)
                            ) {
                                Text(tag, fontSize = 10.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun SpecialistHomeCard(
    specialist: Specialist,
    onClickProfile: () -> Unit,
    onClickBook: () -> Unit,
    onClickChat: () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(18.dp),
        color = LimpiaColors.SurfaceContainerLowest,
        shadowElevation = 2.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(onClick = onClickProfile),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Box {
                    Image(
                        painter = painterResource(specialist.avatarRes),
                        contentDescription = specialist.name,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .size(64.dp)
                            .clip(CircleShape)
                    )
                    Box(
                        modifier = Modifier
                            .align(Alignment.BottomEnd)
                            .size(16.dp)
                            .clip(CircleShape)
                            .background(Color.White)
                            .padding(2.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .fillMaxSize()
                                .clip(CircleShape)
                                .background(
                                    if (specialist.availableToday) LimpiaColors.PrimaryFixedDim
                                    else LimpiaColors.OutlineVariant
                                )
                        )
                    }
                }

                Column(modifier = Modifier.weight(1f)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            specialist.shortName,
                            style = MaterialTheme.typography.titleLarge,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.weight(1f)
                        )
                        Text(
                            "S/ ${specialist.hourlyRate}/h",
                            fontSize = 20.sp,
                            fontWeight = FontWeight.ExtraBold,
                            color = LimpiaColors.Primary
                        )
                    }
                    Text(
                        specialist.specialtySubtitle,
                        style = MaterialTheme.typography.bodySmall,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            Icons.Filled.Star,
                            contentDescription = null,
                            tint = LimpiaColors.Tertiary,
                            modifier = Modifier.size(16.dp)
                        )
                        Spacer(modifier = Modifier.width(3.dp))
                        Text(
                            String.format("%.2f", specialist.rating),
                            style = MaterialTheme.typography.labelMedium
                        )
                        Text(
                            " (${specialist.serviceCount}) · ${specialist.district} (${specialist.distanceKm} km)",
                            style = MaterialTheme.typography.bodySmall,
                            color = LimpiaColors.Outline,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                }
            }

            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                Box(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(LimpiaColors.TertiaryFixed.copy(alpha = 0.5f))
                        .padding(horizontal = 8.dp, vertical = 4.dp)
                ) {
                    Text(
                        "DNI PNP Validado",
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        color = LimpiaColors.OnTertiaryFixed
                    )
                }
                Box(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(LimpiaColors.SurfaceContainerHigh)
                        .padding(horizontal = 8.dp, vertical = 4.dp)
                ) {
                    Text(
                        specialist.availabilityLabel,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                }
            }

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .background(LimpiaColors.SurfaceContainerLow)
                    .padding(10.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Icon(
                    Icons.Filled.FormatQuote,
                    contentDescription = null,
                    tint = LimpiaColors.Primary,
                    modifier = Modifier.size(18.dp)
                )
                Text(
                    "\"${specialist.quotePreview}\"",
                    style = MaterialTheme.typography.bodySmall,
                    fontStyle = FontStyle.Italic,
                    color = LimpiaColors.OnSurfaceVariant
                )
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Button(
                    onClick = onClickBook,
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = LimpiaColors.Primary),
                    modifier = Modifier
                        .weight(1f)
                        .height(46.dp)
                ) {
                    Icon(Icons.Filled.CalendarMonth, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("Reservar con ${specialist.shortName.substringBefore(" ")}")
                }
                FilledTonalIconButton(
                    onClick = onClickChat,
                    modifier = Modifier.size(46.dp),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Icon(Icons.Outlined.Chat, contentDescription = "Chatear")
                }
            }
        }
    }
}
