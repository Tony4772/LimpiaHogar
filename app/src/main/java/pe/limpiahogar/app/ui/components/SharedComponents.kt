package pe.limpiahogar.app.ui.components

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import pe.limpiahogar.app.R
import pe.limpiahogar.app.model.*
import pe.limpiahogar.app.ui.theme.LimpiaColors

@Composable
fun BrandLogoMark(modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .size(36.dp)
            .clip(RoundedCornerShape(10.dp))
            .background(LimpiaColors.Primary),
        contentAlignment = Alignment.Center
    ) {
        Icon(
            imageVector = Icons.Filled.CleaningServices,
            contentDescription = "LimpiaHogar",
            tint = LimpiaColors.OnPrimary,
            modifier = Modifier.size(20.dp)
        )
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ClientTopBar(
    activeAddress: ClientAddress,
    sectionLabel: String,
    onAddressClick: () -> Unit,
    onNotificationsClick: () -> Unit,
    onProfileClick: () -> Unit
) {
    Surface(
        color = LimpiaColors.Surface.copy(alpha = 0.95f),
        shadowElevation = 2.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .height(64.dp)
                .padding(horizontal = 16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .weight(1f)
                    .clickable(onClick = onAddressClick)
            ) {
                BrandLogoMark()
                Spacer(modifier = Modifier.width(10.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            imageVector = Icons.Filled.LocationOn,
                            contentDescription = null,
                            tint = LimpiaColors.Primary,
                            modifier = Modifier.size(16.dp)
                        )
                        Spacer(modifier = Modifier.width(2.dp))
                        Text(
                            text = "${activeAddress.district}, Lima",
                            style = MaterialTheme.typography.labelLarge,
                            color = LimpiaColors.OnSurface,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                        Icon(
                            imageVector = Icons.Filled.ExpandMore,
                            contentDescription = null,
                            tint = LimpiaColors.OnSurfaceVariant,
                            modifier = Modifier.size(16.dp)
                        )
                    }
                    Text(
                        text = sectionLabel.uppercase(),
                        style = MaterialTheme.typography.labelSmall,
                        color = LimpiaColors.Outline
                    )
                }
            }

            Row(verticalAlignment = Alignment.CenterVertically) {
                IconButton(onClick = onNotificationsClick) {
                    Icon(
                        imageVector = Icons.Outlined.Notifications,
                        contentDescription = "Notificaciones",
                        tint = LimpiaColors.OnSurfaceVariant
                    )
                }
                IconButton(onClick = onProfileClick) {
                    Image(
                        painter = painterResource(R.drawable.mariana_costa),
                        contentDescription = "Perfil de Mariana",
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .size(32.dp)
                            .clip(CircleShape)
                    )
                }
            }
        }
    }
}

@Composable
fun StackTopBar(
    title: String,
    onBack: () -> Unit,
    onProfileClick: () -> Unit
) {
    Surface(
        color = LimpiaColors.Surface.copy(alpha = 0.95f),
        shadowElevation = 2.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .height(64.dp)
                .padding(horizontal = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier.weight(1f)
            ) {
                IconButton(onClick = onBack) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                        contentDescription = "Volver",
                        tint = LimpiaColors.OnSurface
                    )
                }
                BrandLogoMark(modifier = Modifier.size(30.dp))
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleLarge,
                    color = LimpiaColors.OnSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            IconButton(onClick = onProfileClick) {
                Image(
                    painter = painterResource(R.drawable.mariana_costa),
                    contentDescription = "Perfil",
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .size(32.dp)
                        .clip(CircleShape)
                )
            }
        }
    }
}

