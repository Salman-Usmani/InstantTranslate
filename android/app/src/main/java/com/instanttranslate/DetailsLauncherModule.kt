package com.instanttranslate

import android.content.Intent
import android.net.Uri
import com.facebook.react.bridge.ReactApplicationContext

class DetailsLauncherModule(reactContext: ReactApplicationContext) : NativeDetailsLauncherSpec(reactContext) {

  override fun openDetails(query: String?) {
    val activity = reactApplicationContext.currentActivity
    val context = reactApplicationContext.applicationContext
    val uri = Uri.parse("instanttranslate://details?query=${Uri.encode(query ?: "")}")
    val intent = Intent(Intent.ACTION_VIEW, uri).apply {
      addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
      putExtra("detailsQuery", query)
    }
    context.startActivity(intent)

    try {
      activity?.finish()
    } catch (_: Exception) {
      // Popup activity may already be gone; nothing to close.
    }
  }
}
