package com.example.lastdigit

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.viewModels
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.example.lastdigit.ui.components.UpdateDialog
import com.example.lastdigit.ui.screens.AdminLoginScreen
import com.example.lastdigit.ui.screens.AdminPanelScreen
import com.example.lastdigit.ui.screens.DisclaimerScreen
import com.example.lastdigit.ui.screens.HomeScreen
import com.example.lastdigit.ui.screens.JodiFinderScreen
import com.example.lastdigit.ui.screens.LastNumberScreen
import com.example.lastdigit.ui.screens.LuckyNumberScreen
import com.example.lastdigit.ui.screens.LuckyNumberSearchScreen
import com.example.lastdigit.ui.screens.NumberCombinationScreen
import com.example.lastdigit.ui.screens.NumberPatternScreen
import com.example.lastdigit.ui.screens.PrivacyPolicyScreen
import com.example.lastdigit.ui.screens.SplashScreen
import com.example.lastdigit.ui.theme.LastDigitTheme
import com.example.lastdigit.viewmodel.MainViewModel
import com.google.android.play.core.appupdate.AppUpdateManager
import com.google.android.play.core.appupdate.AppUpdateManagerFactory
import com.google.android.play.core.appupdate.AppUpdateOptions
import com.google.android.play.core.install.model.AppUpdateType
import com.google.android.play.core.install.model.UpdateAvailability
import com.example.lastdigit.BuildConfig
import kotlinx.serialization.Serializable

@Serializable
object SplashRoute

@Serializable
object HomeRoute

@Serializable
object JodiFinderRoute

@Serializable
object LastNumberRoute

@Serializable
object LuckyNumberSearchRoute

@Serializable
object NumberPatternRoute

@Serializable
object LuckyNumberRoute

@Serializable
object NumberCombinationRoute

@Serializable
object AdminRoute

@Serializable
object PrivacyPolicyRoute

@Serializable
object DisclaimerRoute

class MainActivity : ComponentActivity() {

    private val viewModel: MainViewModel by viewModels()
    private var appUpdateManager: AppUpdateManager? = null

    private val updateLauncher = registerForActivityResult(
        ActivityResultContracts.StartIntentSenderForResult()
    ) { _ ->
        // Google Play in-app update result callback
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        checkForPlayStoreUpdate()

        setContent {
            LastDigitTheme {
                AppNavigation(viewModel)
            }
        }
    }

    private fun checkForPlayStoreUpdate() {
        try {
            val manager = AppUpdateManagerFactory.create(this)
            appUpdateManager = manager
            val appUpdateInfoTask = manager.appUpdateInfo
            appUpdateInfoTask.addOnSuccessListener { appUpdateInfo ->
                if (appUpdateInfo.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE
                    && appUpdateInfo.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)
                ) {
                    manager.startUpdateFlowForResult(
                        appUpdateInfo,
                        updateLauncher,
                        AppUpdateOptions.defaultOptions(AppUpdateType.IMMEDIATE)
                    )
                }
            }
        } catch (_: Exception) {}
    }

    override fun onResume() {
        super.onResume()
        try {
            appUpdateManager?.appUpdateInfo?.addOnSuccessListener { info ->
                if (info.updateAvailability() == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS) {
                    appUpdateManager?.startUpdateFlowForResult(
                        info,
                        updateLauncher,
                        AppUpdateOptions.defaultOptions(AppUpdateType.IMMEDIATE)
                    )
                }
            }
        } catch (_: Exception) {}
    }
}

@Composable
fun AppNavigation(viewModel: MainViewModel) {
    val navController = rememberNavController()
    val isAdminLoggedIn by viewModel.isAdminLoggedIn.collectAsStateWithLifecycle()
    val updateConfig by viewModel.appUpdateConfig.collectAsStateWithLifecycle()
    var showOptionalUpdateDialog by remember { mutableStateOf(true) }

    val currentVersionCode = BuildConfig.VERSION_CODE.toLong()
    val isMandatoryUpdate = updateConfig?.let {
        currentVersionCode < it.minVersionCode || (currentVersionCode < it.latestVersionCode && it.isMandatory)
    } ?: false

    val isOptionalUpdate = updateConfig?.let {
        !isMandatoryUpdate && currentVersionCode < it.latestVersionCode
    } ?: false

    if (isMandatoryUpdate && updateConfig != null) {
        UpdateDialog(
            config = updateConfig!!,
            isMandatory = true,
            onDismiss = {}
        )
    } else if (isOptionalUpdate && showOptionalUpdateDialog && updateConfig != null) {
        UpdateDialog(
            config = updateConfig!!,
            isMandatory = false,
            onDismiss = { showOptionalUpdateDialog = false }
        )
    }

    NavHost(
        navController = navController,
        startDestination = SplashRoute
    ) {
        composable<SplashRoute> {
            SplashScreen(
                onSplashFinished = {
                    navController.navigate(HomeRoute) {
                        popUpTo(SplashRoute) { inclusive = true }
                    }
                }
            )
        }

        composable<HomeRoute> {
            HomeScreen(
                onNavigateToJodiFinder = { navController.navigate(JodiFinderRoute) },
                onNavigateToLastNumber = { navController.navigate(LastNumberRoute) },
                onNavigateToLuckyNumberSearch = { navController.navigate(LuckyNumberSearchRoute) },
                onNavigateToNumberPattern = { navController.navigate(NumberPatternRoute) },
                onNavigateToNumberCombination = { navController.navigate(NumberCombinationRoute) },
                onNavigateToAdmin = { navController.navigate(AdminRoute) },
                onNavigateToPrivacyPolicy = { navController.navigate(PrivacyPolicyRoute) },
                onNavigateToDisclaimer = { navController.navigate(DisclaimerRoute) }
            )
        }

        composable<JodiFinderRoute> {
            JodiFinderScreen(
                viewModel = viewModel,
                onBackClick = { navController.popBackStack() }
            )
        }

        composable<LastNumberRoute> {
            LastNumberScreen(
                viewModel = viewModel,
                onBackClick = { navController.popBackStack() }
            )
        }

        composable<LuckyNumberSearchRoute> {
            LuckyNumberSearchScreen(
                onBackClick = { navController.popBackStack() }
            )
        }

        composable<NumberPatternRoute> {
            NumberPatternScreen(
                onNavigateToLastNumber = { navController.navigate(LastNumberRoute) },
                onNavigateToLuckyNumber = { navController.navigate(LuckyNumberRoute) },
                onBackClick = { navController.popBackStack() }
            )
        }

        composable<LuckyNumberRoute> {
            LuckyNumberScreen(
                viewModel = viewModel,
                onBackClick = { navController.popBackStack() }
            )
        }

        composable<NumberCombinationRoute> {
            NumberCombinationScreen(
                viewModel = viewModel,
                onBackClick = { navController.popBackStack() }
            )
        }

        composable<AdminRoute> {
            if (isAdminLoggedIn) {
                AdminPanelScreen(
                    viewModel = viewModel,
                    onLogout = { navController.popBackStack() },
                    onBackClick = { navController.popBackStack() }
                )
            } else {
                AdminLoginScreen(
                    viewModel = viewModel,
                    onLoginSuccess = {
                        // Logged in
                    },
                    onBackClick = { navController.popBackStack() }
                )
            }
        }

        composable<PrivacyPolicyRoute> {
            PrivacyPolicyScreen(
                onBackClick = { navController.popBackStack() }
            )
        }

        composable<DisclaimerRoute> {
            DisclaimerScreen(
                onBackClick = { navController.popBackStack() }
            )
        }
    }
}
