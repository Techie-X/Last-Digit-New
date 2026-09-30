package com.example.lastdigit

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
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

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            LastDigitTheme {
                AppNavigation(viewModel)
            }
        }
    }
}

@Composable
fun AppNavigation(viewModel: MainViewModel) {
    val navController = rememberNavController()
    val isAdminLoggedIn by viewModel.isAdminLoggedIn.collectAsStateWithLifecycle()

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
