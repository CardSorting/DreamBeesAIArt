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
import androidx.compose.material3.AlertDialog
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
import androidx.compose.ui.draw.scale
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
import com.dreambees.android.infrastructure.FirebaseDreamBeesRepository
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.ListenerRegistration
import androidx.compose.runtime.DisposableEffect
import coil.compose.AsyncImage
import androidx.compose.animation.core.*
import androidx.compose.ui.geometry.Offset
import androidx.activity.compose.BackHandler
import androidx.compose.animation.Crossfade
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.offset

import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private data class PendingRemix(
    val prompt: String,
    val modelId: String,
    val ratio: AspectRatio,
    val mode: DreamTrailMode
)

private val HoneyGold = Color(0xFFFBBF24)
private val NectarPurple = Color(0xFF8B5CF6)
private val DeepGarden = Color(0xFF120B21)
private val NightCard = Color(0xFF21162F)

private data class PrivateTemplateItem(
    val id: String,
    val title: String,
    val prompt: String,
    val modelId: String,
    val modelName: String,
    val aspectRatio: AspectRatio,
    val mode: DreamTrailMode,
    val category: String
)

private val PrivatePromptTemplates = listOf(
    PrivateTemplateItem(
        id = "cyber_bee_template",
        title = "Futuristic Cyber Bee",
        prompt = "A cybernetic honeybee with glowing neon wings in a futuristic hive, cinematic lighting",
        modelId = "anima",
        modelName = "Anima",
        aspectRatio = AspectRatio.Square,
        mode = DreamTrailMode.Balanced,
        category = "Sci-Fi"
    ),
    PrivateTemplateItem(
        id = "retro_robot_template",
        title = "Chibi Pixel Robot",
        prompt = "Cute little robot tasting a honey drop, retro pixel art style, high detail",
        modelId = "z-image-turbo-a100",
        modelName = "Z-Image Turbo",
        aspectRatio = AspectRatio.Square,
        mode = DreamTrailMode.Assisted,
        category = "Cute"
    ),
    PrivateTemplateItem(
        id = "panda_cloud_template",
        title = "Floating Panda",
        prompt = "Glossy 3D baby panda floating on a cotton candy cloud, volumetric lighting",
        modelId = "nova-3d-cg-xl",
        modelName = "Nova 3D CG XL",
        aspectRatio = AspectRatio.Portrait,
        mode = DreamTrailMode.Balanced,
        category = "Cute"
    ),
    PrivateTemplateItem(
        id = "glowing_forest_template",
        title = "Magical Mushroom Forest",
        prompt = "A magical glowing forest of giant mushrooms and tiny blue fireflies, fantasy painting",
        modelId = "scyrax-pastel",
        modelName = "Scyrax Pastel",
        aspectRatio = AspectRatio.Landscape,
        mode = DreamTrailMode.Creative,
        category = "Scenic"
    ),
    PrivateTemplateItem(
        id = "castle_waterfall_template",
        title = "Watercolor Castle",
        prompt = "Watercolor painting of a secret fantasy castle hidden behind a majestic waterfall, morning mist",
        modelId = "veretoon-v10",
        modelName = "Veretoon V1.0",
        aspectRatio = AspectRatio.Wide,
        mode = DreamTrailMode.Balanced,
        category = "Scenic"
    )
)

enum class AppTab(
    val label: String,
    val activeIcon: ImageVector,
    val inactiveIcon: ImageVector
) {
    Explore("Sketchbook", Icons.Rounded.Explore, Icons.Outlined.Explore),
    Create("Create", Icons.Rounded.AutoAwesome, Icons.Outlined.AutoAwesome),
    MyArt("My Art", Icons.Rounded.PhotoLibrary, Icons.Outlined.PhotoLibrary),
}

