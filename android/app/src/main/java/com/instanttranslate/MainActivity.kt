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
        override fun getLaunchOptions(): Bundle? {
          val bundle = Bundle()
          intent?.let { launchIntent ->
            // prefer explicit extra
            val details = launchIntent.getStringExtra("detailsQuery")
            if (!details.isNullOrEmpty()) {
              bundle.putString("detailsQuery", details)
            } else {
              // fallback to data URI query param
              try {
                val data = launchIntent.data
                val query = data?.getQueryParameter("query")
                if (!query.isNullOrEmpty()) {
                  bundle.putString("detailsQuery", query)
                }
              } catch (_: Exception) {
              }
            }
          }
          return if (bundle.isEmpty) null else bundle
        }
      }

  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    setIntent(intent)
  }
}
