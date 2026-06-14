package com.dreambees.android.ui

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.AutoAwesome
import androidx.compose.material.icons.outlined.Explore
import androidx.compose.material.icons.outlined.PhotoLibrary
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.ChevronRight
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Explore
import androidx.compose.material.icons.rounded.PhotoLibrary
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.dreambees.android.core.DreamBeesCoreState
import com.dreambees.android.core.DreamBeesEngine
import com.dreambees.android.domain.models.AspectRatio
import com.dreambees.android.domain.models.DreamBeeModel
import com.dreambees.android.domain.models.DreamTrailMode
import com.dreambees.android.domain.models.GenerationHistoryItem
import com.dreambees.android.domain.models.GenerationRequest
import com.dreambees.android.domain.models.GenerationStage
import com.dreambees.android.domain.models.UserWallet
import com.dreambees.android.domain.services.ZapCostPolicy
import com.dreambees.android.infrastructure.MockDreamBeesRepository
import coil.compose.AsyncImage
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private val HoneyGold = Color(0xFFFBBF24)
private val NectarPurple = Color(0xFF8B5CF6)
private val DeepGarden = Color(0xFF120B21)
private val NightCard = Color(0xFF21162F)

enum class AppTab(
    val label: String,
    val activeIcon: ImageVector,
    val inactiveIcon: ImageVector
) {
    Explore("Explore", Icons.Rounded.Explore, Icons.Outlined.Explore),
    Create("Create", Icons.Rounded.AutoAwesome, Icons.Outlined.AutoAwesome),
    MyArt("My Art", Icons.Rounded.PhotoLibrary, Icons.Outlined.PhotoLibrary),
}

@Composable
fun DreamBeesAndroidApp() {
    val repository = remember { MockDreamBeesRepository() }
    val engine = remember { DreamBeesEngine() }
    val scope = rememberCoroutineScope()
    var selectedTab by remember { mutableStateOf(AppTab.Explore) }
    var state by remember { mutableStateOf(DreamBeesCoreState()) }

    val context = androidx.compose.ui.platform.LocalContext.current
    LaunchedEffect(state.generationStage) {
        if (state.generationStage == GenerationStage.Complete) {
            android.widget.Toast.makeText(
                context,
                "Masterpiece ready! ⚡ Check it in My Art.",
                android.widget.Toast.LENGTH_LONG
            ).show()
        }
    }

    LaunchedEffect(Unit) {
        state = engine.withModels(state, repository.loadModels())
    }

    DreamBeesTheme {
        Scaffold(
            containerColor = DeepGarden,
            topBar = {
                DreamBeesTopAppBar(
                    wallet = state.wallet,
                    isOffline = state.isOffline,
                    isGenerating = state.isGenerating,
                    progress = state.progress,
                    onProgressClick = { selectedTab = AppTab.Create }
                )
            },
            bottomBar = {
                NavigationBar(
                    containerColor = Color(0xF21A1028),
                    tonalElevation = 8.dp
                ) {
                    AppTab.entries.forEach { tab ->
                        val isSelected = selectedTab == tab
                        NavigationBarItem(
                            selected = isSelected,
                            onClick = { selectedTab = tab },
                            icon = {
                                Icon(
                                    imageVector = if (isSelected) tab.activeIcon else tab.inactiveIcon,
                                    contentDescription = tab.label,
                                    tint = if (isSelected) HoneyGold else Color.White.copy(alpha = 0.6f)
                                )
                            },
                            label = {
                                Text(
                                    text = tab.label,
                                    color = if (isSelected) HoneyGold else Color.White.copy(alpha = 0.6f),
                                    fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Normal
                                )
                            },
                        )
                    }
                }
            },
        ) { padding ->
            Surface(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(padding),
                color = DeepGarden,
            ) {
                when (selectedTab) {
                    AppTab.Explore -> StyleFeedScreen(
                        state = state,
                        onSelect = { model ->
                            state = engine.selectModel(state, model)
                            selectedTab = AppTab.Create
                        },
                    )

                    AppTab.Create -> GeneratorScreen(
                        state = state,
                        blockReason = engine.blockReason(state),
                        onPromptChange = { state = engine.updatePrompt(state, it) },
                        onModeChange = { state = engine.updateMode(state, it) },
                        onAspectChange = { state = engine.updateAspectRatio(state, it) },
                        onChooseStyle = { selectedTab = AppTab.Explore },
                        onCreate = {
                            val model = state.selectedModel ?: return@GeneratorScreen
                            if (!engine.canCreate(state)) return@GeneratorScreen
                            val request = GenerationRequest(state.prompt, model, state.aspectRatio, state.mode)
                            scope.launch {
                                listOf(
                                    GenerationStage.Submitting to 12,
                                    GenerationStage.Queued to 30,
                                    GenerationStage.Processing to 64,
                                    GenerationStage.Finalizing to 88,
                                ).forEach { (stage, progress) ->
                                    state = engine.generationProgress(state, stage, progress)
                                    delay(500)
                                }
                                val item = repository.createGeneration(request)
                                state = engine.completeGeneration(state, item)
                            }
                        },
                    )

                    AppTab.MyArt -> ProfileScreen(
                        state = state,
                        onNavigateToCreate = { selectedTab = AppTab.Create },
                        onRemix = { prompt, modelName, ratio, mode ->
                            val model = state.models.find { it.name == modelName } ?: state.selectedModel
                            state = state.copy(
                                prompt = prompt,
                                selectedModel = model,
                                aspectRatio = ratio,
                                mode = mode
                            )
                            selectedTab = AppTab.Create
                        }
                    )
                }
            }
        }
    }
}

