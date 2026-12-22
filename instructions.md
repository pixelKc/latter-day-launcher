This guide assumes you already have ADB (Android Debug Bridge) set up. If not, you can follow the [ADB Setup Guide for TVs](https://pixelkc.github.io/guides/adb/tv.html).
This guide is only tested on a Sony TVs running Google TV. However, it should work on any TV running Google TV.

1. **Sideload the app** onto your TV, either by running `adb install LatterDayLauncher.apk` or by opening the download link in a web browser directly on your TV. For TVs that block sideloading via a web browser (eg. Fire TV Sticks) use the Downloader app by AFTVNews and use this code: 7936614
2. **Set Latter Day Launcher as the default home screen** by running these 4 commands: (make sure you run them in the right order)

```bash
adb shell cmd package set-home-activity com.colle.latterdaylauncher/.MainActivity
adb shell cmd role add-role-holder android.app.role.HOME com.colle.latterdaylauncher
adb shell pm disable-user --user 0 com.google.android.apps.tv.launcherx
adb shell pm disable-user --user 0 com.google.android.tungsten.setupwraith
```

3. **Test it:** Press the **Home** button on your TV remote.
4. (Optional but recommended) Install a web browser so that you can open the come follow me lesson by clicking on the lesson widget.