@Composable
fun DreamBeesAndroidApp() {
    val repository = remember { FirebaseDreamBeesRepository() }
    val engine = remember { DreamBeesEngine() }
    val scope = rememberCoroutineScope()
    var selectedTab by remember { mutableStateOf(AppTab.Explore) }
    var state by remember { mutableStateOf(DreamBeesCoreState()) }
    var generationJob by remember { mutableStateOf<Job?>(null) }
    var showAuthSheet by remember { mutableStateOf(false) }
    var pendingRemix by remember { mutableStateOf<PendingRemix?>(null) }
    BackHandler(enabled = selectedTab != AppTab.Explore && !showAuthSheet && pendingRemix == null) {
        selectedTab = AppTab.Explore
    }

    val context = androidx.compose.ui.platform.LocalContext.current

    // Listen for Auth changes and subscribe to user wallet + history
    var walletListener by remember { mutableStateOf<ListenerRegistration?>(null) }
    var historyListener by remember { mutableStateOf<ListenerRegistration?>(null) }

    DisposableEffect(Unit) {
        val authListener = FirebaseAuth.AuthStateListener { firebaseAuth ->
            val currentUser = firebaseAuth.currentUser
            state = state.copy(
                isSignedIn = currentUser != null
            )
            if (currentUser != null) {
                val uid = currentUser.uid
                walletListener?.remove()
                walletListener = repository.observeWallet(uid) { updatedWallet ->
                    state = state.copy(wallet = updatedWallet)
                }
                historyListener?.remove()
                historyListener = repository.observeHistory(uid) { updatedHistory ->
                    state = state.copy(history = updatedHistory)
                }
            } else {
                walletListener?.remove()
                walletListener = null
                historyListener?.remove()
                historyListener = null
                scope.launch {
                    try {
                        repository.signInAnonymously()
                    } catch (e: Exception) {
                        e.printStackTrace()
                        state = state.copy(isOffline = true)
                    }
                }
            }
        }

        // Load models on startup
        scope.launch {
            try {
                val models = repository.loadModels()
                state = engine.withModels(state, models)
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }

        FirebaseAuth.getInstance().addAuthStateListener(authListener)
        onDispose {
            FirebaseAuth.getInstance().removeAuthStateListener(authListener)
            walletListener?.remove()
            historyListener?.remove()
        }
    }

    LaunchedEffect(state.generationStage) {
        if (state.generationStage == GenerationStage.Complete) {
            android.widget.Toast.makeText(
                context,
                "Masterpiece ready! ⚡ Check it in My Art.",
                android.widget.Toast.LENGTH_LONG
            ).show()
        }
    }

    val infiniteTransition = rememberInfiniteTransition(label = "pulse")
    val createPulseScale by if (state.isGenerating) {
        infiniteTransition.animateFloat(
            initialValue = 1.0f,
            targetValue = 1.12f,
            animationSpec = infiniteRepeatable(
                animation = tween(1000, easing = FastOutSlowInEasing),
                repeatMode = RepeatMode.Reverse
            ),
            label = "createPulseScale"
        )
    } else {
        animateFloatAsState(targetValue = if (selectedTab == AppTab.Create) 1.15f else 1.0f, label = "createScale")
    }

    val sketchbookScale by animateFloatAsState(targetValue = if (selectedTab == AppTab.Explore) 1.15f else 1.0f, label = "sketchbookScale")
    val myArtScale by animateFloatAsState(targetValue = if (selectedTab == AppTab.MyArt) 1.15f else 1.0f, label = "myArtScale")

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
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(84.dp)
                        .background(Color(0xF21A1028))
                        .navigationBarsPadding(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceEvenly
                ) {
                    // Left Tab: Sketchbook (AppTab.Explore)
                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                onClick = { selectedTab = AppTab.Explore }
                            )
                            .scale(sketchbookScale),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Icon(
                            imageVector = if (selectedTab == AppTab.Explore) Icons.Rounded.Explore else Icons.Outlined.Explore,
                            contentDescription = "Sketchbook",
                            tint = if (selectedTab == AppTab.Explore) HoneyGold else Color.White.copy(alpha = 0.5f),
                            modifier = Modifier.size(24.dp)
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "Sketchbook",
                            color = if (selectedTab == AppTab.Explore) HoneyGold else Color.White.copy(alpha = 0.5f),
                            style = MaterialTheme.typography.labelSmall,
                            fontWeight = if (selectedTab == AppTab.Explore) FontWeight.Bold else FontWeight.Normal
                        )
                    }

                    // Center Tab: Create (Floating Action Button style)
                    Box(
                        contentAlignment = Alignment.Center,
                        modifier = Modifier
                            .weight(1f)
                    ) {
                        Box(
                            modifier = Modifier
                                .offset(y = (-10).dp)
                                .size(56.dp)
                                .scale(createPulseScale)
                                .clip(CircleShape)
                                .background(
                                    Brush.horizontalGradient(
                                        if (selectedTab == AppTab.Create)
                                            listOf(NectarPurple, HoneyGold)
                                        else
                                            listOf(NectarPurple.copy(alpha = 0.6f), HoneyGold.copy(alpha = 0.4f))
                                    )
                                )
                                .clickable(
                                    interactionSource = remember { MutableInteractionSource() },
                                    indication = null,
                                    onClick = { selectedTab = AppTab.Create }
                                )
                                .border(
                                    width = 2.dp,
                                    color = if (selectedTab == AppTab.Create) Color.White else Color.White.copy(alpha = 0.15f),
                                    shape = CircleShape
                                ),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.AutoAwesome,
                                contentDescription = "Create",
                                tint = if (selectedTab == AppTab.Create) Color(0xFF120B21) else Color.White,
                                modifier = Modifier.size(28.dp)
                            )
                        }
                    }

                    // Right Tab: My Art (AppTab.MyArt)
                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                onClick = { selectedTab = AppTab.MyArt }
                            )
                            .scale(myArtScale),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Icon(
                            imageVector = if (selectedTab == AppTab.MyArt) Icons.Rounded.PhotoLibrary else Icons.Outlined.PhotoLibrary,
                            contentDescription = "My Art",
                            tint = if (selectedTab == AppTab.MyArt) HoneyGold else Color.White.copy(alpha = 0.5f),
                            modifier = Modifier.size(24.dp)
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "My Art",
                            color = if (selectedTab == AppTab.MyArt) HoneyGold else Color.White.copy(alpha = 0.5f),
                            style = MaterialTheme.typography.labelSmall,
                            fontWeight = if (selectedTab == AppTab.MyArt) FontWeight.Bold else FontWeight.Normal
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
                Crossfade(targetState = selectedTab, label = "tabTransition") { tab ->
                    when (tab) {
                        AppTab.Explore -> ExploreScreen(
                            state = state,
                            onRemixInspiration = { prompt, modelId, ratio, mode ->
                                if (state.prompt.isNotBlank() && state.prompt != prompt) {
                                    pendingRemix = PendingRemix(prompt, modelId, ratio, mode)
                                } else {
                                    val model = state.models.find { it.id == modelId } ?: state.selectedModel
                                    state = state.copy(
                                        prompt = prompt,
                                        selectedModel = model,
                                        aspectRatio = ratio,
                                        mode = mode
                                    )
                                    selectedTab = AppTab.Create
                                    android.widget.Toast.makeText(
                                        context,
                                        "Blueprint loaded! ⚡",
                                        android.widget.Toast.LENGTH_SHORT
                                    ).show()
                                }
                            }
                        )

                        AppTab.Create -> GeneratorScreen(
                            state = state,
                            blockReason = engine.blockReason(state),
                            onPromptChange = { state = engine.updatePrompt(state, it) },
                            onModeChange = { state = engine.updateMode(state, it) },
                            onAspectChange = { state = engine.updateAspectRatio(state, it) },
                            onSelectStyle = { state = engine.selectModel(state, it) },
                            onCreate = {
                                val model = state.selectedModel ?: return@GeneratorScreen
                                if (!engine.canCreate(state)) return@GeneratorScreen
                                val request = GenerationRequest(state.prompt, model, state.aspectRatio, state.mode)
                                generationJob = scope.launch {
                                    try {
                                        state = state.copy(isGenerating = true, generationStage = GenerationStage.Submitting, progress = 10)
                                        val item = repository.createGenerationWithProgress(request) { stage, progress, _ ->
                                            state = engine.generationProgress(state, stage, progress)
                                        }
                                        state = engine.completeGeneration(state, item)
                                    } catch (e: CancellationException) {
                                        state = state.copy(
                                            isGenerating = false,
                                            generationStage = GenerationStage.Idle,
                                            progress = 0
                                        )
                                    } catch (e: Exception) {
                                        e.printStackTrace()
                                        state = state.copy(
                                            isGenerating = false,
                                            generationStage = GenerationStage.Idle,
                                            progress = 0
                                        )
                                        android.widget.Toast.makeText(
                                            context,
                                            "Error: ${e.localizedMessage ?: "Generation failed"}",
                                            android.widget.Toast.LENGTH_LONG
                                        ).show()
                                    } finally {
                                        generationJob = null
                                    }
                                }
                            },
                            onCancel = {
                                generationJob?.cancel()
                            }
                        )

                        AppTab.MyArt -> ProfileScreen(
                            state = state,
                            repository = repository,
                            onNavigateToCreate = { selectedTab = AppTab.Create },
                            onRemix = { prompt, modelName, ratio, mode ->
                                if (state.prompt.isNotBlank() && state.prompt != prompt) {
                                    pendingRemix = PendingRemix(prompt, modelName, ratio, mode)
                                } else {
                                    val model = state.models.find { it.name == modelName } ?: state.selectedModel
                                    state = state.copy(
                                        prompt = prompt,
                                        selectedModel = model,
                                        aspectRatio = ratio,
                                        mode = mode
                                    )
                                    selectedTab = AppTab.Create
                                    android.widget.Toast.makeText(
                                        context,
                                        "Remix blueprint loaded! ⚡",
                                        android.widget.Toast.LENGTH_SHORT
                                    ).show()
                                }
                            },
                            onTriggerAuth = { showAuthSheet = true }
                        )
                    }
                }
            }
        }

        if (showAuthSheet) {
            AuthBottomSheet(
                repository = repository,
                onDismiss = { showAuthSheet = false },
                onAuthSuccess = {
                    android.widget.Toast.makeText(context, "Welcome to DreamBees!", android.widget.Toast.LENGTH_SHORT).show()
                }
            )
        }

        pendingRemix?.let { remix ->
            AlertDialog(
                onDismissRequest = { pendingRemix = null },
                title = {
                    Text(
                        text = "Discard current draft?",
                        style = MaterialTheme.typography.titleLarge,
                        color = Color.White,
                        fontWeight = FontWeight.Bold
                    )
                },
                text = {
                    Text(
                        text = "You are currently editing a prompt in the Studio. Remixing this item will overwrite your current draft.",
                        color = Color.White.copy(alpha = 0.8f),
                        style = MaterialTheme.typography.bodyMedium
                    )
                },
                confirmButton = {
                    Button(
                        onClick = {
                            val model = state.models.find { it.id == remix.modelId || it.name == remix.modelId } ?: state.selectedModel
                            state = state.copy(
                                prompt = remix.prompt,
                                selectedModel = model,
                                aspectRatio = remix.ratio,
                                mode = remix.mode
                            )
                            selectedTab = AppTab.Create
                            pendingRemix = null
                            android.widget.Toast.makeText(
                                context,
                                "Blueprint loaded! ⚡",
                                android.widget.Toast.LENGTH_SHORT
                            ).show()
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = HoneyGold, contentColor = Color(0xFF2D1B00)),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Text("Overwrite ⚡", fontWeight = FontWeight.Bold)
                    }
                },
                dismissButton = {
                    Button(
                        onClick = { pendingRemix = null },
                        colors = ButtonDefaults.buttonColors(containerColor = Color.White.copy(alpha = 0.08f), contentColor = Color.White),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Text("Keep Draft")
                    }
                },
                containerColor = NightCard,
                textContentColor = Color.White,
                titleContentColor = Color.White,
                shape = RoundedCornerShape(24.dp)
            )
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
private fun ExploreScreen(
    state: DreamBeesCoreState,
    onRemixInspiration: (prompt: String, modelId: String, ratio: AspectRatio, mode: DreamTrailMode) -> Unit
) {
    var searchQuery by remember { mutableStateOf("") }
    var filter by remember { mutableStateOf("All") }
    val filters = listOf("All", "Sci-Fi", "Cute", "Scenic")

    val visibleTemplates = PrivatePromptTemplates.filter { item ->
        val matchesSearch = item.title.contains(searchQuery, ignoreCase = true) ||
                item.prompt.contains(searchQuery, ignoreCase = true) ||
                item.modelName.contains(searchQuery, ignoreCase = true)
        val matchesFilter = if (filter == "All") true else item.category.equals(filter, ignoreCase = true)
        matchesSearch && matchesFilter
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item {
            HeroHeader(
                eyebrow = "Private Sketchbook",
                title = "Idea Starters",
                body = "Select a preset blueprint to remix and generate your own private art.",
            )
        }

        item {
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("Search templates...") },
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

        if (visibleTemplates.isEmpty()) {
            item {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 48.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Text(
                        text = "🔎",
                        style = MaterialTheme.typography.displayMedium,
                        modifier = Modifier.padding(bottom = 12.dp)
                    )
                    Text(
                        text = "No blueprints match your search",
                        color = Color.White,
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = "Try searching for a different keyword or resetting your filter category.",
                        color = Color.White.copy(alpha = 0.6f),
                        style = MaterialTheme.typography.bodyMedium,
                        textAlign = androidx.compose.ui.text.style.TextAlign.Center,
                        modifier = Modifier.padding(horizontal = 24.dp)
                    )
                    Spacer(modifier = Modifier.height(18.dp))
                    Button(
                        onClick = {
                            searchQuery = ""
                            filter = "All"
                        },
                        colors = ButtonDefaults.buttonColors(
                            containerColor = NectarPurple,
                            contentColor = Color.White
                        ),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Text("Reset Search & Filter", fontWeight = FontWeight.Bold)
                    }
                }
            }
        } else {
            val chunks = visibleTemplates.chunked(2)
            chunks.forEach { rowItems ->
                item {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        rowItems.forEach { item ->
                            Box(modifier = Modifier.weight(1f)) {
                                PrivateTemplateCard(
                                    template = item,
                                    onUse = {
                                        onRemixInspiration(item.prompt, item.modelId, item.aspectRatio, item.mode)
                                    }
                                )
                            }
                        }
                        if (rowItems.size < 2) {
                            Spacer(modifier = Modifier.weight(1f))
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun PrivateTemplateCard(
    template: PrivateTemplateItem,
    onUse: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onUse)
            .border(
                width = 1.dp,
                color = Color.White.copy(alpha = 0.10f),
                shape = RoundedCornerShape(24.dp)
            ),
        colors = CardDefaults.cardColors(containerColor = NightCard.copy(alpha = 0.94f)),
        shape = RoundedCornerShape(24.dp),
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            Column {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = template.title,
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = HoneyGold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f)
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(8.dp))
                            .background(NectarPurple.copy(alpha = 0.2f))
                            .padding(horizontal = 8.dp, vertical = 4.dp)
                    ) {
                        Text(
                            text = template.category,
                            style = MaterialTheme.typography.labelSmall,
                            color = Color(0xFFC084FC),
                            fontWeight = FontWeight.Bold
                        )
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                Text(
                    text = template.prompt,
                    style = MaterialTheme.typography.bodyMedium,
                    color = Color.White.copy(alpha = 0.8f),
                    maxLines = 4,
                    overflow = TextOverflow.Ellipsis
                )
            }

            Spacer(modifier = Modifier.height(16.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    // Aspect ratio badge
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(6.dp))
                            .background(Color.White.copy(alpha = 0.05f))
                            .border(1.dp, Color.White.copy(alpha = 0.1f), RoundedCornerShape(6.dp))
                            .padding(horizontal = 6.dp, vertical = 2.dp)
                    ) {
                        Text(
                            text = template.aspectRatio.label,
                            style = MaterialTheme.typography.labelSmall,
                            color = Color.White.copy(alpha = 0.7f),
                            fontWeight = FontWeight.Bold
                        )
                    }
                    // Model style badge
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(6.dp))
                            .background(Color.White.copy(alpha = 0.05f))
                            .border(1.dp, Color.White.copy(alpha = 0.1f), RoundedCornerShape(6.dp))
                            .padding(horizontal = 6.dp, vertical = 2.dp)
                    ) {
                        Text(
                            text = template.modelName,
                            style = MaterialTheme.typography.labelSmall,
                            color = Color.White.copy(alpha = 0.7f),
                            fontWeight = FontWeight.Bold
                        )
                    }
                }

                Button(
                    onClick = onUse,
                    modifier = Modifier.height(34.dp),
                    contentPadding = PaddingValues(horizontal = 14.dp, vertical = 0.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = HoneyGold,
                        contentColor = Color(0xFF2D1B00)
                    ),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Text(
                        text = "Use ⚡",
                        style = MaterialTheme.typography.labelMedium,
                        fontWeight = FontWeight.Black
                    )
                }
            }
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
    onSelectStyle: (DreamBeeModel) -> Unit,
    onCreate: () -> Unit,
    onCancel: () -> Unit,
) {
    var showStylePickerSheet by remember { mutableStateOf(false) }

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
                    trailingIcon = {
                        if (state.prompt.isNotEmpty()) {
                            Icon(
                                imageVector = Icons.Rounded.Close,
                                contentDescription = "Clear Prompt",
                                tint = Color.White.copy(alpha = 0.5f),
                                modifier = Modifier.clickable { onPromptChange("") }
                            )
                        }
                    }
                )
                Spacer(Modifier.height(4.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.End
                ) {
                    Text(
                        text = "${state.prompt.length} / 1000",
                        style = MaterialTheme.typography.labelSmall,
                        color = Color.White.copy(alpha = 0.4f)
                    )
                }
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
                Spacer(Modifier.height(10.dp))
                Text(
                    text = state.mode.helperText,
                    color = Color.White.copy(alpha = 0.62f),
                    style = MaterialTheme.typography.bodySmall
                )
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

        // Quick Styles Carousel
        item {
            Column {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Visual Style", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    Text(
                        text = "See All Styles ➔",
                        color = HoneyGold,
                        fontWeight = FontWeight.Bold,
                        style = MaterialTheme.typography.labelLarge,
                        modifier = Modifier.clickable { showStylePickerSheet = true }
                    )
                }
                Spacer(Modifier.height(8.dp))
                LazyRow(
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    items(state.models.take(4)) { model ->
                        val isSelected = state.selectedModel?.id == model.id
                        Column(
                            modifier = Modifier
                                .width(90.dp)
                                .clip(RoundedCornerShape(16.dp))
                                .background(if (isSelected) NectarPurple.copy(alpha = 0.35f) else Color.White.copy(alpha = 0.05f))
                                .border(
                                    width = if (isSelected) 2.dp else 1.dp,
                                    color = if (isSelected) HoneyGold else Color.White.copy(alpha = 0.08f),
                                    shape = RoundedCornerShape(16.dp)
                                )
                                .clickable { onSelectStyle(model) }
                                .padding(8.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(60.dp)
                                    .clip(RoundedCornerShape(10.dp))
                                    .background(Color.White.copy(alpha = 0.05f))
                            ) {
                                AsyncImage(
                                    model = model.imageUrl,
                                    contentDescription = model.name,
                                    modifier = Modifier.fillMaxSize(),
                                    contentScale = androidx.compose.ui.layout.ContentScale.Crop,
                                    error = androidx.compose.ui.graphics.painter.ColorPainter(Color.Transparent)
                                )
                                if (isSelected) {
                                    Box(
                                        modifier = Modifier
                                            .fillMaxSize()
                                            .background(Color.Black.copy(alpha = 0.4f)),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Text("🐝", style = MaterialTheme.typography.bodyMedium)
                                    }
                                }
                            }
                            Spacer(Modifier.height(6.dp))
                            Text(
                                text = model.name,
                                style = MaterialTheme.typography.labelMedium,
                                fontWeight = FontWeight.Bold,
                                color = if (isSelected) HoneyGold else Color.White,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                    item {
                        Column(
                            modifier = Modifier
                                .width(90.dp)
                                .height(106.dp)
                                .clip(RoundedCornerShape(16.dp))
                                .background(Color.White.copy(alpha = 0.05f))
                                .border(1.5.dp, Color.White.copy(alpha = 0.1f), RoundedCornerShape(16.dp))
                                .clickable { showStylePickerSheet = true }
                                .padding(8.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.Center
                        ) {
                            Text("✨", style = MaterialTheme.typography.headlineSmall)
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = "More",
                                style = MaterialTheme.typography.labelMedium,
                                fontWeight = FontWeight.Bold,
                                color = HoneyGold
                            )
                        }
                    }
                }
            }
        }

        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = NightCard.copy(alpha = 0.95f)),
                shape = RoundedCornerShape(28.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(onClick = { showStylePickerSheet = true })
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
                                contentScale = androidx.compose.ui.layout.ContentScale.Crop,
                                error = androidx.compose.ui.graphics.painter.ColorPainter(Color.Transparent)
                            )
                        } ?: Text("🐝")
                    }
                    Spacer(Modifier.width(14.dp))
                    Column(Modifier.weight(1f)) {
                        Text("Active Style", color = Color.White.copy(alpha = 0.68f), style = MaterialTheme.typography.labelMedium)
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
            blockReason?.let { reason ->
                Spacer(Modifier.height(10.dp))
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(16.dp))
                        .background(Color(0x1FFF5959))
                        .border(1.dp, Color(0xFFFF5959).copy(alpha = 0.4f), RoundedCornerShape(16.dp))
                        .padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("⚠️", style = MaterialTheme.typography.titleMedium)
                    Spacer(Modifier.width(10.dp))
                    Text(
                        text = reason,
                        color = Color(0xFFFF8585),
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.Medium
                    )
                }
            }
        }
        item {
            PreviewPanel(state, onCancel = onCancel)
        }
    }

    if (showStylePickerSheet) {
        StylePickerBottomSheet(
            models = state.models,
            selectedModel = state.selectedModel,
            onDismiss = { showStylePickerSheet = false },
            onSelect = onSelectStyle
        )
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun StylePickerBottomSheet(
    models: List<DreamBeeModel>,
    selectedModel: DreamBeeModel?,
    onDismiss: () -> Unit,
    onSelect: (DreamBeeModel) -> Unit
) {
    var searchQuery by remember { mutableStateOf("") }
    var category by remember { mutableStateOf("All") }
    val categories = listOf("All", "Anime", "Realistic", "3D", "Fast")

    val filteredModels = models.filter { model ->
        val matchesSearch = model.name.contains(searchQuery, ignoreCase = true) ||
                model.description.contains(searchQuery, ignoreCase = true)
        val matchesCategory = when (category) {
            "Anime" -> model.description.contains("anime", ignoreCase = true) || model.id in setOf("anima", "fwaun", "kiwimix")
            "Realistic" -> model.description.contains("photo", ignoreCase = true) || model.id in setOf("wai-illustrious")
            "3D" -> model.description.contains("3d", ignoreCase = true) || model.id in setOf("nova-3d-cg-xl")
            "Fast" -> model.id == "z-image-turbo-a100"
            else -> true
        }
        matchesSearch && matchesCategory
    }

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
                .padding(horizontal = 20.dp, vertical = 10.dp)
        ) {
            Text(
                text = "Choose a Visual Style",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Black,
                modifier = Modifier.padding(bottom = 16.dp)
            )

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

            Spacer(modifier = Modifier.height(12.dp))

            LazyRow(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                items(categories) { cat ->
                    FilterChip(
                        selected = category == cat,
                        onClick = { category = cat },
                        label = { Text(cat) }
                    )
                }
            }

            Spacer(modifier = Modifier.height(14.dp))

            LazyColumn(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(350.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                if (filteredModels.isEmpty()) {
                    item {
                        Box(modifier = Modifier.fillMaxWidth().padding(32.dp), contentAlignment = Alignment.Center) {
                            Text("No styles found", color = Color.White.copy(alpha = 0.6f))
                        }
                    }
                } else {
                    items(filteredModels) { model ->
                        StyleCard(
                            model = model,
                            selected = selectedModel?.id == model.id,
                            onClick = {
                                onSelect(model)
                                onDismiss()
                            }
                        )
                    }
                }
            }
            Spacer(modifier = Modifier.height(16.dp))
        }
    }
}