@Composable
private fun DreamBeesTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = darkColorScheme(
            primary = NectarPurple,
            secondary = HoneyGold,
            surface = NightCard,
            background = DeepGarden,
        ),
        content = content,
    )
}

@Composable
private fun DreamBeesTopAppBar(
    wallet: UserWallet,
    isOffline: Boolean,
    isGenerating: Boolean,
    progress: Int,
    onProgressClick: () -> Unit
) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        color = Color(0xF2120B21),
        shadowElevation = 4.dp
    ) {
        Row(
            modifier = Modifier
                .statusBarsPadding()
                .padding(horizontal = 20.dp, vertical = 14.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(32.dp)
                        .clip(CircleShape)
                        .background(Brush.linearGradient(listOf(HoneyGold, NectarPurple))),
                    contentAlignment = Alignment.Center
                ) {
                    Text("🐝", style = MaterialTheme.typography.titleMedium)
                }
                Spacer(Modifier.width(10.dp))
                Text(
                    text = "DreamBees AI",
                    style = MaterialTheme.typography.titleLarge.copy(
                        brush = Brush.linearGradient(
                            colors = listOf(Color.White, HoneyGold)
                        ),
                        fontWeight = FontWeight.Black
                    )
                )
            }

            Spacer(Modifier.weight(1f))

            if (isGenerating) {
                Box(
                    modifier = Modifier
                        .padding(end = 10.dp)
                        .clip(RoundedCornerShape(16.dp))
                        .background(NectarPurple.copy(alpha = 0.25f))
                        .border(1.dp, NectarPurple.copy(alpha = 0.8f), RoundedCornerShape(16.dp))
                        .clickable(onClick = onProgressClick)
                        .padding(horizontal = 10.dp, vertical = 6.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(8.dp)
                                .clip(CircleShape)
                                .background(HoneyGold)
                        )
                        Spacer(Modifier.width(6.dp))
                        Text(
                            text = "🎨 Painting $progress%",
                            color = Color.White,
                            style = MaterialTheme.typography.labelMedium,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }

            if (isOffline) {
                Box(
                    modifier = Modifier
                        .padding(end = 10.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(Color.Red.copy(alpha = 0.2f))
                        .border(1.dp, Color.Red, RoundedCornerShape(12.dp))
                        .padding(horizontal = 8.dp, vertical = 4.dp)
                ) {
                    Text("Offline", color = Color.Red, style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold)
                }
            }

            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(16.dp))
                    .background(Color.White.copy(alpha = 0.08f))
                    .border(1.dp, HoneyGold.copy(alpha = 0.3f), RoundedCornerShape(16.dp))
                    .padding(horizontal = 12.dp, vertical = 6.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text("⚡", color = HoneyGold, style = MaterialTheme.typography.labelLarge)
                    Spacer(Modifier.width(4.dp))
                    Text(
                        text = wallet.displayText().replace(" Zaps", "").replace("Unlimited", "∞"),
                        color = Color.White,
                        style = MaterialTheme.typography.labelLarge,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun StyleDetailBottomSheet(
    model: DreamBeeModel,
    onDismiss: () -> Unit,
    onSelect: () -> Unit
) {
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
        containerColor = NightCard,
        contentColor = Color.White
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .navigationBarsPadding()
                .padding(horizontal = 24.dp, vertical = 16.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(240.dp)
                    .clip(RoundedCornerShape(24.dp))
                    .background(Brush.radialGradient(listOf(HoneyGold, NectarPurple, Color(0xFF31214A)))),
                contentAlignment = Alignment.Center
            ) {
                AsyncImage(
                    model = model.imageUrl,
                    contentDescription = model.name,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = androidx.compose.ui.layout.ContentScale.Crop,
                    error = androidx.compose.ui.graphics.painter.ColorPainter(Color.Transparent)
                )
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(
                            Brush.verticalGradient(
                                listOf(Color.Transparent, Color.Black.copy(alpha = 0.6f))
                            )
                        )
                )
                Text(
                    text = "🐝",
                    style = MaterialTheme.typography.displayMedium,
                    modifier = Modifier.align(Alignment.Center)
                )
            }

            Spacer(Modifier.height(18.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = model.name,
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.Black
                )
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(12.dp))
                        .background(HoneyGold.copy(alpha = 0.15f))
                        .padding(horizontal = 12.dp, vertical = 6.dp)
                ) {
                    Text(
                        text = if (model.isFree) "Free" else "${ZapCostPolicy.costFor(model.id, "free")} Zaps",
                        color = HoneyGold,
                        fontWeight = FontWeight.Bold,
                        style = MaterialTheme.typography.labelLarge
                    )
                }
            }

            Spacer(Modifier.height(8.dp))

            val recommendation = when (model.id) {
                "anima", "fwaun" -> "Great for Cute Anime"
                "z-image-turbo-a100" -> "Fastest Generation"
                "wai-illustrious" -> "Ultra High Definition"
                "nova-3d-cg-xl" -> "Beautiful 3D Lighting"
                else -> "All-Rounder Preset"
            }
            Box(
                modifier = Modifier
                    .align(Alignment.Start)
                    .clip(RoundedCornerShape(8.dp))
                    .background(NectarPurple.copy(alpha = 0.2f))
                    .padding(horizontal = 8.dp, vertical = 4.dp)
            ) {
                Text(
                    text = recommendation,
                    color = Color(0xFFC084FC),
                    style = MaterialTheme.typography.labelSmall,
                    fontWeight = FontWeight.Bold
                )
            }

            Spacer(Modifier.height(16.dp))

            Text(
                text = model.description,
                style = MaterialTheme.typography.bodyMedium,
                color = Color.White.copy(alpha = 0.8f),
                modifier = Modifier.fillMaxWidth()
            )

            Spacer(Modifier.height(24.dp))

            Button(
                onClick = {
                    onSelect()
                    onDismiss()
                },
                modifier = Modifier
                    .fillMaxWidth()
                    .height(56.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = HoneyGold,
                    contentColor = Color(0xFF2D1B00)
                ),
                shape = RoundedCornerShape(18.dp)
            ) {
                Text(
                    text = "Select & Generate ⚡",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Black
                )
            }
            Spacer(Modifier.height(8.dp))
        }
    }
}

