import Foundation
import React
import AudioToolbox

@objc(SoundNativeModule)
class SoundNativeModule: RCTEventEmitter {

  // MARK: - JS → iOS
  @objc
  func receivedData(_ params: NSDictionary, callback: RCTResponseSenderBlock) {
    print("📦 Received from JS:", params)
    // callback(["✅ iOS received your data!"])
  }

  // MARK: - iOS → JS
  @objc
  func triggerMessageToRN() {
    let eventData: [String: Any] = ["message": "👋 Hello from iOS! 🎉"]
    sendEvent(withName: "onMessageFromNative", body: eventData)
  }

  @objc
  func playAddItemSound() {
    AudioServicesPlaySystemSound(1104)
  }

  // MARK: - Play Remove from Cart Sound
  @objc
  func playRemoveItemSound() {
    AudioServicesPlaySystemSound(1155)
  }

  // MARK: - Play System Sound
  @objc
  func playSystemSound1004() {
    AudioServicesPlaySystemSound(1004)
  }


  // MARK: - Required Overrides
  override func supportedEvents() -> [String] {
    return ["onMessageFromNative"]
  }

  override static func requiresMainQueueSetup() -> Bool {
    return true
  }
}