@Composable
fun ProTopBar(
    sectionLabel: String,
    isOnline: Boolean,
    onToggleOnline: () -> Unit,
    onNotificationsClick: () -> Unit,
    onAccountClick: () -> Unit
) {
    Surface(
        color = LimpiaColors.Surface.copy(alpha = 0.95f),
        shadowElevation = 2.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .height(64.dp)
                .padding(horizontal = 16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                BrandLogoMark()
                Spacer(modifier = Modifier.width(10.dp))
                Column {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = "LimpiaHogar",
                            style = MaterialTheme.typography.titleLarge,
                            color = LimpiaColors.OnSurface
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Box(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(LimpiaColors.PrimaryContainer)
                                .padding(horizontal = 6.dp, vertical = 2.dp)
                        ) {
                            Text(
                                text = "PRO",
                                style = MaterialTheme.typography.labelSmall,
                                color = LimpiaColors.OnPrimaryContainer
                            )
                        }
                    }
                    Text(
                        text = sectionLabel,
                        style = MaterialTheme.typography.labelSmall,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                }
            }

            Row(verticalAlignment = Alignment.CenterVertically) {
                Row(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(LimpiaColors.SurfaceContainerLow)
                        .clickable(onClick = onToggleOnline)
                        .padding(horizontal = 10.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(8.dp)
                            .clip(CircleShape)
                            .background(if (isOnline) LimpiaColors.Primary else LimpiaColors.Outline)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = if (isOnline) "En línea" else "Pausa",
                        style = MaterialTheme.typography.labelMedium,
                        color = if (isOnline) LimpiaColors.Primary else LimpiaColors.Outline
                    )
                }
                IconButton(onClick = onNotificationsClick) {
                    Icon(
                        imageVector = Icons.Outlined.Notifications,
                        contentDescription = "Notificaciones",
                        tint = LimpiaColors.OnSurfaceVariant
                    )
                }
                IconButton(onClick = onAccountClick) {
                    Image(
                        painter = painterResource(R.drawable.rosa_huaman),
                        contentDescription = "Rosa Pro",
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .size(32.dp)
                            .clip(CircleShape)
                    )
                }
            }
        }
    }
}

@Composable
fun ClientBottomBar(
    currentTab: ClientTab,
    onSelectTab: (ClientTab) -> Unit
) {
    NavigationBar(
        containerColor = LimpiaColors.SurfaceContainerLowest,
        tonalElevation = 4.dp
    ) {
        val items = listOf(
            ClientTab.INICIO to Icons.Outlined.Home,
            ClientTab.PROFESIONALES to Icons.Outlined.Group,
            ClientTab.RESERVAS to Icons.Outlined.CalendarMonth,
            ClientTab.MI_PERFIL to Icons.Outlined.Person
        )
        items.forEach { (tab, icon) ->
            val selected = currentTab == tab
            NavigationBarItem(
                selected = selected,
                onClick = { onSelectTab(tab) },
                icon = { Icon(imageVector = icon, contentDescription = tab.label) },
                label = { Text(tab.label, maxLines = 1, fontSize = 10.sp) },
                colors = NavigationBarItemDefaults.colors(
                    selectedIconColor = LimpiaColors.Primary,
                    selectedTextColor = LimpiaColors.Primary,
                    indicatorColor = LimpiaColors.PrimaryFixed.copy(alpha = 0.5f),
                    unselectedIconColor = LimpiaColors.OnSurfaceVariant,
                    unselectedTextColor = LimpiaColors.OnSurfaceVariant
                )
            )
        }
    }
}

@Composable
fun ProBottomBar(
    currentTab: ProTab,
    onSelectTab: (ProTab) -> Unit
) {
    NavigationBar(
        containerColor = LimpiaColors.SurfaceContainerLowest,
        tonalElevation = 4.dp
    ) {
        val items = listOf(
            ProTab.SERVICIOS to Icons.Outlined.WorkOutline,
            ProTab.AGENDA to Icons.Outlined.CalendarToday,
            ProTab.GANANCIAS to Icons.Outlined.AccountBalanceWallet,
            ProTab.MI_CUENTA to Icons.Outlined.Badge
        )
        items.forEach { (tab, icon) ->
            val selected = currentTab == tab
            NavigationBarItem(
                selected = selected,
                onClick = { onSelectTab(tab) },
                icon = { Icon(imageVector = icon, contentDescription = tab.label) },
                label = { Text(tab.label, maxLines = 1, fontSize = 10.sp) },
                colors = NavigationBarItemDefaults.colors(
                    selectedIconColor = LimpiaColors.Primary,
                    selectedTextColor = LimpiaColors.Primary,
                    indicatorColor = LimpiaColors.PrimaryFixed.copy(alpha = 0.5f),
                    unselectedIconColor = LimpiaColors.OnSurfaceVariant,
                    unselectedTextColor = LimpiaColors.OnSurfaceVariant
                )
            )
        }
    }
}