@Composable
private fun StyleFeedScreen(state: DreamBeesCoreState, onSelect: (DreamBeeModel) -> Unit) {
    var searchQuery by remember { mutableStateOf("") }
    var filter by remember { mutableStateOf("All") }
    val filters = listOf("All", "Beginner", "Anime", "Premium", "Fast")
    val visibleModels = state.models.filter { model ->
        val matchesFilter = when (filter) {
            "Beginner" -> model.id == "anima" || model.id == "z-image-turbo-a100"
            "Anime" -> model.description.contains("anime", ignoreCase = true)
            "Premium" -> model.id in setOf("wai-illustrious", "nova-3d-cg-xl")
            "Fast" -> model.id == "z-image-turbo-a100"
            else -> true
        }
        val matchesSearch = model.name.contains(searchQuery, ignoreCase = true) ||
                model.description.contains(searchQuery, ignoreCase = true)
        matchesFilter && matchesSearch
    }
    var selectedStyleForDetails by remember { mutableStateOf<DreamBeeModel?>(null) }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item {
            HeroHeader(
                eyebrow = "Explore / Styles",
                title = "Choose a style",
                body = state.selectedModel?.let { "Active style: ${it.name}" }
                    ?: "Select a visual direction for your next creation.",
            )
        }
        item {
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("Search styles...") },
                singleLine = true,
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Rounded.Search,
                        contentDescription = "Search",
                        tint = Color.White.copy(alpha = 0.5f)
                    )
                },
                trailingIcon = {
                    if (searchQuery.isNotEmpty()) {
                        Icon(
                            imageVector = Icons.Rounded.Close,
                            contentDescription = "Clear",
                            tint = Color.White.copy(alpha = 0.5f),
                            modifier = Modifier.clickable { searchQuery = "" }
                        )
                    }
                },
                shape = RoundedCornerShape(16.dp)
            )
        }
        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                items(filters) { item ->
                    FilterChip(
                        selected = filter == item,
                        onClick = { filter = item },
                        label = { Text(item) },
                    )
                }
            }
        }
        items(visibleModels) { model ->
            StyleCard(
                model = model,
                selected = state.selectedModel?.id == model.id,
                onClick = { selectedStyleForDetails = model },
            )
        }
    }

    selectedStyleForDetails?.let { model ->
        StyleDetailBottomSheet(
            model = model,
            onDismiss = { selectedStyleForDetails = null },
            onSelect = { onSelect(model) }
        )
    }
}

