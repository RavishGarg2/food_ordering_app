#import <Foundation/Foundation.h>
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(SoundNativeModule, NSObject)

RCT_EXTERN_METHOD(receivedData:(NSDictionary *)params callback:(RCTResponseSenderBlock)callback)
RCT_EXTERN_METHOD(triggerMessageToRN:(NSDictionary *)params callback:(RCTResponseSenderBlock)callback)
// New method to play system sound 1004
RCT_EXTERN_METHOD(playSystemSound1004)
RCT_EXTERN_METHOD(playAddItemSound)
RCT_EXTERN_METHOD(playRemoveItemSound)
@end