@Composable
fun AddressDialog(
    addresses: List<ClientAddress>,
    activeAddressId: String,
    onSelect: (ClientAddress) -> Unit,
    onAdd: (String, String, String, String) -> Unit,
    onDismiss: () -> Unit
) {
    var adding by remember { mutableStateOf(false) }
    var label by remember { mutableStateOf("") }
    var street by remember { mutableStateOf("") }
    var district by remember { mutableStateOf("Miraflores") }
    var reference by remember { mutableStateOf("") }

    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = LimpiaColors.SurfaceContainerLowest,
        title = {
            Text(
                text = if (adding) "Nueva dirección en Lima" else "Elige tu dirección",
                style = MaterialTheme.typography.titleLarge
            )
        },
        text = {
            if (!adding) {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    addresses.forEach { addr ->
                        val active = addr.id == activeAddressId
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(12.dp))
                                .background(
                                    if (active) LimpiaColors.PrimaryFixed.copy(alpha = 0.35f)
                                    else LimpiaColors.SurfaceContainerLow
                                )
                                .clickable {
                                    onSelect(addr)
                                    onDismiss()
                                }
                                .padding(12.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Icon(
                                imageVector = Icons.Filled.LocationOn,
                                contentDescription = null,
                                tint = if (active) LimpiaColors.Primary else LimpiaColors.Secondary
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Column(modifier = Modifier.weight(1f)) {
                                Text(addr.label, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                Text(addr.street, fontSize = 13.sp)
                                Text(
                                    "${addr.district} • ${addr.reference}",
                                    fontSize = 11.sp,
                                    color = LimpiaColors.OnSurfaceVariant
                                )
                            }
                            if (active) {
                                Icon(
                                    imageVector = Icons.Filled.CheckCircle,
                                    contentDescription = null,
                                    tint = LimpiaColors.Primary
                                )
                            }
                        }
                    }
                    TextButton(
                        onClick = { adding = true },
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Icon(Icons.Filled.AddLocationAlt, contentDescription = null)
                        Spacer(modifier = Modifier.width(6.dp))
                        Text("Agregar nueva dirección")
                    }
                }
            } else {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = label,
                        onValueChange = { label = it },
                        label = { Text("Etiqueta (ej. Casa, Dpto)") },
                        singleLine = true
                    )
                    OutlinedTextField(
                        value = street,
                        onValueChange = { street = it },
                        label = { Text("Dirección exacta") },
                        singleLine = true
                    )
                    OutlinedTextField(
                        value = district,
                        onValueChange = { district = it },
                        label = { Text("Distrito") },
                        singleLine = true
                    )
                    OutlinedTextField(
                        value = reference,
                        onValueChange = { reference = it },
                        label = { Text("Referencia") },
                        singleLine = true
                    )
                }
            }
        },
        confirmButton = {
            if (adding) {
                Button(
                    onClick = {
                        if (street.isNotBlank()) {
                            onAdd(label, street, district, reference)
                            onDismiss()
                        }
                    }
                ) {
                    Text("Guardar")
                }
            } else {
                TextButton(onClick = onDismiss) {
                    Text("Cerrar")
                }
            }
        },
        dismissButton = {
            if (adding) {
                TextButton(onClick = { adding = false }) {
                    Text("Volver")
                }
            }
        }
    )
}