@Composable
private fun GeneratorScreen(
    state: DreamBeesCoreState,
    blockReason: String?,
    onPromptChange: (String) -> Unit,
    onModeChange: (DreamTrailMode) -> Unit,
    onAspectChange: (AspectRatio) -> Unit,
    onChooseStyle: () -> Unit,
    onCreate: () -> Unit,
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp),
    ) {
        item {
            HeroHeader(
                eyebrow = state.wallet.displayText(),
                title = "Create a picture",
                body = "Write an idea, pick a shape, tap create.",
            )
        }
        item {
            CardPanel {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("What do you want?", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    Text(
                        text = "🎲 Inspire Me",
                        color = HoneyGold,
                        fontWeight = FontWeight.Bold,
                        style = MaterialTheme.typography.labelLarge,
                        modifier = Modifier.clickable {
                            val starterPrompts = listOf(
                                "A cybernetic honeybee with glowing neon wings in a futuristic hive",
                                "Cozy cottage inside a glass jar, filled with tiny glowing fireflies",
                                "A magical forest of giant mushrooms and glowing blue pathways",
                                "A playful baby panda floating on a cotton candy cloud, pastel colors",
                                "Watercolor painting of a secret castle hidden behind a waterfall",
                                "Cute little robot tasting a honey drop, retro pixel art style",
                                "Astronaut bee playing a tiny harp on top of the moon",
                                "Dreamy fantasy library where books are flying like birds"
                            )
                            onPromptChange(starterPrompts.random())
                        }
                    )
                }
                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    value = state.prompt,
                    onValueChange = onPromptChange,
                    modifier = Modifier.fillMaxWidth(),
                    minLines = 4,
                    maxLines = 6,
                    placeholder = { Text("A friendly bee painting a rainbow…") },
                )
                Spacer(Modifier.height(10.dp))
                val suggestionChips = listOf("3D Render", "Cute Sticker", "Retro Pixel Art", "Vibrant Watercolor")
                LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    items(suggestionChips) { tag ->
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(12.dp))
                                .background(Color.White.copy(alpha = 0.06f))
                                .border(1.dp, Color.White.copy(alpha = 0.12f), RoundedCornerShape(12.dp))
                                .clickable {
                                    val current = state.prompt
                                    val addition = if (current.trim().endsWith(",")) " $tag" else if (current.isNotBlank()) ", $tag" else tag
                                    onPromptChange(current + addition)
                                }
                                .padding(horizontal = 10.dp, vertical = 6.dp)
                        ) {
                            Text(
                                text = "+ $tag",
                                color = Color.White.copy(alpha = 0.8f),
                                style = MaterialTheme.typography.labelMedium
                            )
                        }
                    }
                }
                Spacer(Modifier.height(12.dp))
                LazyRow(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    items(DreamTrailMode.entries) { mode ->
                        FilterChip(
                            selected = state.mode == mode,
                            onClick = { onModeChange(mode) },
                            label = { Text(mode.label) },
                        )
                    }
                }
            }
        }
        item {
            CardPanel {
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                    Text("Shape", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.weight(1f))
                    Text(state.aspectRatio.value, color = HoneyGold, fontWeight = FontWeight.Bold)
                }
                Spacer(Modifier.height(12.dp))
                LazyRow(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    items(AspectRatio.entries) { ratio ->
                        RatioChip(ratio, selected = ratio == state.aspectRatio, onClick = { onAspectChange(ratio) })
                    }
                }
                Spacer(Modifier.height(12.dp))
                Text(
                    text = state.aspectRatio.description,
                    color = Color.White.copy(alpha = 0.62f),
                    style = MaterialTheme.typography.bodySmall
                )
            }
        }
        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = NightCard.copy(alpha = 0.95f)),
                shape = RoundedCornerShape(28.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(onClick = onChooseStyle)
                    .border(1.dp, Color.White.copy(alpha = 0.1f), RoundedCornerShape(28.dp))
            ) {
                Row(
                    Modifier
                        .padding(18.dp)
                        .fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(48.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(Brush.linearGradient(listOf(HoneyGold, NectarPurple))),
                        contentAlignment = Alignment.Center
                    ) {
                        state.selectedModel?.let { model ->
                            AsyncImage(
                                model = model.imageUrl,
                                contentDescription = model.name,
                                modifier = Modifier.fillMaxSize(),
                                contentScale = androidx.compose.ui.layout.ContentScale.Crop
                            )
                        } ?: Text("🐝")
                    }
                    Spacer(Modifier.width(14.dp))
                    Column(Modifier.weight(1f)) {
                        Text("Style", color = Color.White.copy(alpha = 0.68f), style = MaterialTheme.typography.labelMedium)
                        Text(state.selectedModel?.name ?: "Choose a Visual Direction", fontWeight = FontWeight.Black)
                    }
                    Icon(
                        imageVector = Icons.Rounded.ChevronRight,
                        contentDescription = "Change Style",
                        tint = HoneyGold
                    )
                }
            }
        }
        item {
            Button(
                onClick = onCreate,
                enabled = blockReason == null,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(58.dp),
                colors = ButtonDefaults.buttonColors(containerColor = HoneyGold, contentColor = Color(0xFF2D1B00)),
                shape = RoundedCornerShape(22.dp),
            ) {
                Text(if (state.isGenerating) state.generationStage.label else "⚡ Create picture", fontWeight = FontWeight.Black)
            }
            blockReason?.let {
                Spacer(Modifier.height(8.dp))
                Text(it, color = Color.White.copy(alpha = 0.7f), modifier = Modifier.fillMaxWidth())
            }
        }
        item {
            PreviewPanel(state)
        }
    }
}

