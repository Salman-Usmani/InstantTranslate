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
        override fun getLaunchOptions(): Bundle? {
          val bundle = Bundle()
          intent?.let { launchIntent ->
            val selectedText = launchIntent.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)
            bundle.putBoolean("isPopup", true)
            bundle.putString("selectedText", selectedText?.toString())
          }
          return bundle
        }
      }

  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    setIntent(intent)
  }
}
