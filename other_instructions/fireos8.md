This guide assumes you already have ADB (Android Debug Bridge) set up. If not, you can follow the [ADB Setup Guide for TVs](https://pixelkc.github.io/guides/adb/tv.html).

This guide **_Only_** works on Fire OS 8

1. **Go to the amazon appstore** and download Downloader by AFTNews
2. **Open downloader** and type the shortcode **2595869** then press install. (This installs the Firestick Fixer app)
3. **Download Latter Day Launcher** using shortcode **7936614**
4. **Connect to your TV via ADB** and run these commands 
```bash
adb shell pm grant io.github.hatim.firestickfixer android.permission.WRITE_SECURE_SETTINGS
adb shell pm grant io.github.hatim.firestickfixer android.permission.READ_LOGS
```
5. **Open Home on Fire** and toggle on accessibility service and launch on boot
6. **Select Latter Day Launcher** as the new home menu
7. **Test it:** Press the **Home** button on your TV remote.