@Composable
private fun ProfileScreen(
    state: DreamBeesCoreState,
    onNavigateToCreate: () -> Unit,
    onRemix: (prompt: String, modelName: String, ratio: AspectRatio, mode: DreamTrailMode) -> Unit
) {
    var selectedItemForDetails by remember { mutableStateOf<GenerationHistoryItem?>(null) }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item {
            HeroHeader(
                eyebrow = "DreamBees Lite for Android",
                title = "Your garden",
                body = "Native profile and history inspired by the Electron desktop app.",
            )
        }
        item {
            CardPanel {
                Text("Credits", color = Color.White.copy(alpha = 0.7f))
                Text(state.wallet.displayText(), style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Black)
                Spacer(Modifier.height(8.dp))
                Text("Signed in as Demo Creator · Cloud sync hooks are ready for Firebase integration.")
            }
        }
        item {
            Text("Recent pictures", style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Black)
        }
        if (state.history.isEmpty()) {
            item {
                EmptyHistory(onNavigateToCreate)
            }
        } else {
            items(state.history) { item ->
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { selectedItemForDetails = item }
                ) {
                    HistoryCard(item)
                }
            }
        }
    }

    selectedItemForDetails?.let { item ->
        GalleryDetailBottomSheet(
            item = item,
            onDismiss = { selectedItemForDetails = null },
            onRemix = {
                onRemix(item.prompt, item.modelName, item.aspectRatio, item.mode)
            }
        )
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun GalleryDetailBottomSheet(
    item: GenerationHistoryItem,
    onDismiss: () -> Unit,
    onRemix: () -> Unit
) {
    val clipboardManager = androidx.compose.ui.platform.LocalClipboardManager.current
    val context = androidx.compose.ui.platform.LocalContext.current

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
        containerColor = NightCard,
        contentColor = Color.White
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .navigationBarsPadding()
                .padding(horizontal = 24.dp, vertical = 16.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(280.dp)
                    .clip(RoundedCornerShape(24.dp))
                    .background(Brush.radialGradient(listOf(HoneyGold, NectarPurple, Color(0xFF31214A)))),
                contentAlignment = Alignment.Center
            ) {
                AsyncImage(
                    model = item.imageUrl,
                    contentDescription = item.prompt,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = androidx.compose.ui.layout.ContentScale.Crop
                )
            }

            Spacer(Modifier.height(18.dp))

            Column(modifier = Modifier.fillMaxWidth()) {
                Text(
                    text = "Prompt",
                    color = HoneyGold,
                    fontWeight = FontWeight.Bold,
                    style = MaterialTheme.typography.labelLarge
                )
                Spacer(Modifier.height(6.dp))
                Text(
                    text = item.prompt,
                    style = MaterialTheme.typography.bodyLarge,
                    color = Color.White,
                    modifier = Modifier.fillMaxWidth()
                )
            }

            Spacer(Modifier.height(14.dp))

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(16.dp))
                    .background(Color.White.copy(alpha = 0.04f))
                    .padding(12.dp),
                horizontalArrangement = Arrangement.SpaceEvenly
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("Style", color = Color.White.copy(alpha = 0.6f), style = MaterialTheme.typography.labelMedium)
                    Text(item.modelName, fontWeight = FontWeight.Bold, color = Color.White)
                }
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("Shape", color = Color.White.copy(alpha = 0.6f), style = MaterialTheme.typography.labelMedium)
                    Text(item.aspectRatio.label, fontWeight = FontWeight.Bold, color = Color.White)
                }
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("Mode", color = Color.White.copy(alpha = 0.6f), style = MaterialTheme.typography.labelMedium)
                    Text(item.mode.label, fontWeight = FontWeight.Bold, color = Color.White)
                }
            }

            Spacer(Modifier.height(24.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Button(
                    onClick = {
                        clipboardManager.setText(androidx.compose.ui.text.AnnotatedString(item.prompt))
                        android.widget.Toast.makeText(context, "Prompt copied to clipboard!", android.widget.Toast.LENGTH_SHORT).show()
                    },
                    modifier = Modifier
                        .weight(1f)
                        .height(56.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = Color.White.copy(alpha = 0.1f),
                        contentColor = Color.White
                    ),
                    shape = RoundedCornerShape(18.dp)
                ) {
                    Text("Copy Prompt", fontWeight = FontWeight.Bold)
                }

                Button(
                    onClick = {
                        onRemix()
                        onDismiss()
                    },
                    modifier = Modifier
                        .weight(1f)
                        .height(56.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = HoneyGold,
                        contentColor = Color(0xFF2D1B00)
                    ),
                    shape = RoundedCornerShape(18.dp)
                ) {
                    Text("Remix ⚡", fontWeight = FontWeight.Black)
                }
            }
            Spacer(Modifier.height(12.dp))
        }
    }
}