@Composable
private fun ProfileScreen(
    state: DreamBeesCoreState,
    repository: FirebaseDreamBeesRepository,
    onNavigateToCreate: () -> Unit,
    onRemix: (prompt: String, modelName: String, ratio: AspectRatio, mode: DreamTrailMode) -> Unit,
    onTriggerAuth: () -> Unit
) {
    var selectedItemForDetails by remember { mutableStateOf<GenerationHistoryItem?>(null) }
    val scope = rememberCoroutineScope()

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item {
            HeroHeader(
                eyebrow = "DreamBees Lite for Android",
                title = "Your Garden",
                body = "Native profile and history inspired by the Electron desktop app.",
            )
        }
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(24.dp))
                    .background(Brush.linearGradient(listOf(NightCard, Color(0xFF1D1030))))
                    .border(1.dp, HoneyGold.copy(alpha = 0.2f), RoundedCornerShape(24.dp))
                    .padding(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(
                    modifier = Modifier
                        .size(54.dp)
                        .clip(CircleShape)
                        .background(Brush.linearGradient(listOf(HoneyGold, NectarPurple))),
                    contentAlignment = Alignment.Center
                ) {
                    Text("🐝", style = MaterialTheme.typography.titleLarge)
                }
                Spacer(Modifier.width(16.dp))
                Column(modifier = Modifier.weight(1f)) {
                    val user = FirebaseAuth.getInstance().currentUser
                    val emailOrName = if (user?.isAnonymous == true) "Guest Creator" else (user?.email ?: "Registered User")
                    Text(emailOrName, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Black)
                    Spacer(Modifier.height(4.dp))
                    val loginType = if (user?.isAnonymous == true) "Temporary Session" else "Sync Active"
                    Text(loginType, color = Color.White.copy(alpha = 0.6f), style = MaterialTheme.typography.bodySmall)
                }

                if (repository.isGuestAccount()) {
                    Button(
                        onClick = onTriggerAuth,
                        colors = ButtonDefaults.buttonColors(containerColor = NectarPurple),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Text("Sign In", fontWeight = FontWeight.Bold)
                    }
                } else {
                    Button(
                        onClick = {
                            scope.launch {
                                repository.logout()
                            }
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = Color.Red.copy(alpha = 0.2f), contentColor = Color.Red),
                        modifier = Modifier.border(1.dp, Color.Red.copy(alpha = 0.5f), RoundedCornerShape(12.dp)),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Text("Sign Out", fontWeight = FontWeight.Bold)
                    }
                }
            }
        }

        if (repository.isGuestAccount()) {
            item {
                Card(
                    colors = CardDefaults.cardColors(containerColor = HoneyGold.copy(alpha = 0.12f)),
                    shape = RoundedCornerShape(20.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .border(1.dp, HoneyGold.copy(alpha = 0.5f), RoundedCornerShape(20.dp))
                        .clickable { onTriggerAuth() }
                ) {
                    Row(
                        modifier = Modifier.padding(16.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("⚠️", style = MaterialTheme.typography.titleLarge)
                        Spacer(Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                "Using Guest Account",
                                fontWeight = FontWeight.Bold,
                                color = HoneyGold,
                                style = MaterialTheme.typography.bodyMedium
                            )
                            Spacer(Modifier.height(2.dp))
                            Text(
                                "Secure your gallery and sync your designs across devices by signing up now.",
                                color = Color.White.copy(alpha = 0.8f),
                                style = MaterialTheme.typography.bodySmall
                            )
                        }
                        Spacer(Modifier.width(8.dp))
                        Button(
                            onClick = onTriggerAuth,
                            colors = ButtonDefaults.buttonColors(
                                containerColor = HoneyGold,
                                contentColor = Color(0xFF2D1B00)
                            ),
                            shape = RoundedCornerShape(12.dp),
                            contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
                        ) {
                            Text("Upgrade", fontWeight = FontWeight.Bold, style = MaterialTheme.typography.labelMedium)
                        }
                    }
                }
            }
        }

        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                val zapsDisplay = if (state.wallet.hasUnlimitedCredits) "∞" else "${state.wallet.zaps?.toInt() ?: 0}"
                val tierDisplay = state.wallet.tier.replaceFirstChar { it.uppercase() }
                listOf(
                    "Credits" to "$zapsDisplay ⚡",
                    "Gallery" to "${state.history.size} items 🖼️",
                    "Status" to tierDisplay
                ).forEach { (title, value) ->
                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .clip(RoundedCornerShape(16.dp))
                            .background(NightCard)
                            .border(1.dp, Color.White.copy(alpha = 0.06f), RoundedCornerShape(16.dp))
                            .padding(12.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Text(title, color = Color.White.copy(alpha = 0.5f), style = MaterialTheme.typography.labelMedium)
                        Spacer(Modifier.height(4.dp))
                        Text(value, fontWeight = FontWeight.Bold, color = Color.White, style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }
        }

        item {
            Text("Recent Creations", style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Black)
        }

        if (state.history.isEmpty()) {
            item {
                EmptyHistory(onNavigateToCreate)
            }
        } else {
            // Render 2-column personal gallery grid using chunks of 2
            val historyChunks = state.history.chunked(2)
            historyChunks.forEach { rowItems ->
                item {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        rowItems.forEach { item ->
                            Box(modifier = Modifier.weight(1f)) {
                                GalleryGridCard(item, onClick = { selectedItemForDetails = item })
                            }
                        }
                        if (rowItems.size < 2) {
                            Spacer(modifier = Modifier.weight(1f))
                        }
                    }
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

@Composable
private fun GalleryGridCard(item: GenerationHistoryItem, onClick: () -> Unit) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .border(1.dp, Color.White.copy(alpha = 0.08f), RoundedCornerShape(20.dp)),
        colors = CardDefaults.cardColors(containerColor = NightCard.copy(alpha = 0.9f)),
        shape = RoundedCornerShape(20.dp),
    ) {
        Column {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(150.dp)
                    .background(Color.White.copy(alpha = 0.05f))
            ) {
                AsyncImage(
                    model = item.imageUrl,
                    contentDescription = item.prompt,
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
                    text = item.modelName,
                    style = MaterialTheme.typography.labelSmall,
                    color = HoneyGold,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier
                        .align(Alignment.BottomStart)
                        .padding(8.dp)
                )
                // Aspect Ratio overlay tag
                Box(
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .padding(8.dp)
                        .clip(RoundedCornerShape(8.dp))
                        .background(Color.Black.copy(alpha = 0.65f))
                        .padding(horizontal = 6.dp, vertical = 2.dp)
                ) {
                    Text(
                        text = item.aspectRatio.value,
                        style = MaterialTheme.typography.labelSmall,
                        color = Color.White.copy(alpha = 0.8f),
                        fontWeight = FontWeight.Bold
                    )
                }
            }
            Text(
                text = item.prompt,
                style = MaterialTheme.typography.bodySmall,
                color = Color.White,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                modifier = Modifier.padding(10.dp)
            )
        }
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
                        val shareIntent = android.content.Intent().apply {
                            action = android.content.Intent.ACTION_SEND
                            putExtra(android.content.Intent.EXTRA_TEXT, "Check out my DreamBees artwork!\nPrompt: ${item.prompt}")
                            type = "text/plain"
                        }
                        context.startActivity(android.content.Intent.createChooser(shareIntent, "Share artwork prompt"))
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
                    Text("Share 📤", fontWeight = FontWeight.Bold)
                }
            }

            Spacer(Modifier.height(12.dp))

            Button(
                onClick = {
                    onRemix()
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
                Text("Remix & Create ⚡", fontWeight = FontWeight.Black)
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
                AspectRatio.Square -> 46.dp to 46.dp
                AspectRatio.Portrait -> 34.dp to 48.dp
                AspectRatio.Landscape -> 48.dp to 36.dp
                AspectRatio.Wide -> 50.dp to 28.dp
            }
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Box(
                    modifier = Modifier
                        .size(width = width, height = height)
                        .clip(RoundedCornerShape(6.dp))
                        .background(Brush.linearGradient(listOf(HoneyGold, NectarPurple)))
                        .border(1.dp, Color.White.copy(alpha = 0.4f), RoundedCornerShape(6.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    when (ratio) {
                        AspectRatio.Portrait -> {
                            Box(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .padding(4.dp)
                            ) {
                                // Notch/camera
                                Box(
                                    modifier = Modifier
                                        .size(3.dp)
                                        .clip(CircleShape)
                                        .background(Color.White.copy(alpha = 0.8f))
                                        .align(Alignment.TopCenter)
                                )
                                // Home indicator bar
                                Box(
                                    modifier = Modifier
                                        .width(10.dp)
                                        .height(1.5.dp)
                                        .clip(RoundedCornerShape(1.dp))
                                        .background(Color.White.copy(alpha = 0.8f))
                                        .align(Alignment.BottomCenter)
                                )
                            }
                        }
                        AspectRatio.Square -> {
                            Box(
                                modifier = Modifier
                                    .size(20.dp)
                                    .clip(CircleShape)
                                    .border(1.5.dp, Color.White.copy(alpha = 0.7f), CircleShape)
                            )
                        }
                        else -> {
                            Box(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .padding(4.dp)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(6.dp)
                                        .clip(CircleShape)
                                        .background(Color.White.copy(alpha = 0.7f))
                                        .align(Alignment.TopStart)
                                )
                            }
                        }
                    }
                }
                if (ratio == AspectRatio.Landscape || ratio == AspectRatio.Wide) {
                    Box(
                        modifier = Modifier
                            .width(8.dp)
                            .height(4.dp)
                            .background(Color.White.copy(alpha = 0.5f))
                    )
                    Box(
                        modifier = Modifier
                            .width(16.dp)
                            .height(2.dp)
                            .background(Color.White.copy(alpha = 0.5f))
                    )
                }
            }
        }
        Spacer(Modifier.height(10.dp))
        Text(ratio.label, fontWeight = FontWeight.Bold, color = Color.White)
        Text(ratio.value, color = Color.White.copy(alpha = 0.62f))
    }
}

