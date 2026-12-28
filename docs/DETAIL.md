# Plugin Profiles（插件配置集）

Manage groups of plugins as named profiles, similar to VSCode's profile feature.

## Features

- **Create profiles**: Group plugins into named profiles like "Video Editing", "Code Development", or "Office Work"
- **Save current as…**: If some plugins are already enabled, click "保存当前配置为…" in the header, fill in a name and description, and save the currently enabled plugins as a new profile without ticking them one by one
- **Switch profiles**: Activate a profile to enable its plugins and disable other manageable plugins
- **Inheritance**: A profile can inherit all plugins of another profile; inherited plugins are included dynamically
- **Many-to-many**: A plugin can belong to multiple profiles; a profile can contain multiple plugins
- **Complete inventory**: Installed plugins and rows of currently disabled optional bundles are listed; activating a profile enables the required bundle first, then reconciles individual plugins
- **Protected plugins**: Core system plugins (plugin manager, web runtime, agent, etc.) and this plugin itself are never disabled
- **Verified state**: After switching, actual plugin state is read back; the profile is marked active only when every manageable plugin matches it

## Usage

1. Open **Settings** > **插件配置集** (Plugin Profiles)
2. Confirm the header shows "已识别 N 个可管理插件" (click **重新读取** or refresh the page if it shows an error)
3. Click **+ 新建配置** (New Profile) to create a profile
4. Give it a name, optional description, and choose a parent profile under **继承自** (Inherit from)
5. Tick the plugins to include (support search, select all/none; inherited plugins are ticked and marked 继承)
6. Click **创建** (Create) to save; click **启用** (Activate) on any profile to switch to it
7. You can also click **保存当前配置为…** (Save current as…): the dialog shows how many manageable plugins are currently enabled; enter a name and description and click **保存配置** to create a new profile matching the current enabled plugin state (currently disabled plugins are not included)

## How It Works

When you activate a profile:
- All plugins listed in the profile (including inherited ones) are enabled; all other manageable plugins are disabled
- If a selected plugin belongs to a currently disabled bundle, that bundle is enabled first and its unselected rows are then disabled
- Entries overridden by a higher layer, requiring a restart, or failing are reported with reasons, and the profile is not marked active
- Core system plugins are never affected

## Storage

Profiles are stored in the browser's local storage; actual plugin switches are owned by DSH's plugin manager. Inheritance is dynamic: changing the parent profile changes its children. Cycles are prevented by excluding a profile's descendants from its parent options.