@Composable
private fun HeroHeader(eyebrow: String, title: String, body: String) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(30.dp))
            .background(Brush.linearGradient(listOf(Color(0xFF2B1746), Color(0xFF42215E), Color(0xFF1A1028))))
            .padding(22.dp),
    ) {
        Text(eyebrow, color = HoneyGold, fontWeight = FontWeight.Bold)
        Spacer(Modifier.height(8.dp))
        Text(title, style = MaterialTheme.typography.headlineLarge, fontWeight = FontWeight.Black)
        Spacer(Modifier.height(6.dp))
        Text(body, color = Color.White.copy(alpha = 0.74f))
    }
}

@Composable
private fun StyleCard(model: DreamBeeModel, selected: Boolean, onClick: () -> Unit) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .border(
                width = if (selected) 2.dp else 1.dp,
                color = if (selected) HoneyGold else Color.White.copy(alpha = 0.10f),
                shape = RoundedCornerShape(28.dp),
            ),
        colors = CardDefaults.cardColors(containerColor = NightCard.copy(alpha = 0.94f)),
        shape = RoundedCornerShape(28.dp),
    ) {
        Row(Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
            Box(
                modifier = Modifier
                    .size(86.dp)
                    .clip(RoundedCornerShape(24.dp))
                    .background(Brush.radialGradient(listOf(HoneyGold, NectarPurple, Color(0xFF31214A)))),
                contentAlignment = Alignment.Center,
            ) {
                AsyncImage(
                    model = model.imageUrl,
                    contentDescription = model.name,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = androidx.compose.ui.layout.ContentScale.Crop,
                    error = androidx.compose.ui.graphics.painter.ColorPainter(Color.Transparent)
                )
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(
                            Brush.verticalGradient(
                                listOf(Color.Transparent, Color.Black.copy(alpha = 0.4f))
                            )
                        )
                )
                Text("🐝", style = MaterialTheme.typography.titleLarge)
            }
            Spacer(Modifier.width(16.dp))
            Column(Modifier.weight(1f)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(model.name, fontWeight = FontWeight.Black, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    if (selected) {
                        Spacer(Modifier.width(8.dp))
                        Text("Selected", color = HoneyGold, style = MaterialTheme.typography.labelSmall)
                    }
                }
                Spacer(Modifier.height(6.dp))
                Text(model.description, color = Color.White.copy(alpha = 0.70f), maxLines = 3, overflow = TextOverflow.Ellipsis)
                Spacer(Modifier.height(10.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(if (model.isFree) "Free" else "${ZapCostPolicy.costFor(model.id, "free")} Zaps", color = HoneyGold, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.width(8.dp))
                    val tag = when (model.id) {
                        "anima" -> "Starter ✨"
                        "z-image-turbo-a100" -> "Fastest ⚡"
                        "wai-illustrious" -> "Trending 🔥"
                        "nova-3d-cg-xl" -> "Popular 🌟"
                        "fwaun" -> "Cozy 🌸"
                        "kiwimix" -> "Vibrant 🎨"
                        "scyrax-pastel" -> "Dreamy ☁️"
                        "veretoon-v10" -> "Comic 🎭"
                        else -> null
                    }
                    tag?.let {
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(6.dp))
                                .background(NectarPurple.copy(alpha = 0.2f))
                                .padding(horizontal = 6.dp, vertical = 2.dp)
                        ) {
                            Text(it, color = Color(0xFFC084FC), style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun RatioChip(ratio: AspectRatio, selected: Boolean, onClick: () -> Unit) {
    Column(
        modifier = Modifier
            .width(130.dp)
            .clip(RoundedCornerShape(22.dp))
            .background(if (selected) NectarPurple.copy(alpha = 0.35f) else Color.White.copy(alpha = 0.06f))
            .border(1.dp, if (selected) HoneyGold else Color.White.copy(alpha = 0.08f), RoundedCornerShape(22.dp))
            .clickable(onClick = onClick)
            .padding(14.dp),
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(64.dp),
            contentAlignment = Alignment.Center
        ) {
            val (width, height) = when (ratio) {
                AspectRatio.Square -> 48.dp to 48.dp
                AspectRatio.Portrait -> 36.dp to 48.dp
                AspectRatio.Landscape -> 48.dp to 36.dp
                AspectRatio.Wide -> 48.dp to 27.dp
            }
            Box(
                modifier = Modifier
                    .size(width = width, height = height)
                    .clip(RoundedCornerShape(8.dp))
                    .background(Brush.linearGradient(listOf(HoneyGold, NectarPurple))),
            )
        }
        Spacer(Modifier.height(10.dp))
        Text(ratio.label, fontWeight = FontWeight.Bold)
        Text(ratio.value, color = Color.White.copy(alpha = 0.62f))
    }
}

@Composable
private fun PreviewPanel(state: DreamBeesCoreState) {
    CardPanel {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(
                when {
                    state.isGenerating -> "Creating…"
                    state.history.isNotEmpty() -> "Newest"
                    else -> "Preview"
                },
                fontWeight = FontWeight.Black,
            )
            Spacer(Modifier.weight(1f))
            Text(state.aspectRatio.value, color = Color.White.copy(alpha = 0.62f))
        }
        Spacer(Modifier.height(12.dp))
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(260.dp)
                .clip(RoundedCornerShape(28.dp))
                .background(Brush.linearGradient(listOf(Color(0xFF3B1E5A), Color(0xFF111827), Color(0xFF6D3B09)))),
            contentAlignment = Alignment.Center,
        ) {
            val newestItem = state.history.firstOrNull()
            if (newestItem != null && !state.isGenerating) {
                AsyncImage(
                    model = newestItem.imageUrl,
                    contentDescription = newestItem.prompt,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = androidx.compose.ui.layout.ContentScale.Crop
                )
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(
                            Brush.verticalGradient(
                                listOf(Color.Transparent, Color.Black.copy(alpha = 0.7f))
                            )
                        )
                )
                Column(
                    modifier = Modifier
                        .align(Alignment.BottomStart)
                        .padding(16.dp)
                ) {
                    Text(
                        text = newestItem.prompt,
                        color = Color.White,
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.Bold,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = "Generated with ${newestItem.modelName}",
                        color = HoneyGold,
                        style = MaterialTheme.typography.labelSmall
                    )
                }
            } else {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text(if (state.isGenerating) "🍯" else "🐝", style = MaterialTheme.typography.displayMedium)
                    Spacer(Modifier.height(10.dp))
                    Text(
                        text = if (state.isGenerating) "Stirring the nectar..." else "Your picture shows here",
                        modifier = Modifier.padding(horizontal = 20.dp),
                        color = Color.White.copy(alpha = 0.8f),
                    )
                }
            }
        }
        AnimatedVisibility(state.isGenerating) {
            Column {
                Spacer(Modifier.height(14.dp))
                Text(state.generationStage.label, color = HoneyGold, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(8.dp))
                LinearProgressIndicator(
                    progress = { state.progress / 100f },
                    modifier = Modifier.fillMaxWidth(),
                    color = HoneyGold,
                    trackColor = Color.White.copy(alpha = 0.12f),
                )
            }
        }
    }
}

