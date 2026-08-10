package com.instanttranslate

import android.content.Intent
import android.net.Uri
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = "DetailsLauncher")
class DetailsLauncherModule(reactContext: ReactApplicationContext) : NativeDetailsLauncherSpec(reactContext) {
  override fun getName(): String = "DetailsLauncher"

  @ReactMethod
  override fun openDetails(query: String?) {
    val activity = getCurrentActivity()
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
      // ignore
    }
  }
}
