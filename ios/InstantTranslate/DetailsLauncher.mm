#import "DetailsLauncher.h"
#import <React/RCTBridgeModule.h>
#import <UIKit/UIKit.h>

@implementation DetailsLauncher

RCT_EXPORT_MODULE(DetailsLauncher)

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
  return std::make_shared<facebook::react::NativeDetailsLauncherSpecJSI>(params);
}

- (void)openDetails:(NSString *)query
{
  NSString *encoded =
      [query stringByAddingPercentEncodingWithAllowedCharacters:NSCharacterSet.URLQueryAllowedCharacterSet];
  NSURL *url = [NSURL URLWithString:[NSString stringWithFormat:@"instanttranslate://details?query=%@", encoded ?: @""]];
  if (url == nil) {
    return;
  }
  [[UIApplication sharedApplication] openURL:url options:@{} completionHandler:nil];
}

@end