@Composable
private fun CardPanel(content: @Composable ColumnScope.() -> Unit) {
    Card(
        colors = CardDefaults.cardColors(containerColor = NightCard.copy(alpha = 0.95f)),
        shape = RoundedCornerShape(28.dp),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(Modifier.padding(18.dp), content = content)
    }
}

@Composable
private fun HistoryCard(item: GenerationHistoryItem) {
    CardPanel {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                Modifier
                    .size(58.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(Brush.linearGradient(listOf(HoneyGold, NectarPurple))),
                contentAlignment = Alignment.Center,
            ) {
                AsyncImage(
                    model = item.imageUrl,
                    contentDescription = null,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = androidx.compose.ui.layout.ContentScale.Crop
                )
            }
            Spacer(Modifier.width(14.dp))
            Column(Modifier.weight(1f)) {
                Text(item.prompt, fontWeight = FontWeight.Bold, maxLines = 2, overflow = TextOverflow.Ellipsis)
                Text("${item.modelName} · ${item.aspectRatio.value} · ${item.createdAtLabel}", color = Color.White.copy(alpha = 0.62f))
            }
        }
    }
}

@Composable
private fun EmptyHistory(onNavigate: () -> Unit) {
    CardPanel {
        Text("No pictures yet", fontWeight = FontWeight.Black)
        Spacer(Modifier.height(6.dp))
        Text("Create your first native Android DreamBees image preview from the Create tab.", color = Color.White.copy(alpha = 0.70f))
        Spacer(Modifier.height(14.dp))
        Button(
            onClick = onNavigate,
            colors = ButtonDefaults.buttonColors(containerColor = NectarPurple),
            shape = RoundedCornerShape(14.dp)
        ) {
            Text("Create Art ⚡", fontWeight = FontWeight.Bold)
        }
    }
}

@Preview(showBackground = true)
@Composable
private fun DreamBeesAndroidAppPreview() {
    DreamBeesAndroidApp()
}