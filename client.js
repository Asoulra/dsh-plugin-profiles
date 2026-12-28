window.__ModuleLoader__.load({
  id: '@local/dsh-plugin-profiles',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useCallback, useMemo } = React;

    // ---- Storage ----
    const STORAGE_KEY = 'dsh.plugin-profiles.profiles';
    const ACTIVE_KEY = 'dsh.plugin-profiles.active';

    // Theme tokens exposed by the live Client Theme service.
    const T = {
      text: 'var(--dsw-alias-label-primary, inherit)',
      text2: 'var(--dsw-alias-label-secondary, #888)',
      base: 'var(--dsw-alias-bg-base, #fff)',
      layer1: 'var(--dsw-alias-bg-layer-1, #fafafa)',
      layer2: 'var(--dsw-alias-bg-layer-2, #f0f0f0)',
      overlay: 'var(--dsw-alias-bg-overlay, #fff)',
      border: 'var(--dsw-alias-border-l1, #e0e0e0)',
      borderStrong: 'var(--dsw-alias-border-l2, #c8c8c8)',
      brand: 'var(--dsw-alias-brand-primary, #247bbf)',
      btnBg: 'var(--dsw-alias-button-primary-fill, #247bbf)',
      btnColor: 'var(--dsw-alias-label-primary-foreground, #fff)',
      error: 'var(--dsw-alias-state-error-primary, #d32f2f)',
      success: 'var(--dsw-alias-state-success-primary, #2e7d32)',
      warn: 'var(--dsw-alias-state-warn-primary, #b26a00)',
      hover: 'var(--dsw-alias-interactive-bg-hover, transparent)',
    };

    const s = {
      container: {
        padding: '16px 20px',
        maxWidth: 860,
        color: T.text,
        fontFamily: 'inherit',
      },
      header: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 12,
        marginBottom: 16,
      },
      title: { fontSize: 18, fontWeight: 600, margin: 0 },
      subtitle: { fontSize: 13, color: T.text2, marginTop: 4 },
      btnRow: { display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end', flexShrink: 0 },
      btn: {
        padding: '6px 14px',
        borderRadius: 6,
        border: '1px solid ' + T.borderStrong,
        background: T.layer1,
        color: T.text,
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: 500,
        fontFamily: 'inherit',
      },
      btnPrimary: {
        padding: '6px 14px',
        borderRadius: 6,
        border: '1px solid transparent',
        background: T.btnBg,
        color: T.btnColor,
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: 600,
        fontFamily: 'inherit',
      },
      btnDanger: {
        padding: '4px 10px',
        borderRadius: 4,
        border: '1px solid ' + T.error,
        background: 'transparent',
        color: T.error,
        cursor: 'pointer',
        fontSize: 12,
        fontFamily: 'inherit',
      },
      btnSmall: {
        padding: '4px 10px',
        borderRadius: 4,
        border: '1px solid ' + T.borderStrong,
        background: 'transparent',
        color: T.text,
        cursor: 'pointer',
        fontSize: 12,
        fontFamily: 'inherit',
      },
      card: {
        border: '1px solid ' + T.border,
        borderRadius: 8,
        padding: 14,
        marginBottom: 10,
        background: T.layer1,
      },
      cardActive: {
        border: '2px solid ' + T.brand,
        borderRadius: 8,
        padding: 13,
        marginBottom: 10,
        background: T.layer1,
      },
      cardHeader: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
      cardTitle: {
        fontSize: 15,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexWrap: 'wrap',
      },
      badge: {
        fontSize: 11,
        padding: '1px 8px',
        borderRadius: 10,
        background: T.brand,
        color: T.btnColor,
        fontWeight: 500,
      },
      badgeInherit: {
        fontSize: 11,
        padding: '1px 8px',
        borderRadius: 10,
        border: '1px solid ' + T.borderStrong,
        background: T.layer2,
        color: T.text2,
        fontWeight: 500,
      },
      badgeMuted: {
        fontSize: 11,
        padding: '1px 8px',
        borderRadius: 10,
        background: T.layer2,
        color: T.text2,
      },
      cardDesc: { fontSize: 13, color: T.text2, marginTop: 6 },
      cardMeta: { fontSize: 12, color: T.text2, marginTop: 6 },
      cardActions: { display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' },
      modal: {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0, 0, 0, 0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        boxSizing: 'border-box',
        zIndex: 10000,
      },
      modalContent: {
        background: T.overlay,
        border: '1px solid ' + T.borderStrong,
        borderRadius: 10,
        padding: 20,
        width: '100%',
        maxWidth: 560,
        maxHeight: '86vh',
        overflow: 'auto',
        boxSizing: 'border-box',
        color: T.text,
        fontFamily: 'inherit',
      },
      modalTitle: { fontSize: 16, fontWeight: 600, margin: '0 0 14px 0' },
      formGroup: { marginBottom: 12 },
      label: { display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 4, color: T.text },
      hint: { fontSize: 12, color: T.text2, marginTop: 4, lineHeight: 1.5 },
      input: {
        width: '100%',
        padding: '8px 10px',
        borderRadius: 6,
        border: '1px solid ' + T.borderStrong,
        background: T.base,
        color: T.text,
        fontSize: 13,
        boxSizing: 'border-box',
        fontFamily: 'inherit',
      },
      select: {
        width: '100%',
        padding: '8px 10px',
        borderRadius: 6,
        border: '1px solid ' + T.borderStrong,
        background: T.base,
        color: T.text,
        fontSize: 13,
        boxSizing: 'border-box',
        fontFamily: 'inherit',
      },
      pluginList: {
        maxHeight: 260,
        overflow: 'auto',
        border: '1px solid ' + T.border,
        borderRadius: 6,
        padding: 6,
        background: T.base,
      },
      pluginItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 8,
        padding: '5px 4px',
        borderRadius: 4,
        fontSize: 13,
        cursor: 'pointer',
      },
      checkbox: {
        cursor: 'pointer',
        marginTop: 2,
        accentColor: T.brand,
        flexShrink: 0,
      },
      empty: {
        textAlign: 'center',
        padding: 36,
        color: T.text2,
        fontSize: 14,
      },
      status: {
        padding: '8px 12px',
        borderRadius: 6,
        marginBottom: 12,
        fontSize: 13,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        lineHeight: 1.6,
        background: T.layer1,
      },
      statusSuccess: { border: '1px solid ' + T.success },
      statusError: { border: '1px solid ' + T.error },
      activeBanner: {
        padding: '8px 12px',
        borderRadius: 6,
        marginBottom: 12,
        border: '1px solid ' + T.brand,
        background: T.layer1,
        fontSize: 13,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
      },
      activeBannerDot: {
        display: 'inline-block',
        width: 8,
        height: 8,
        borderRadius: 4,
        background: T.success,
        marginRight: 6,
      },
      searchInput: {
        width: '100%',
        padding: '6px 10px',
        borderRadius: 6,
        border: '1px solid ' + T.borderStrong,
        background: T.base,
        color: T.text,
        fontSize: 12,
        boxSizing: 'border-box',
        fontFamily: 'inherit',
        marginBottom: 8,
      },
      mutedSmall: { fontSize: 11, color: T.text2, marginTop: 2 },
      rowTitle: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      footer: { display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16 },
      toolRow: { display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' },
      summaryBox: {
        padding: '10px 12px',
        borderRadius: 6,
        border: '1px solid ' + T.border,
        background: T.layer1,
        fontSize: 13,
        marginBottom: 12,
        lineHeight: 1.6,
      },
      localError: {
        padding: '8px 10px',
        borderRadius: 6,
        border: '1px solid ' + T.error,
        color: T.text,
        fontSize: 12,
        marginBottom: 10,
      },
    };

    // ---- Plugin identity helpers ----
    // Canonical token: plugin:<bundlePackageName>#<rowId>
    const ROW_TOKEN_PREFIX = 'plugin:';

    // Core plugins that must never be switched off by a profile.
    const PROTECTED_ENTRY_IDS = new Set([
      'include:include',
      'include:plugin-manager',
      'include:tool-plugin-manager',
      'include:tools',
      'include:web',
      'include:web-runtime',
      'include:webserver',
      'include:agent',
      'include:agent-loop',
      'include:llm',
      'include:session',
      'include:system-prompt',
      'include:tool-registry-native',
      'include:tool-registry-ptc',
      'include:plugin-profiles',
    ]);
    const PROTECTED_BUNDLES = new Set(['@local/dsh-plugin-profiles']);

    const RESTART_REASONS = {
      'no-hmr': '当前环境不支持热重载',
      'package-moved': '插件包路径发生变化',
      'host-module': '涉及 DSH 自身模块',
      'unmanaged-plugin': '涉及未被管理的插件',
      'module-comparison': '无法对比已加载的插件',
    };

    // ---- Storage helpers ----
    function normalizeLoadedProfile(p) {
      const rawPlugins = Array.isArray(p.plugins)
        ? p.plugins
        : Array.isArray(p.pluginEntryIds)
          ? p.pluginEntryIds
          : [];
      return {
        id: typeof p.id === 'string' && p.id
          ? p.id
          : `profile-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: typeof p.name === 'string' && p.name ? p.name : '未命名配置',
        description: typeof p.description === 'string' ? p.description : '',
        inheritFrom: typeof p.inheritFrom === 'string' && p.inheritFrom ? p.inheritFrom : null,
        plugins: rawPlugins.filter(item => typeof item === 'string'),
        createdAt: typeof p.createdAt === 'string' ? p.createdAt : new Date().toISOString(),
        updatedAt: typeof p.updatedAt === 'string' ? p.updatedAt : new Date().toISOString(),
      };
    }

    function loadProfiles() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed
          .filter(p => p && typeof p === 'object' && typeof p.name === 'string')
          .map(normalizeLoadedProfile);
      } catch {
        return [];
      }
    }

    function saveProfiles(profiles) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    }

    function loadActiveId() {
      try {
        return localStorage.getItem(ACTIVE_KEY) || null;
      } catch {
        return null;
      }
    }

    function saveActiveId(id) {
      try {
        if (id) localStorage.setItem(ACTIVE_KEY, id);
        else localStorage.removeItem(ACTIVE_KEY);
      } catch {
        // Non-fatal: the active marker is a convenience only.
      }
    }

    // ---- Text / token helpers ----
    function localizedText(value) {
      if (typeof value === 'string') return value;
      if (!value || typeof value !== 'object') return '';
      return value.zh || value['zh-CN'] || value.en || Object.values(value).find(item => typeof item === 'string') || '';
    }

    function canonicalToken(token, aliasMap) {
      if (typeof token !== 'string' || !token) return '';
      if (token.startsWith(ROW_TOKEN_PREFIX)) return token;
      const raw = token.startsWith('entry:') ? token.slice(6) : token;
      return (aliasMap && aliasMap.get(raw)) || token;
    }

    function resolveProfileTokens(profileId, profiles, aliasMap, visited = new Set()) {
      const result = new Set();
      if (visited.has(profileId)) return result;
      visited.add(profileId);
      const profile = profiles.find(p => p.id === profileId);
      if (!profile) return result;
      for (const raw of profile.plugins || []) {
        const token = canonicalToken(raw, aliasMap);
        if (token) result.add(token);
      }
      if (profile.inheritFrom) {
        for (const token of resolveProfileTokens(profile.inheritFrom, profiles, aliasMap, visited)) {
          result.add(token);
        }
      }
      return result;
    }

    function collectDescendants(profileId, profiles) {
      const result = new Set();
      const stack = [profileId];
      while (stack.length > 0) {
        const current = stack.pop();
        for (const profile of profiles) {
          if (profile.inheritFrom === current && !result.has(profile.id)) {
            result.add(profile.id);
            stack.push(profile.id);
          }
        }
      }
      return result;
    }

    // ---- Inventory ----
    function buildInventory(pluginList, bundleList) {
      const entries = new Map();
      for (const entry of pluginList) {
        if (entry && typeof entry.entryId === 'string') entries.set(entry.entryId, entry);
      }

      const items = [];
      const bundles = [];
      const aliasMap = new Map();

      for (const bundle of bundleList) {
        if (!bundle || typeof bundle.name !== 'string') continue;
        if (PROTECTED_BUNDLES.has(bundle.name)) continue;
        if (bundle.readOnlyReason || bundle.error) continue;
        if (!(bundle.installed || bundle.optional)) continue;
        if (bundle.availability === 'missing') continue;
        if (!Array.isArray(bundle.rows) || bundle.rows.length === 0) continue;

        const bundleTitle = localizedText(bundle.meta && bundle.meta.title) || bundle.name;
        const rows = [];

        for (const row of bundle.rows) {
          if (!row || typeof row.rowId !== 'string' || typeof row.moduleName !== 'string') continue;
          const token = ROW_TOKEN_PREFIX + bundle.name + '#' + row.rowId;
          const entry = row.entryId ? entries.get(row.entryId) : undefined;

          if (bundle.enabled) {
            // A selected bundle's rows are live and individually controllable.
            if (!entry) continue;
            if (entry.readOnlyReason || PROTECTED_ENTRY_IDS.has(row.entryId)) continue;
          } else {
            // A disabled bundle's rows are listed from its manifest; selecting one
            // enables the bundle first, then rows are reconciled.
            if (PROTECTED_ENTRY_IDS.has('include:' + row.rowId)) continue;
          }

          const item = {
            token,
            bundleName: bundle.name,
            bundleTitle,
            rowId: row.rowId,
            moduleName: row.moduleName,
            liveEntryId: entry ? entry.entryId : null,
            title: localizedText(row.meta && row.meta.title) || row.moduleName,
            description: localizedText(row.meta && row.meta.description) || '',
            enabled: !!(bundle.enabled && entry && entry.enabled),
            bundleEnabled: !!bundle.enabled,
          };
          rows.push(item);
          items.push(item);
          if (entry && entry.entryId && !aliasMap.has(entry.entryId)) aliasMap.set(entry.entryId, token);
          const predicted = 'include:' + row.rowId;
          if (!aliasMap.has(predicted)) aliasMap.set(predicted, token);
        }

        if (rows.length > 0) {
          bundles.push({
            name: bundle.name,
            title: bundleTitle,
            enabled: !!bundle.enabled,
            rows,
          });
        }
      }

      return { items, bundles, aliasMap };
    }

    function interpretChange(answer) {
      if (!answer) return { ok: false, reason: '未收到宿主响应' };
      if (answer.ok === false) {
        return { ok: false, reason: (answer.error && answer.error.message) || '宿主拒绝执行' };
      }
      const value = answer.value || {};
      if (value.application === 'applied') return { ok: true };
      if (value.application === 'restart-required') {
        const detail = RESTART_REASONS[value.restartReason] || value.restartReason || '';
        return { ok: false, reason: '需要重启 DSH 后才生效' + (detail ? '（' + detail + '）' : '') };
      }
      if (value.application === 'overridden') {
        return { ok: false, reason: '被更高优先级的配置覆盖，未生效' };
      }
      if (value.application === 'failed') {
        const detail = value.error && (value.error.diagnostic || value.error.code);
        return { ok: false, reason: detail ? String(detail) : '宿主执行失败' };
      }
      if (value.application === 'cancelled') return { ok: false, reason: '操作已取消' };
      return { ok: false, reason: '未知结果：' + String(value.application) };
    }

    let activeCtx = null;

    // DSH <= 0.3 exposes the namespace as the dotted service `remote.pluginManager`;
    // DSH 0.4 (Cordis 4.3) registers associated services with `:`. Cordis 4.3
    // normalizes the dotted inject key, and this getter also accepts both forms
    // through ctx.get as a fallback.
    function getPluginManager(ctx) {
      if (!ctx) return null;
      try {
        const fromRemote = ctx.remote && ctx.remote.pluginManager;
        if (fromRemote) return fromRemote;
      } catch {
        // Property access may be gated by the host Cordis version.
      }
      try {
        if (typeof ctx.get === 'function') {
          return ctx.get('remote:pluginManager') || ctx.get('remote.pluginManager') || null;
        }
      } catch {
        // Service lookup is unavailable; report it through the normal error path.
      }
      return null;
    }

    async function listBundlesCompat(pm) {
      // DSH 0.3/0.4 generate `listBundles(options?)` as a one-position remote
      // method and their client gateway enforces the argument count even though
      // the Host accepts undefined. DSH 0.1/0.2 expose it with zero parameters
      // and reject an extra argument. Try the modern form and fall back only
      // when the client rejects the call at that arity boundary.
      try {
        const answer = await pm.listBundles({});
        if (answer && answer.ok) return answer;
        const message = (answer && answer.error && answer.error.message) || '';
        if (!/expected \d+.*argument\(s\)/i.test(message)) return answer;
      } catch (e) {
        const message = (e && e.message) || String(e);
        if (!/expected \d+.*argument\(s\)/i.test(message)) throw e;
      }
      return pm.listBundles();
    }

    async function fetchInventory() {
      const pm = getPluginManager(activeCtx);
      if (!pm) {
        throw new Error('插件管理器不可用（请刷新页面后重试）');
      }
      const [pluginAnswer, bundleAnswer] = await Promise.all([
        pm.listPlugins(),
        listBundlesCompat(pm),
      ]);
      if (!pluginAnswer || !pluginAnswer.ok) {
        throw new Error('读取插件列表失败：' + ((pluginAnswer && pluginAnswer.error && pluginAnswer.error.message) || '未知错误'));
      }
      if (!bundleAnswer || !bundleAnswer.ok) {
        throw new Error('读取插件包信息失败：' + ((bundleAnswer && bundleAnswer.error && bundleAnswer.error.message) || '未知错误'));
      }
      if (!Array.isArray(pluginAnswer.value) || !Array.isArray(bundleAnswer.value)) {
        throw new Error('插件列表返回格式异常');
      }
      return buildInventory(pluginAnswer.value, bundleAnswer.value);
    }

    // ---- Modal ----
    function Modal({ title, onClose, children }) {
      useEffect(() => {
        const onKeyDown = (event) => {
          if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
      }, [onClose]);

      return h('div', {
        style: s.modal,
        role: 'presentation',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) onClose();
        },
      },
        h('div', {
          style: s.modalContent,
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': title,
        },
          h('h3', { style: s.modalTitle }, title),
          children,
        ),
      );
    }

    // ---- Main Panel ----
    function PluginProfilesPanel() {
      const [profiles, setProfiles] = useState(loadProfiles);
      const [activeId, setActiveId] = useState(loadActiveId);
      const [inventory, setInventory] = useState({ items: [], bundles: [], aliasMap: new Map() });
      const [inventoryLoaded, setInventoryLoaded] = useState(false);
      const [loading, setLoading] = useState(true);
      const [activating, setActivating] = useState(false);
      const [error, setError] = useState(null);
      const [success, setSuccess] = useState(null);
      const [showCreate, setShowCreate] = useState(false);
      const [editProfile, setEditProfile] = useState(null);
      const [saveCurrent, setSaveCurrent] = useState(null);
      const [snapshotBusy, setSnapshotBusy] = useState(false);

      const loadPlugins = useCallback(async () => {
        setLoading(true);
        try {
          const next = await fetchInventory();
          setInventory(next);
          setInventoryLoaded(true);
          setError(prev => (prev && prev.startsWith('加载插件列表失败：') ? null : prev));
        } catch (e) {
          setError('加载插件列表失败：' + (e && e.message ? e.message : String(e)));
        } finally {
          setLoading(false);
        }
      }, []);

      useEffect(() => {
        loadPlugins();
      }, [loadPlugins]);

      // Refresh when the host reports plugin changes (including from other windows).
      useEffect(() => {
        const ctx = activeCtx;
        const remote = ctx && ctx.remote;
        if (!remote || typeof remote.$on !== 'function') return;
        let timer = null;
        let off;
        try {
          off = remote.$on('plugin-manager/changed', () => {
            if (timer) clearTimeout(timer);
            timer = setTimeout(() => { loadPlugins(); }, 300);
          });
        } catch {
          return;
        }
        return () => {
          if (timer) clearTimeout(timer);
          if (typeof off === 'function') off();
          else if (off && typeof off.dispose === 'function') off.dispose();
        };
      }, [loadPlugins]);

      // "使用中" is derived from actual plugin state, not just the last clicked profile.
      useEffect(() => {
        if (!inventoryLoaded || !activeId) return;
        const exists = profiles.some(p => p.id === activeId);
        if (!exists) {
          setActiveId(null);
          saveActiveId(null);
          return;
        }
        const desired = resolveProfileTokens(activeId, profiles, inventory.aliasMap);
        const matches = inventory.items.every(item => desired.has(item.token) === item.enabled);
        if (!matches) {
          setActiveId(null);
          saveActiveId(null);
        }
      }, [inventory, inventoryLoaded, activeId, profiles]);

      const showSuccessMsg = (msg) => {
        setSuccess(msg);
        setTimeout(() => setSuccess(null), 5000);
      };

      const persistProfiles = (next) => {
        try {
          saveProfiles(next);
          setProfiles(next);
          return true;
        } catch (e) {
          setError('保存配置失败：' + (e && e.message ? e.message : String(e)));
          return false;
        }
      };

      const handleActivate = async (profileId) => {
        const pm = getPluginManager(activeCtx);
        if (!pm) {
          setError('插件管理器不可用（请刷新页面后重试）');
          return;
        }
        const profile = profiles.find(p => p.id === profileId);
        if (!profile) {
          setError('未找到该配置文件');
          return;
        }
        if (loading || activating) return;

        setActivating(true);
        setError(null);
        setSuccess(null);

        try {
          // Always read fresh state first: other windows/settings may have changed it.
          let initial;
          try {
            initial = await fetchInventory();
            setInventory(initial);
            setInventoryLoaded(true);
          } catch (e) {
            setError('启用失败：' + (e && e.message ? e.message : String(e)));
            return;
          }

          const desired = resolveProfileTokens(profileId, profiles, initial.aliasMap);
          if (initial.items.length === 0) {
            setError('没有可管理的插件，无法切换配置。请在「插件」页面确认插件列表正常。');
            return;
          }

          const errors = [];
          let enabledCount = 0;
          let disabledCount = 0;
          let bundleChanged = false;

          // Phase 1: a profile may contain rows of a currently disabled optional/installed bundle.
          // Enable that bundle layer first; its rows become live for individual reconciliation.
          for (const bundle of initial.bundles) {
            if (bundle.enabled) continue;
            if (!bundle.rows.some(row => desired.has(row.token))) continue;
            try {
              const outcome = interpretChange(await pm.setBundleEnabled(bundle.name, true));
              if (outcome.ok) bundleChanged = true;
              else errors.push({ name: bundle.title, reason: outcome.reason });
            } catch (e) {
              errors.push({ name: bundle.title, reason: (e && e.message) || String(e) });
            }
          }

          let current = initial;
          if (bundleChanged) {
            try {
              current = await fetchInventory();
              setInventory(current);
            } catch (e) {
              errors.push({ name: '重新读取插件列表', reason: (e && e.message) || String(e) });
            }
          }

          // Phase 2: reconcile each live row in enabled bundles.
          for (const bundle of current.bundles) {
            if (!bundle.enabled) continue;
            for (const row of bundle.rows) {
              if (!row.liveEntryId) continue;
              const want = desired.has(row.token);
              if (want === row.enabled) continue;
              try {
                const outcome = interpretChange(await pm.setPluginEnabled(row.liveEntryId, want));
                if (outcome.ok) {
                  if (want) enabledCount += 1;
                  else disabledCount += 1;
                } else {
                  errors.push({ name: row.title, reason: outcome.reason });
                }
              } catch (e) {
                errors.push({ name: row.title, reason: (e && e.message) || String(e) });
              }
            }
          }

          // Final verification: read the actual state back instead of assuming success.
          let finalInventory = current;
          try {
            finalInventory = await fetchInventory();
            setInventory(finalInventory);
            setInventoryLoaded(true);
          } catch (e) {
            errors.push({ name: '重新读取插件列表', reason: (e && e.message) || String(e) });
          }

          const mismatches = [];
          for (const item of finalInventory.items) {
            const want = desired.has(item.token);
            if (want !== item.enabled) {
              mismatches.push({
                name: item.title,
                reason: want
                  ? (item.bundleEnabled ? '仍处于停用状态' : '所属插件包尚未启用')
                  : '仍处于启用状态',
              });
            }
          }

          if (errors.length === 0 && mismatches.length === 0) {
            setActiveId(profileId);
            saveActiveId(profileId);
            const parts = [];
            if (enabledCount > 0) parts.push(`开启 ${enabledCount} 个`);
            if (disabledCount > 0) parts.push(`关闭 ${disabledCount} 个`);
            showSuccessMsg(`已启用「${profile.name}」${parts.length > 0 ? '：' + parts.join('，') : '（当前状态已一致）'}。`);
          } else {
            setActiveId(null);
            saveActiveId(null);
            const lines = [];
            if (errors.length > 0) {
              lines.push(`未能完全启用「${profile.name}」：${errors.length} 项操作未成功。`);
              for (const err of errors.slice(0, 8)) lines.push(`· ${err.name}：${err.reason}`);
              if (errors.length > 8) lines.push(`…另有 ${errors.length - 8} 项`);
              if (mismatches.length > 0) lines.push(`当前仍有 ${mismatches.length} 项未达到配置要求，配置未标记为「使用中」。`);
            } else {
              lines.push(`启用「${profile.name}」后状态核对不一致，以下 ${mismatches.length} 项未达到配置要求：`);
              for (const item of mismatches.slice(0, 8)) lines.push(`· ${item.name}：${item.reason}`);
              if (mismatches.length > 8) lines.push(`…另有 ${mismatches.length - 8} 项`);
            }
            setError(lines.join('\n'));
          }
        } catch (e) {
          setActiveId(null);
          saveActiveId(null);
          setError('启用失败：' + (e && e.message ? e.message : String(e)));
        } finally {
          setActivating(false);
        }
      };

      const handleCreate = (data) => {
        const now = new Date().toISOString();
        const newProfile = {
          id: `profile-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: data.name,
          description: data.description || '',
          inheritFrom: data.inheritFrom || null,
          plugins: data.plugins || [],
          createdAt: now,
          updatedAt: now,
        };
        if (persistProfiles([...profiles, newProfile])) {
          setShowCreate(false);
          showSuccessMsg(`已创建配置「${data.name}」。`);
        }
      };

      // Snapshot the plugins that are actually enabled right now, then ask for a name/description.
      const handleOpenSaveCurrent = async () => {
        if (loading || activating || snapshotBusy) return;
        setSnapshotBusy(true);
        setError(null);
        setSuccess(null);
        try {
          const fresh = await fetchInventory();
          setInventory(fresh);
          setInventoryLoaded(true);
          if (fresh.items.length === 0) {
            setError('当前没有可管理的插件，无法保存配置。');
            return;
          }
          const enabledItems = fresh.items.filter(item => item.enabled);
          setSaveCurrent({
            tokens: enabledItems.map(item => item.token),
            enabledCount: enabledItems.length,
            totalCount: fresh.items.length,
            preview: enabledItems.slice(0, 6).map(item => item.title),
          });
        } catch (e) {
          setError('保存当前配置失败：无法读取当前插件状态：' + (e && e.message ? e.message : String(e)));
        } finally {
          setSnapshotBusy(false);
        }
      };

      const handleSaveCurrent = async (data) => {
        if (!saveCurrent) return false;
        const snapshot = saveCurrent;
        const now = new Date().toISOString();
        const newProfile = {
          id: `profile-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: data.name,
          description: data.description || '',
          inheritFrom: null,
          plugins: [...snapshot.tokens],
          createdAt: now,
          updatedAt: now,
        };
        if (!persistProfiles([...profiles, newProfile])) {
          throw new Error('无法写入本地存储');
        }
        setSaveCurrent(null);

        // Confirm the saved snapshot still matches the live state before marking it active.
        try {
          const fresh = await fetchInventory();
          setInventory(fresh);
          setInventoryLoaded(true);
          const desired = new Set(snapshot.tokens);
          const matches = fresh.items.every(item => desired.has(item.token) === item.enabled);
          if (matches) {
            setActiveId(newProfile.id);
            saveActiveId(newProfile.id);
            showSuccessMsg(`已保存当前配置为「${data.name}」，包含 ${snapshot.tokens.length} 个当前已启用的插件。`);
          } else {
            setActiveId(null);
            saveActiveId(null);
            showSuccessMsg(`已保存配置「${data.name}」（${snapshot.tokens.length} 个插件）。保存期间插件状态发生了变化，它暂未标记为“使用中”。`);
          }
        } catch (e) {
          setActiveId(null);
          saveActiveId(null);
          showSuccessMsg(`已保存配置「${data.name}」，但暂时无法核对当前插件状态：${e && e.message ? e.message : String(e)}`);
        }
        return true;
      };

      const handleUpdate = (profileId, updates) => {
        const next = profiles.map(p =>
          p.id === profileId
            ? { ...p, ...updates, updatedAt: new Date().toISOString() }
            : p,
        );
        if (persistProfiles(next)) {
          setEditProfile(null);
          showSuccessMsg('配置已更新。');
        }
      };

      const handleDelete = (profileId, name) => {
        if (!confirm(`确定要删除配置「${name}」吗？`)) return;
        const next = profiles
          .filter(p => p.id !== profileId)
          .map(p => p.inheritFrom === profileId ? { ...p, inheritFrom: null } : p);
        if (persistProfiles(next)) {
          if (activeId === profileId) {
            setActiveId(null);
            saveActiveId(null);
          }
          showSuccessMsg(`已删除配置「${name}」。`);
        }
      };

      const activeName = activeId ? (profiles.find(p => p.id === activeId) || {}).name : null;
      const editParentOptions = editProfile
        ? profiles.filter(p => {
            if (p.id === editProfile.id) return false;
            return !collectDescendants(editProfile.id, profiles).has(p.id);
          })
        : [];

      return h('div', { style: s.container },
        h('div', { style: s.header },
          h('div', null,
            h('h2', { style: s.title }, '插件配置集'),
            h('div', { style: s.subtitle }, '创建并切换命名的插件分组'),
            h('div', { style: s.subtitle },
              loading
                ? '正在读取插件列表…'
                : inventoryLoaded
                  ? `已识别 ${inventory.items.length} 个可管理插件`
                  : '插件列表尚未加载',
            ),
          ),
          h('div', { style: s.btnRow },
            h('button', {
              type: 'button',
              style: { ...s.btn, opacity: loading || activating ? 0.5 : 1, cursor: loading || activating ? 'not-allowed' : 'pointer' },
              onClick: loadPlugins,
              disabled: loading || activating,
            }, '重新读取'),
            h('button', {
              type: 'button',
              style: { ...s.btn, opacity: !inventoryLoaded || loading || activating || snapshotBusy ? 0.5 : 1, cursor: !inventoryLoaded || loading || activating || snapshotBusy ? 'not-allowed' : 'pointer' },
              onClick: handleOpenSaveCurrent,
              disabled: !inventoryLoaded || loading || activating || snapshotBusy,
            }, snapshotBusy ? '读取当前配置…' : '保存当前配置为…'),
            h('button', {
              type: 'button',
              style: { ...s.btnPrimary, opacity: !inventoryLoaded || loading ? 0.5 : 1, cursor: !inventoryLoaded || loading ? 'not-allowed' : 'pointer' },
              onClick: () => { setError(null); setShowCreate(true); },
              disabled: !inventoryLoaded || loading || activating,
            }, '+ 新建配置'),
          ),
        ),

        success && h('div', { style: { ...s.status, ...s.statusSuccess } }, success),
        error && h('div', { style: { ...s.status, ...s.statusError } },
          error,
          h('div', { style: { marginTop: 6 } },
            h('button', {
              type: 'button',
              style: s.btnSmall,
              onClick: () => setError(null),
            }, '关闭提示'),
          ),
        ),

        activeName && h('div', { style: s.activeBanner },
          h('span', null,
            h('span', { style: s.activeBannerDot }),
            '当前使用中：',
            h('strong', null, activeName),
          ),
        ),

        loading && !inventoryLoaded && h('div', { style: s.empty }, '正在加载插件列表，请稍候…'),

        !loading && !inventoryLoaded && h('div', { style: s.empty },
          h('p', null, '未能读取插件列表。'),
          h('p', null, '请点击上方「重新读取」；如果仍然失败，请刷新页面后重试。'),
        ),

        inventoryLoaded && profiles.length === 0 && h('div', { style: s.empty },
          h('p', null, '还没有任何配置文件。'),
          h('p', null, inventory.items.length > 0
            ? '点击「+ 新建配置」，为你的插件创建一个分组。'
            : '当前没有可管理的插件。'),
        ),

        profiles.map(profile => {
          const effective = resolveProfileTokens(profile.id, profiles, inventory.aliasMap);
          const known = new Set(inventory.items.map(item => item.token));
          const missingCount = [...effective].filter(token => !known.has(token)).length;
          const isActive = profile.id === activeId;
          const parentName = profile.inheritFrom
            ? (profiles.find(p => p.id === profile.inheritFrom) || {}).name || profile.inheritFrom
            : null;
          const directCount = profile.plugins.length;

          return h('div', {
            key: profile.id,
            style: isActive ? s.cardActive : s.card,
          },
            h('div', { style: s.cardHeader },
              h('div', { style: s.cardTitle },
                h('span', null, profile.name),
                isActive && h('span', { style: s.badge }, '使用中'),
                parentName && h('span', { style: s.badgeInherit }, '继承自：' + parentName),
              ),
            ),
            profile.description && h('div', { style: s.cardDesc }, profile.description),
            h('div', { style: s.cardMeta },
              `${effective.size} 个插件`,
              directCount > 0 ? `（直接配置 ${directCount} 个）` : '（直接配置 0 个）',
              missingCount > 0 ? ` · ${missingCount} 个索引在当前列表不存在` : '',
            ),
            h('div', { style: s.cardActions },
              !isActive && h('button', {
                type: 'button',
                style: { ...s.btnPrimary, opacity: activating || loading || !inventoryLoaded ? 0.5 : 1, cursor: activating || loading || !inventoryLoaded ? 'not-allowed' : 'pointer' },
                onClick: () => handleActivate(profile.id),
                disabled: activating || loading || !inventoryLoaded,
              }, activating ? '切换中…' : '启用'),
              h('button', {
                type: 'button',
                style: s.btnSmall,
                onClick: () => setEditProfile(profile),
              }, '编辑'),
              h('button', {
                type: 'button',
                style: s.btnDanger,
                onClick: () => handleDelete(profile.id, profile.name),
              }, '删除'),
            ),
          );
        }),

        showCreate && h(ProfileFormModal, {
          title: '新建配置',
          allProfiles: profiles,
          parentOptions: profiles,
          items: inventory.items,
          aliasMap: inventory.aliasMap,
          onClose: () => setShowCreate(false),
          onSubmit: handleCreate,
        }),

        saveCurrent && h(SaveCurrentProfileModal, {
          snapshot: saveCurrent,
          existingNames: profiles.map(p => p.name),
          onClose: () => setSaveCurrent(null),
          onSubmit: handleSaveCurrent,
        }),

        editProfile && h(ProfileFormModal, {
          title: '编辑配置',
          allProfiles: profiles,
          parentOptions: editParentOptions,
          items: inventory.items,
          aliasMap: inventory.aliasMap,
          initial: editProfile,
          onClose: () => setEditProfile(null),
          onSubmit: (data) => handleUpdate(editProfile.id, data),
        }),
      );
    }

    // ---- Save current plugin state as a new profile ----
    function SaveCurrentProfileModal({ snapshot, existingNames, onClose, onSubmit }) {
      const [name, setName] = useState('');
      const [description, setDescription] = useState('');
      const [submitting, setSubmitting] = useState(false);
      const [localError, setLocalError] = useState(null);

      const handleSubmit = async () => {
        if (submitting) return;
        const trimmedName = name.trim();
        if (!trimmedName) {
          setLocalError('请输入配置名称。');
          return;
        }
        if (existingNames.includes(trimmedName)) {
          setLocalError('已存在同名配置，请换一个名称。');
          return;
        }
        setLocalError(null);
        setSubmitting(true);
        try {
          const ok = await onSubmit({ name: trimmedName, description: description.trim() });
          if (ok === false) {
            setSubmitting(false);
          }
        } catch (e) {
          setLocalError('保存失败：' + (e && e.message ? e.message : String(e)));
          setSubmitting(false);
        }
      };

      const close = () => {
        if (!submitting) onClose();
      };

      return h(Modal, { title: '保存当前配置为…', onClose: close },
        h('div', { style: s.summaryBox },
          h('div', { style: { fontWeight: 600 } },
            `将保存当前已启用的 ${snapshot.enabledCount} 个可管理插件`,
          ),
          snapshot.enabledCount === 0 && h('div', { style: s.hint },
            '当前没有已启用的可管理插件，将保存一个空配置。',
          ),
          snapshot.preview.length > 0 && h('div', { style: s.hint },
            '包含：' + snapshot.preview.join('、') + (snapshot.enabledCount > snapshot.preview.length ? ` 等（共 ${snapshot.enabledCount} 个）` : ''),
          ),
          h('div', { style: s.hint },
            '只记录点击按钮时已启用的插件；当前已停用的插件不会包含在新配置中。',
          ),
        ),
        localError && h('div', { style: s.localError }, localError),
        h('div', { style: s.formGroup },
          h('label', { style: s.label, htmlFor: 'pp-save-name' }, '名称 *'),
          h('input', {
            id: 'pp-save-name',
            style: s.input,
            value: name,
            onChange: (e) => setName(e.target.value),
            placeholder: '例如：视频剪辑、代码开发',
            autoFocus: true,
          }),
        ),
        h('div', { style: s.formGroup },
          h('label', { style: s.label, htmlFor: 'pp-save-description' }, '描述'),
          h('input', {
            id: 'pp-save-description',
            style: s.input,
            value: description,
            onChange: (e) => setDescription(e.target.value),
            placeholder: '选填，用于说明这个配置的用途',
          }),
        ),
        h('div', { style: s.footer },
          h('button', { type: 'button', style: s.btn, onClick: close, disabled: submitting }, '取消'),
          h('button', {
            type: 'button',
            style: { ...s.btnPrimary, opacity: name.trim() && !submitting ? 1 : 0.5, cursor: name.trim() && !submitting ? 'pointer' : 'not-allowed' },
            onClick: handleSubmit,
            disabled: !name.trim() || submitting,
          }, submitting ? '保存中…' : '保存配置'),
        ),
      );
    }

    // ---- Profile form modal (create/edit) ----
    function ProfileFormModal({ title, allProfiles, parentOptions, items, aliasMap, initial, onClose, onSubmit }) {
      const [name, setName] = useState(initial ? initial.name : '');
      const [description, setDescription] = useState(initial ? initial.description || '' : '');
      const [inheritFrom, setInheritFrom] = useState(initial ? initial.inheritFrom || '' : '');
      const [selectedPlugins, setSelectedPlugins] = useState(() => {
        const seed = new Set();
        for (const raw of (initial && initial.plugins) || []) {
          const token = canonicalToken(raw, aliasMap);
          if (token) seed.add(token);
        }
        return seed;
      });
      const [search, setSearch] = useState('');

      const inherited = useMemo(() => {
        if (!inheritFrom) return new Set();
        return resolveProfileTokens(inheritFrom, allProfiles, aliasMap);
      }, [inheritFrom, allProfiles, aliasMap]);

      const inheritedCount = inherited.size;
      const effectiveCount = useMemo(() => {
        const merged = new Set(inherited);
        for (const token of selectedPlugins) merged.add(token);
        return merged.size;
      }, [inherited, selectedPlugins]);

      const filteredPlugins = useMemo(() => {
        const keyword = search.trim().toLowerCase();
        if (!keyword) return items;
        return items.filter(item => {
          const haystack = `${item.title} ${item.moduleName} ${item.bundleName} ${item.bundleTitle} ${item.rowId}`.toLowerCase();
          return haystack.includes(keyword);
        });
      }, [items, search]);

      const togglePlugin = (token) => {
        setSelectedPlugins(prev => {
          const next = new Set(prev);
          if (next.has(token)) next.delete(token);
          else next.add(token);
          return next;
        });
      };

      const selectAll = () => {
        setSelectedPlugins(prev => {
          const next = new Set(prev);
          for (const item of filteredPlugins) {
            if (!inherited.has(item.token)) next.add(item.token);
          }
          return next;
        });
      };

      const selectNone = () => {
        const visible = new Set(filteredPlugins.map(item => item.token));
        setSelectedPlugins(prev => new Set([...prev].filter(token => !visible.has(token))));
      };

      const handleSubmit = () => {
        if (!name.trim()) return;
        const direct = [...selectedPlugins].filter(token => !inherited.has(token));
        onSubmit({
          name: name.trim(),
          description: description.trim(),
          inheritFrom: inheritFrom || null,
          plugins: direct,
        });
      };

      return h(Modal, { title, onClose },
        h('div', { style: s.formGroup },
          h('label', { style: s.label, htmlFor: 'pp-name' }, '名称 *'),
          h('input', {
            id: 'pp-name',
            style: s.input,
            value: name,
            onChange: (e) => setName(e.target.value),
            placeholder: '例如：视频剪辑、代码开发',
            autoFocus: true,
          }),
        ),
        h('div', { style: s.formGroup },
          h('label', { style: s.label, htmlFor: 'pp-description' }, '描述'),
          h('input', {
            id: 'pp-description',
            style: s.input,
            value: description,
            onChange: (e) => setDescription(e.target.value),
            placeholder: '选填，用于说明用途',
          }),
        ),
        h('div', { style: s.formGroup },
          h('label', { style: s.label, htmlFor: 'pp-inherit' }, '继承自'),
          h('select', {
            id: 'pp-inherit',
            style: s.select,
            value: inheritFrom,
            onChange: (e) => setInheritFrom(e.target.value),
          },
            h('option', { value: '' }, '（无 — 全新开始）'),
            parentOptions.map(p => h('option', { key: p.id, value: p.id }, p.name)),
          ),
          inheritFrom && h('div', { style: s.hint },
            `将继承父配置中的 ${inheritedCount} 个插件（下方以「继承」标记，自动包含；父配置以后新增的插件也会自动纳入）。`,
          ),
        ),
        h('div', { style: s.formGroup },
          h('label', { style: s.label },
            `插件（已选 ${effectiveCount} 个${inheritedCount > 0 ? `，其中继承 ${inheritedCount} 个` : ''}）`,
          ),
          h('div', { style: s.toolRow },
            h('button', { type: 'button', style: s.btnSmall, onClick: selectAll }, '全选当前结果'),
            h('button', { type: 'button', style: s.btnSmall, onClick: selectNone }, '全不选当前结果'),
          ),
          h('input', {
            style: s.searchInput,
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: '搜索插件名称、包名或条目…',
            'aria-label': '搜索插件',
          }),
          h('div', { style: s.pluginList },
            filteredPlugins.length === 0
              ? h('div', { style: { padding: 10, color: T.text2, fontSize: 12 } },
                  items.length === 0 ? '当前没有可选择的插件' : '没有匹配的插件',
                )
              : filteredPlugins.map(item => {
                  const isInherited = inherited.has(item.token);
                  const checked = isInherited || selectedPlugins.has(item.token);
                  return h('label', {
                    key: item.token,
                    style: s.pluginItem,
                    title: `${item.title}\n包：${item.bundleName}\n条目：${item.rowId}${item.description ? '\n' + item.description : ''}`,
                  },
                    h('input', {
                      type: 'checkbox',
                      style: s.checkbox,
                      checked,
                      disabled: isInherited,
                      onChange: () => togglePlugin(item.token),
                    }),
                    h('div', { style: { flex: 1, minWidth: 0 } },
                      h('div', { style: s.rowTitle },
                        item.title,
                        isInherited && h('span', { style: { ...s.badgeMuted, marginLeft: 6 } }, '继承'),
                        !item.bundleEnabled && h('span', { style: { ...s.badgeMuted, marginLeft: 6 } }, '未启用'),
                      ),
                      h('div', { style: s.mutedSmall }, item.bundleTitle),
                    ),
                  );
                }),
          ),
          inheritedCount > 0 && h('div', { style: s.hint },
            '提示：继承的插件由父配置决定；如需排除，请修改父配置，或改用不继承的父配置。',
          ),
        ),
        h('div', { style: s.footer },
          h('button', { type: 'button', style: s.btn, onClick: onClose }, '取消'),
          h('button', {
            type: 'button',
            style: { ...s.btnPrimary, opacity: name.trim() ? 1 : 0.5, cursor: name.trim() ? 'pointer' : 'not-allowed' },
            onClick: handleSubmit,
            disabled: !name.trim(),
          }, initial ? '保存' : '创建'),
        ),
      );
    }

    return {
      // Dotted associated key works on DSH 0.1.7–0.3; Cordis 4.3 in DSH 0.4
      // normalizes it to the new `remote:pluginManager` form.
      inject: ['slots', 'remote', 'remote.pluginManager'],
      apply(ctx) {
        activeCtx = ctx;
        ctx.slots.inject('settings.section', () =>
          ctx.slots.register({
            name: 'settings.section',
            id: 'plugin-profiles',
            order: 50,
            label: () => '插件配置集',
          }, PluginProfilesPanel),
        );
      },
    };
  },
});
