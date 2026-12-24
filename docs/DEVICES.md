# 手机模拟器

Antumi 可以在面板里显示并操作这台电脑上的手机模拟器：Android、鸿蒙和 iOS。默认关闭，在「设置 → 手机模拟器」打开。只列模拟器，不碰插着的真机。

## 组成

- **core**（`core/src/devices/device-service.ts`）管设置、授权和 RPC（`devices.*`），设置存在 `~/.antumi/devices/settings.json`。
- **设备进程**（`core/src/devices/device-host-main.ts`）是 core 的子进程，用到时才起，关掉功能就退出，core 不在了它也退出。它找工具和模拟器，持有画面连接，替智能体操作。
- **面板**拿 `devices.open` 给的地址直接连设备进程的回环 WebSocket（只绑 `127.0.0.1`，地址里带一次性令牌，并检查 Origin），画面不经过 core。因此只有 core 就在这台电脑上时能用；网页访问和远程主机上不显示。
- 每个平台一个驱动，接口在 `core/src/devices/driver.ts`。

## 平台

| 平台 | 工具 | 画面 | 按需下载 |
|---|---|---|---|
| Android | Android SDK 的 `adb`、`emulator` | scrcpy-server，H.264 | scrcpy-server |
| 鸿蒙 | DevEco Studio 的 `Emulator`、`hdc` | uitest 的 JPEG 流 | 无，从用户的 DevEco 里读 |
| iOS | Xcode 的 `simctl`（仅 Apple 芯片） | `@expo/serve-sim`，H.264 | `@expo/serve-sim` 及其依赖 |

组件从作者发布的地方下载，版本和哈希写死在代码里，对不上就不用；Antumi 不转存，也不跑包里的安装脚本。
