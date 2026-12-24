This guide assumes you already have ADB (Android Debug Bridge) set up. If not, you can follow the [ADB Setup Guide for TVs](https://pixelkc.github.io/guides/adb/tv.html).

1. **Go to the amazon appstore** and download Downloader by AFTNews
2. **Open downloader** and type the shortcode **7266752** then press install. (This installs the **Home on Fire** app)
3. **Download Latter Day Launcher** using shortcode **7936614**
4. **Connect to your TV via ADB** and run this command ```adb shell pm grant io.github.toolicious.homeonfire android.permission.WRITE_SECURE_SETTINGS```
5. **Open Home on Fire** and toggle on accessibility service and launch on boot
6. **Select Latter Day Launcher** as the new home menu
7. **Test it:** Press the **Home** button on your TV remote.

Note: Home on Fire is not perfect, it shows the home menu for about 5 seconds before switching to Latter Day Launcher, however, its the best you can get on Fire OS 7