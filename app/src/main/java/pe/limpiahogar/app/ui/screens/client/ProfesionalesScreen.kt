package pe.limpiahogar.app.ui.screens.client

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import pe.limpiahogar.app.model.MockData
import pe.limpiahogar.app.model.Specialist
import pe.limpiahogar.app.ui.theme.LimpiaColors

@Composable
fun ProfesionalesScreen(
    specialists: List<Specialist>,
    selectedDistrict: String,
    onSelectDistrict: (String) -> Unit,
    onViewSpecialist: (Specialist) -> Unit,
    onBookSpecialist: (Specialist, String) -> Unit,
    onOpenChat: (Specialist) -> Unit
) {
    var query by remember { mutableStateOf("") }
    var selectedCat by remember { mutableStateOf("all") }

    val filtered = remember(specialists, query, selectedDistrict, selectedCat) {
        specialists.filter { sp ->
            val qOk = query.isBlank() ||
                sp.name.contains(query, ignoreCase = true) ||
                sp.specialtySubtitle.contains(query, ignoreCase = true)
            val dOk = selectedDistrict == "Todos" ||
                sp.district == selectedDistrict ||
                sp.coverageZones.contains(selectedDistrict)
            val cOk = selectedCat == "all" || sp.categories.contains(selectedCat)
            qOk && dOk && cOk
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(LimpiaColors.Surface),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text(
                    "Especialistas Verificadas",
                    style = MaterialTheme.typography.headlineMedium,
                    color = LimpiaColors.OnSurface
                )
                Text(
                    "100% acreditadas con DNI RENIEC y antecedentes PNP vigentes",
                    style = MaterialTheme.typography.bodySmall,
                    color = LimpiaColors.OnSurfaceVariant
                )
            }
        }

        item {
            OutlinedTextField(
                value = query,
                onValueChange = { query = it },
                placeholder = { Text("Buscar por nombre o especialidad...") },
                leadingIcon = { Icon(Icons.Filled.Search, contentDescription = null) },
                singleLine = true,
                shape = RoundedCornerShape(14.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedContainerColor = LimpiaColors.SurfaceContainerLowest,
                    unfocusedContainerColor = LimpiaColors.SurfaceContainerLowest,
                    unfocusedBorderColor = Color.Transparent
                ),
                modifier = Modifier.fillMaxWidth()
            )
        }

        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                item {
                    FilterChip(
                        selected = selectedCat == "all",
                        onClick = { selectedCat = "all" },
                        label = { Text("Todos", fontSize = 12.sp) },
                        shape = CircleShape
                    )
                }
                items(MockData.categories) { cat ->
                    FilterChip(
                        selected = selectedCat == cat.id,
                        onClick = { selectedCat = cat.id },
                        label = { Text(cat.title, fontSize = 12.sp) },
                        shape = CircleShape
                    )
                }
            }
        }

        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(listOf("Todos") + MockData.districts) { dist ->
                    val active = selectedDistrict == dist
                    FilterChip(
                        selected = active,
                        onClick = { onSelectDistrict(dist) },
                        label = { Text(dist, fontSize = 11.sp, fontWeight = FontWeight.Bold) }
                    )
                }
            }
        }

        items(filtered, key = { it.id }) { sp ->
            SpecialistHomeCard(
                specialist = sp,
                onClickProfile = { onViewSpecialist(sp) },
                onClickBook = { onBookSpecialist(sp, "Limpieza Integral Doméstica") },
                onClickChat = { onOpenChat(sp) }
            )
        }
    }
}
