# 手机模拟器

Antumi 可以在面板里显示并操作这台电脑上的手机模拟器：Android、鸿蒙和 iOS。默认关闭，在「设置 → 手机模拟器」打开。只列模拟器，不碰插着的真机。

## 组成

- **core**（`core/src/devices/device-service.ts`）管设置、授权和 RPC（`devices.*`），设置存在 `~/.antumi/devices/settings.json`。
- **设备进程**（`core/src/devices/device-host-main.ts`）是 core 的子进程，用到时才起，关掉功能就退出，core 不在了它也退出。它找工具和模拟器，持有画面连接，替智能体操作。
- **面板**拿 `devices.open` 给的地址直接连设备进程的回环 WebSocket（只绑 `127.0.0.1`，地址里带随机令牌，随这台模拟器的画面会话失效，并检查 Origin），画面不经过 core。因此只有 core 就在这台电脑上时能用；网页访问和远程主机上不显示。
- 每个平台一个驱动，接口在 `core/src/devices/driver.ts`，登记在 `drivers.ts`；没登记的平台不出现。

## 生命周期

- 打开功能也不会让 core 启动时做任何事：第一次有客户端问 `devices.status` 才起设备进程，之后 10 分钟没有画面、没有智能体在用就停掉。不轮询：问状态、打开、关机、画面断开时各重新查一次。
- 模拟器独立运行，设备进程、core 退出或关闭功能都不会关掉它；由 Antumi 启动的带 `startedHere`，只记在内存里，core 重启后就当作用户自己开的。
- 同一台的多个观看者共用一路画面。最后一个离开 5 秒后停流，令牌同时作废；这段时间内可用原地址重连，会重新收到 `screen`、解码配置和关键帧。
- 观看者积压超过 1 MB 就丢帧，等有余量再从关键帧接上，不排队。

## 智能体操作

- 一台模拟器同一时间只归一个会话，直到它 `close`、闲置 10 分钟，或会话被归档、删除。用户 3 秒内碰过画面时，会改变画面的操作回 `device-user-driving`，读取不受影响。
- 快照的 `[ref=eN]` 只在最近一次快照里有效，编号不重用，所以旧的 ref 会报错而不是点到别处。点击、输入、滑动等操作之后直接附上新的快照。
- 坐标按截图的像素给。

## Android

- SDK 依次找：设置里指定的、`ANDROID_HOME`、`ANDROID_SDK_ROOT`、各系统常见目录、`PATH` 上的 `adb`。这几个变量 core 拿不到时，设备进程问一次登录 shell。
- 模拟器以 AVD 名作 id（`android:<avd>`），不用会变的 adb 序列号；只认 `emulator-*`，不碰真机，也从不 `adb kill-server`。
- 启动参数 `-no-window -no-audio -no-boot-anim -no-snapshot-save`，不改用户存下的快照；macOS 和 Windows 加 `-gpu host`，否则无窗口时用软件渲染，帧率减半。启动日志在 `devices/android/emulator-<avd>.log`。
- scrcpy-server 每次连接推到 `/data/local/tmp`，断开后自己删掉，不装应用。没人看画面时智能体只开控制通道。
- 单个按键按键发送；其余文字经剪贴板粘贴，因为模拟器里的中文输入法会改写按键。会占用模拟器的剪贴板。
- 自动旋转打开时，「旋转」转的是模拟器本身（`emu rotate`），否则 Android 会立刻转回去。
- 交给 `adb shell` 的每个词都按设备 shell 的规则加引号（`android-adb.ts` 的 `deviceCommand`）。

## 鸿蒙

- 工具都取自用户自己的 DevEco Studio：先看设置里指定的，再看各系统的常见目录；Linux 没有 DevEco Studio，显示为不支持。
- 模拟器以实例名作 id（`harmony:<名字>`）。hdc 的端口每次可能不同，靠模拟器里的系统参数 `ohos.qemu.hvd.name` 认是哪一台；只看回环地址上的连接，真机不会被读取或操作，也从不执行 `hdc kill`。hdc 出错时照样以 0 退出，要看输出里的 `[Fail]`。
- 启动用 `Emulator -start <名字> -noWindow`，实例目录和镜像目录取自 `Emulator -list -details`。系统镜像没下载的实例启动后会一直卡着，所以先查镜像目录，没有就直接提示。日志在 `devices/harmony/emulator-<名字>.log`。
- 画面、触摸、按键和界面元素都走系统自带的测试服务 uitest。它要加载的 `uitest_agent_*.so` 来自 DevEco Studio 的屏幕镜像插件（`hosScrcpy-*.jar`），是华为的闭源文件：用到时从用户的 DevEco Studio 里读出来，按那个 jar 的路径、大小和修改时间缓存在 `devices/harmony/agents/`，不进仓库也不随应用分发。推到模拟器的 `/data/local/tmp/agent.so`，服务留着不停，因为 DevEco Studio 也可能在用。
- 服务的消息格式见 `harmony-uitest.ts`。画面只在变化时才有，每张是完整的 JPEG，长边最多 1920；积压时只留最新一张。同一时间只能有一路画面。连接断了会自动重连三次。
- 拿不到 agent 时退回截图循环和 `uinput` 命令，能用但慢（拖动时每秒约两张）。
- 文字用 `uitest uiInput text` 写到光标处，不受输入法影响。滚轮换成手指拖动。没有「最近任务」键，用键盘快捷键 Meta+Tab；从底边上滑的手势经常落到主屏幕。没有应用能打开的链接会弹出系统提示，随即关掉。旋转转的是模拟器本身；旋转被锁定时再让屏幕转。
- `ANTUMI_HARMONY_INSTANCES` 可另指一个实例目录，供实测时不碰用户的模拟器。

## 平台

| 平台 | 工具 | 画面 | 按需下载 |
|---|---|---|---|
| Android | Android SDK 的 `adb`、`emulator` | scrcpy-server，H.264 | scrcpy-server |
| 鸿蒙 | DevEco Studio 的 `Emulator`、`hdc` | uitest 的 JPEG 流 | 无，从用户的 DevEco 里读 |
| iOS | Xcode 的 `simctl`（仅 Apple 芯片） | `@expo/serve-sim`，H.264 | `@expo/serve-sim` 及其依赖 |

组件从作者发布的地方下载，版本和哈希写死在代码里，对不上就不用；Antumi 不转存，也不跑包里的安装脚本。

## 智能体工具

- 默认关闭。开关在「设置 → Antumi 工具」，手机模拟器页底部的「允许智能体使用模拟器」是同一个设置（`antumiTools.devices`）。MCP 服务只在开关打开、服务某个会话且 `devices.status` 为启用时提供，从 Agent 下次启动起生效。
- 工具（`core/src/mcp-device-tools.ts`）：`device_list`、`device_open`、`device_close`、`device_snapshot`、`device_screenshot`、`device_tap`、`device_type`、`device_swipe`、`device_press`、`device_app`（安装、启动、结束、打开链接）、`device_logs`。MCP 进程记住最后用的模拟器，之后 `id` 可省。
- 只读和计划模式只有列出、快照、截图、日志，这四个也不用审批；其余照浏览器的操作工具处理。`install` 只在模拟器里运行代码。
- `device_open` 启动模拟器可能要几分钟，而 Agent 的单次工具调用大约只等一分钟：45 秒没开好就先回「还在启动」，启动继续，再调用一次接着等。