@Composable
fun LiveChatDialog(
    specialist: Specialist,
    messages: List<ChatMessage>,
    onSend: (String) -> Unit,
    onDismiss: () -> Unit
) {
    var draft by remember { mutableStateOf("") }

    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = LimpiaColors.SurfaceContainerLowest,
        title = {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Image(
                    painter = painterResource(specialist.avatarRes),
                    contentDescription = specialist.shortName,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .size(40.dp)
                        .clip(CircleShape)
                )
                Spacer(modifier = Modifier.width(10.dp))
                Column {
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
                        "${specialist.district} • Especialista Verificada",
                        style = MaterialTheme.typography.bodySmall,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                }
            }
        },
        text = {
            Column(modifier = Modifier.fillMaxWidth()) {
                LazyColumn(
                    modifier = Modifier
                        .fillMaxWidth()
                        .heightIn(min = 180.dp, max = 280.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    items(messages) { msg ->
                        Box(
                            modifier = Modifier.fillMaxWidth(),
                            contentAlignment = if (msg.fromUser) Alignment.CenterEnd else Alignment.CenterStart
                        ) {
                            Column(
                                modifier = Modifier
                                    .widthIn(max = 240.dp)
                                    .clip(RoundedCornerShape(14.dp))
                                    .background(
                                        if (msg.fromUser) LimpiaColors.Primary
                                        else LimpiaColors.SurfaceContainerLow
                                    )
                                    .padding(horizontal = 12.dp, vertical = 8.dp)
                            ) {
                                Text(
                                    text = msg.text,
                                    color = if (msg.fromUser) Color.White else LimpiaColors.OnSurface,
                                    fontSize = 13.sp
                                )
                                Text(
                                    text = msg.time,
                                    color = if (msg.fromUser) Color.White.copy(alpha = 0.8f) else LimpiaColors.Outline,
                                    fontSize = 10.sp
                                )
                            }
                        }
                    }
                }
                Spacer(modifier = Modifier.height(10.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    OutlinedTextField(
                        value = draft,
                        onValueChange = { draft = it },
                        placeholder = { Text("Escribe un mensaje...") },
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    IconButton(
                        onClick = {
                            if (draft.isNotBlank()) {
                                onSend(draft.trim())
                                draft = ""
                            }
                        },
                        modifier = Modifier
                            .clip(RoundedCornerShape(12.dp))
                            .background(LimpiaColors.Primary)
                    ) {
                        Icon(
                            Icons.AutoMirrored.Filled.Send,
                            contentDescription = "Enviar",
                            tint = Color.White
                        )
                    }
                }
            }
        },
        confirmButton = {
            TextButton(onClick = onDismiss) {
                Text("Cerrar")
            }
        }
    )
}

@Composable
fun NotificationsDialog(
    mode: AppMode,
    onSwitchMode: () -> Unit,
    onDismiss: () -> Unit
) {
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = LimpiaColors.SurfaceContainerLowest,
        title = { Text("Notificaciones", style = MaterialTheme.typography.titleLarge) },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(12.dp))
                        .background(LimpiaColors.PrimaryFixed.copy(alpha = 0.3f))
                        .padding(12.dp)
                ) {
                    Column {
                        Text(
                            text = if (mode == AppMode.CLIENT) "Rosa Huamán está en camino"
                            else "Nueva solicitud en Miraflores",
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp
                        )
                        Text(
                            text = if (mode == AppMode.CLIENT) {
                                "Llegada estimada a Av. Larco 743 en 18 minutos. PIN #4829."
                            } else {
                                "Limpieza Profunda hoy 2:30 PM — Pago neto S/ 102.00."
                            },
                            fontSize = 12.sp,
                            color = LimpiaColors.OnSurfaceVariant
                        )
                    }
                }
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = if (mode == AppMode.CLIENT) "Modo: Cliente" else "Modo: Pro",
                        fontSize = 12.sp,
                        color = LimpiaColors.OnSurfaceVariant
                    )
                    TextButton(onClick = {
                        onDismiss()
                        onSwitchMode()
                    }) {
                        Text(
                            if (mode == AppMode.CLIENT) "Cambiar a Modo Pro"
                            else "Cambiar a Modo Cliente"
                        )
                    }
                }
            }
        },
        confirmButton = {
            TextButton(onClick = onDismiss) { Text("Cerrar") }
        }
    )
}
