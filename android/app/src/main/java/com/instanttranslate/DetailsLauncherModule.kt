package com.instanttranslate

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.util.Log
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.UiThreadUtil

class DetailsLauncherModule(reactContext: ReactApplicationContext) : NativeDetailsLauncherSpec(reactContext) {

  companion object {
    private const val TAG = "DetailsLauncher"
  }

  override fun openDetails(query: String?) {
    val context = reactApplicationContext.applicationContext

    // Build the deep-link URI purely so MainActivity's existing data-URI fallback
    // (used for real external App Links / notifications) keeps working. The intent
    // that we actually fire is targeted explicitly at MainActivity below, so we are
    // never relying on scheme resolution to find the right component.
    val uri = Uri.parse("instanttranslate://details?query=${Uri.encode(query.orEmpty())}")

    val intent = Intent(Intent.ACTION_VIEW, uri, context, MainActivity::class.java).apply {
      // Clear any existing task so MainActivity is recreated and its launch options
      // (detailsQuery) are applied instead of the stale instance being reused.
      addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK)
      putExtra("detailsQuery", query)
    }

    val started = runCatching { context.startActivity(intent) }
      .onFailure { e ->
        // If MainActivity can't be started for any reason (e.g. process is being torn
        // down), fail loudly in logs instead of leaving the popup in a broken state.
        Log.e(TAG, "Failed to start MainActivity for details query", e)
      }
      .isSuccess

    if (!started) return

    // Close whatever activity invoked this (typically PopupActivity) now that the
    // new task has been launched. Must run on the UI thread.
    UiThreadUtil.runOnUiThread {
      finishIfActive(reactApplicationContext.currentActivity)
    }
  }

  override fun closePopup() {
    UiThreadUtil.runOnUiThread {
      finishIfActive(reactApplicationContext.currentActivity)
    }
  }

  /**
   * Finishes [activity] unless it's already finishing/destroyed.
   */
  private fun finishIfActive(activity: Activity?) {
    if (activity != null && !activity.isFinishing && !activity.isDestroyed) {
      activity.finish()
    }
  }
}