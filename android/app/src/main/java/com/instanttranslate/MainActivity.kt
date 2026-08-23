package com.instanttranslate

import android.content.Intent
import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "InstantTranslate"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      object : DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled) {
        override fun getLaunchOptions(): Bundle? = extractDetailsQuery(intent)
      }

  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    setIntent(intent)
  }

  /**
   * Pulls the details query out of the incoming intent. Prefers the explicit
   * "detailsQuery" extra set by [DetailsLauncherModule], and falls back to the
   * "query" param on the deep-link data URI for genuine external App Links
   * (e.g. a system share sheet or notification launching the app directly).
   */
  internal fun extractDetailsQuery(launchIntent: Intent?): Bundle? {
    if (launchIntent == null) return null

    val details = launchIntent.getStringExtra("detailsQuery")?.takeUnless { it.isEmpty() }
      ?: launchIntent.data?.let { data ->
        try {
          data.getQueryParameter("query")
        } catch (_: UnsupportedOperationException) {
          // Opaque/non-hierarchical URIs don't support query params.
          null
        }
      }?.takeUnless { it.isEmpty() }

    return details?.let { Bundle().apply { putString("detailsQuery", it) } }
  }
}