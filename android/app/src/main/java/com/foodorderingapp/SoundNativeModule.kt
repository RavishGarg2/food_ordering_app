package com.foodorderingapp

import android.media.AudioManager
import android.media.ToneGenerator
import android.util.Log
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule

class SoundNativeModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    private val context: ReactApplicationContext = reactContext

    override fun getName(): String = "SoundNativeModule"

    @ReactMethod
    fun receivedData(params: ReadableMap, callback: Callback) {
        Log.d("SoundNativeModule", "📦 Received from JS: ${params.toHashMap()}")
        callback.invoke("✅ Android received your data!")
    }

    @ReactMethod
    fun triggerMessageToRN() {
        val eventData = Arguments.createMap()
        eventData.putString("message", "👋 Hello from Android! 🎉")
        sendEvent("onMessageFromNative", eventData)
    }

    private fun sendEvent(eventName: String, params: Any?) {
        context.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(eventName, params)
    }

    @ReactMethod
fun playAddItemSound() {
    val toneGen = ToneGenerator(AudioManager.STREAM_NOTIFICATION, 100)
    toneGen.startTone(ToneGenerator.TONE_PROP_ACK, 300)
}

@ReactMethod
fun playRemoveItemSound() {
    val toneGen = ToneGenerator(AudioManager.STREAM_NOTIFICATION, 100)
    toneGen.startTone(ToneGenerator.TONE_PROP_NACK, 300)
}


    @ReactMethod
    fun playSystemSound1004() {
        val toneGen = ToneGenerator(AudioManager.STREAM_NOTIFICATION, 100)
        toneGen.startTone(ToneGenerator.TONE_PROP_ACK, 500)
    }
}