@Composable
private fun PreviewPanel(state: DreamBeesCoreState, onCancel: () -> Unit) {
    val shimmerBrush = if (state.isGenerating) {
        val transition = rememberInfiniteTransition(label = "shimmer")
        val translateAnim by transition.animateFloat(
            initialValue = 0f,
            targetValue = 1000f,
            animationSpec = infiniteRepeatable(
                animation = tween(durationMillis = 1200, easing = LinearEasing),
                repeatMode = RepeatMode.Restart
            ),
            label = "shimmerTranslate"
        )
        Brush.linearGradient(
            colors = listOf(
                Color(0xFF2E1A47),
                Color(0xFF5A2A7A),
                Color(0xFF2E1A47),
            ),
            start = Offset(translateAnim - 300f, translateAnim - 300f),
            end = Offset(translateAnim + 300f, translateAnim + 300f)
        )
    } else {
        Brush.linearGradient(listOf(Color(0xFF3B1E5A), Color(0xFF111827), Color(0xFF6D3B09)))
    }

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
                .background(shimmerBrush),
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
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(state.generationStage.label, color = HoneyGold, fontWeight = FontWeight.Bold)
                    Text(
                        text = "Cancel",
                        color = Color.White.copy(alpha = 0.5f),
                        fontWeight = FontWeight.Bold,
                        style = MaterialTheme.typography.labelMedium,
                        modifier = Modifier.clickable { onCancel() }
                    )
                }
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

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun AuthBottomSheet(
    repository: FirebaseDreamBeesRepository,
    onDismiss: () -> Unit,
    onAuthSuccess: () -> Unit
) {
    var isRegister by remember { mutableStateOf(false) }
    var email by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var errorMessage by remember { mutableStateOf<String?>(null) }
    var isLoading by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()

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
            Text(
                text = if (isRegister) "Create Account" else "Sign In",
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.Black
            )
            Spacer(Modifier.height(8.dp))
            Text(
                text = if (isRegister) {
                    "Creating an account will securely sync your Guest gallery and credits."
                } else {
                    "Sign in to restore your existing gallery and Zaps."
                },
                style = MaterialTheme.typography.bodyMedium,
                color = Color.White.copy(alpha = 0.7f),
                textAlign = androidx.compose.ui.text.style.TextAlign.Center
            )

            Spacer(Modifier.height(18.dp))

            // Sub-tabs capsule control for Sign In vs Register
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(16.dp))
                    .background(Color.White.copy(alpha = 0.05f))
                    .padding(4.dp)
            ) {
                listOf(false to "Sign In", true to "Create Account").forEach { (reg, label) ->
                    val isSelected = isRegister == reg
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .clip(RoundedCornerShape(12.dp))
                            .background(if (isSelected) NectarPurple else Color.Transparent)
                            .clickable {
                                isRegister = reg
                                errorMessage = null
                            }
                            .padding(vertical = 10.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = label,
                            fontWeight = FontWeight.Bold,
                            color = if (isSelected) Color.White else Color.White.copy(alpha = 0.6f)
                        )
                    }
                }
            }

            Spacer(Modifier.height(18.dp))

            OutlinedTextField(
                value = email,
                onValueChange = { email = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("Email address") },
                singleLine = true,
                shape = RoundedCornerShape(16.dp)
            )

            Spacer(Modifier.height(12.dp))

            OutlinedTextField(
                value = password,
                onValueChange = { password = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("Password") },
                singleLine = true,
                visualTransformation = androidx.compose.ui.text.input.PasswordVisualTransformation(),
                shape = RoundedCornerShape(16.dp)
            )

            errorMessage?.let { error ->
                Spacer(Modifier.height(12.dp))
                Text(
                    text = error,
                    color = Color.Red,
                    style = MaterialTheme.typography.bodySmall,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.align(Alignment.Start)
                )
            }

            Spacer(Modifier.height(20.dp))

            Button(
                onClick = {
                    if (email.isBlank() || password.isBlank()) {
                        errorMessage = "Please fill in all fields"
                        return@Button
                    }
                    if (password.length < 6) {
                        errorMessage = "Password must be at least 6 characters"
                        return@Button
                    }
                    isLoading = true
                    errorMessage = null
                    scope.launch {
                        try {
                            if (isRegister) {
                                if (repository.isGuestAccount()) {
                                    repository.linkGuestAccount(email, password)
                                } else {
                                    repository.signUpWithEmail(email, password)
                                }
                                repository.initializeUser()
                            } else {
                                repository.signInWithEmail(email, password)
                            }
                            isLoading = false
                            onAuthSuccess()
                            onDismiss()
                        } catch (e: Exception) {
                            e.printStackTrace()
                            errorMessage = e.localizedMessage ?: "Operation failed"
                            isLoading = false
                        }
                    }
                },
                enabled = !isLoading,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(56.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = HoneyGold,
                    contentColor = Color(0xFF2D1B00)
                ),
                shape = RoundedCornerShape(18.dp)
            ) {
                if (isLoading) {
                    androidx.compose.material3.CircularProgressIndicator(
                        modifier = Modifier.size(24.dp),
                        color = Color(0xFF2D1B00)
                    )
                } else {
                    Text(
                        text = if (isRegister) "Register & Secure ⚡" else "Sign In ⚡",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Black
                    )
                }
            }
            Spacer(Modifier.height(18.dp))
        }
    }
}