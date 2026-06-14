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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.darkColorScheme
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
import com.dreambees.android.domain.services.ZapCostPolicy
import com.dreambees.android.infrastructure.MockDreamBeesRepository
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private val HoneyGold = Color(0xFFFBBF24)
private val NectarPurple = Color(0xFF8B5CF6)
private val DeepGarden = Color(0xFF120B21)
private val NightCard = Color(0xFF21162F)

enum class AppTab(val label: String, val icon: String) {
    Styles("Styles", "✦"),
    Create("Create", "⚡"),
    Profile("Profile", "☻"),
}

@Composable
fun DreamBeesAndroidApp() {
    val repository = remember { MockDreamBeesRepository() }
    val engine = remember { DreamBeesEngine() }
    val scope = rememberCoroutineScope()
    var selectedTab by remember { mutableStateOf(AppTab.Styles) }
    var state by remember { mutableStateOf(DreamBeesCoreState()) }

    LaunchedEffect(Unit) {
        state = engine.withModels(state, repository.loadModels())
    }

    DreamBeesTheme {
        Scaffold(
            containerColor = DeepGarden,
            bottomBar = {
                NavigationBar(containerColor = Color(0xF21A1028)) {
                    AppTab.entries.forEach { tab ->
                        NavigationBarItem(
                            selected = selectedTab == tab,
                            onClick = { selectedTab = tab },
                            icon = { Text(tab.icon) },
                            label = { Text(tab.label) },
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
                    AppTab.Styles -> StyleFeedScreen(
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
                        onChooseStyle = { selectedTab = AppTab.Styles },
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

                    AppTab.Profile -> ProfileScreen(state = state)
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
private fun StyleFeedScreen(state: DreamBeesCoreState, onSelect: (DreamBeeModel) -> Unit) {
    var filter by remember { mutableStateOf("All") }
    val filters = listOf("All", "Beginner", "Anime", "Premium", "Fast")
    val visibleModels = state.models.filter { model ->
        when (filter) {
            "Beginner" -> model.id == "anima" || model.id == "z-image-turbo-a100"
            "Anime" -> model.description.contains("anime", ignoreCase = true)
            "Premium" -> model.id in setOf("wai-illustrious", "nova-3d-cg-xl")
            "Fast" -> model.id == "z-image-turbo-a100"
            else -> true
        }
    }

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
                onClick = { onSelect(model) },
            )
        }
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
                Text("What do you want?", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    value = state.prompt,
                    onValueChange = onPromptChange,
                    modifier = Modifier.fillMaxWidth(),
                    minLines = 4,
                    maxLines = 6,
                    placeholder = { Text("A friendly bee painting a rainbow…") },
                )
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
            }
        }
        item {
            CardPanel {
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                    Column(Modifier.weight(1f)) {
                        Text("Style", color = Color.White.copy(alpha = 0.68f))
                        Text(state.selectedModel?.name ?: "Choose one", fontWeight = FontWeight.Bold)
                    }
                    Button(onClick = onChooseStyle, colors = ButtonDefaults.buttonColors(containerColor = NectarPurple)) {
                        Text("Change")
                    }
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
private fun ProfileScreen(state: DreamBeesCoreState) {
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
                EmptyHistory()
            }
        } else {
            items(state.history) { item -> HistoryCard(item) }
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
                Text("🐝", style = MaterialTheme.typography.headlineLarge)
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
                Text(if (model.isFree) "Free" else "${ZapCostPolicy.costFor(model.id, "free")} Zap", color = HoneyGold, fontWeight = FontWeight.Bold)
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
                .size(width = 48.dp, height = if (ratio == AspectRatio.Portrait) 64.dp else 38.dp)
                .clip(RoundedCornerShape(10.dp))
                .background(Brush.linearGradient(listOf(HoneyGold, NectarPurple))),
        )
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
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(if (state.isGenerating) "🍯" else "🐝", style = MaterialTheme.typography.displayMedium)
                Spacer(Modifier.height(10.dp))
                Text(
                    state.history.firstOrNull()?.prompt ?: "Your picture shows here",
                    modifier = Modifier.padding(horizontal = 20.dp),
                    color = Color.White.copy(alpha = 0.8f),
                )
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
                    .clip(CircleShape)
                    .background(Brush.linearGradient(listOf(HoneyGold, NectarPurple))),
                contentAlignment = Alignment.Center,
            ) { Text("✦") }
            Spacer(Modifier.width(14.dp))
            Column(Modifier.weight(1f)) {
                Text(item.prompt, fontWeight = FontWeight.Bold, maxLines = 2, overflow = TextOverflow.Ellipsis)
                Text("${item.modelName} · ${item.aspectRatio.value} · ${item.createdAtLabel}", color = Color.White.copy(alpha = 0.62f))
            }
        }
    }
}

@Composable
private fun EmptyHistory() {
    CardPanel {
        Text("No pictures yet", fontWeight = FontWeight.Black)
        Spacer(Modifier.height(6.dp))
        Text("Create your first native Android DreamBees image preview from the Create tab.", color = Color.White.copy(alpha = 0.70f))
    }
}

@Preview(showBackground = true)
@Composable
private fun DreamBeesAndroidAppPreview() {
    DreamBeesAndroidApp()
}