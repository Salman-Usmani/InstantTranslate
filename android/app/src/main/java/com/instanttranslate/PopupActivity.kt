package com.instanttranslate

import android.content.Intent
import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class PopupActivity : ReactActivity() {

  override fun getMainComponentName(): String = "InstantTranslate"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      object : DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled) {
        override fun getLaunchOptions(): Bundle = Bundle().apply {
          val selectedText = intent?.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)
          putBoolean("isPopup", true)
          putString("selectedText", selectedText?.toString().orEmpty())
        }
      }

  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    setIntent(intent)
  }
}