package com.instanttranslate

import android.content.Intent
import android.net.Uri
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class DetailsLauncherModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
  override fun getName(): String = "DetailsLauncher"

  @ReactMethod
  fun openDetails(query: String?) {
    val ctx = reactApplicationContext
    val uri = Uri.parse("instanttranslate://details?query=${Uri.encode(query ?: "")}")
    val intent = Intent(Intent.ACTION_VIEW, uri).apply {
      addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
      putExtra("detailsQuery", query)
    }
    ctx.startActivity(intent)
    // Try to finish the current activity (popup) if available
    try {
      getCurrentActivity()?.finish()
    } catch (_: Exception) {
      // ignore
    }
  }
}
