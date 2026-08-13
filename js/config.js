// 全局常量配置
const PROXY_URL = 'proxy.php?url=';    // PHP 代理优先（服务器已安装 PHP7.4），proxy.ashx 作为备用
// const HOPLAYER_URL = 'https://hoplayer.com/index.html';
const SEARCH_HISTORY_KEY = 'videoSearchHistory';
const MAX_HISTORY_ITEMS = 5;

// 密码保护配置
// 注意：PASSWORD 环境变量是必需的，所有部署都必须设置密码以确保安全
const PASSWORD_CONFIG = {
    localStorageKey: 'passwordVerified',  // 存储验证状态的键名
    verificationTTL: 90 * 24 * 60 * 60 * 1000  // 验证有效期（90天，约3个月）
};

// 网站信息配置
const SITE_CONFIG = {
    name: '星闻百视通',
    url: 'https://libretv.is-an.org',
    description: '免费在线视频搜索与观看平台',
    logo: 'image/logo.png',
    version: '1.0.3'
};

// API站点配置
const API_SITES = {
    // ===== 采集站资源 =====
    lzm3u8: { api: 'http://cj.lziapi.com/api.php/provide/vod/from/lzm3u8', name: '量子资源' },
    ttzy: { api: 'http://vipmv.cc/api.php/provide/vod', name: '天堂资源' },
    tangrenjie: { api: 'http://tangrenjie.tv/api.php/provide/vod', name: '唐人街' },
    wolong: { api: 'http://collect.wolongzyw.com/api.php/provide/vod', name: '卧龙资源' },
    tangrenjiexm: { api: 'http://tangrenjie.tv/api.php/provide/vod/at/xm', name: '唐人街XM' },
    shandian: { api: 'http://sdzyapi.com/api.php/provide/vod/from/sdm3u8', name: '闪电资源' },
    jinying: { api: 'http://jyzyapi.com/provide/vod/from/jinyingm3u8', name: '金鹰资源' },
    guangsu: { api: 'http://api.guangsuapi.com/api.php/provide/vod/from/gsm3u8', name: '光速资源' },
    feisuzy: { api: 'http://feisuzy.com/api.php/provide/vod', name: '飞速资源' },
    baiduzy: { api: 'http://api.apibdzy.com/api.php/provide/vod', name: '百度资源' },
    piaohua: { api: 'http://www.zzrhgg.com/api.php/provide/vod', name: '飘花电影' },
    // ===== 点播资源 =====
    zy360: { api: 'https://360zy.com/api.php/provide/vod/', name: '360点播' },
    huawei8: { api: 'https://hw8.live/api.php/provide/vod/', name: '华为吧点播' },
    niuniu: { api: 'https://api.niuniuzy.me/api.php/provide/vod/', name: '牛牛点播' },
    yaya: { api: 'https://cj.yayazy.net/api.php/provide/vod/', name: '丫丫点播' },
    haohua: { api: 'https://hhzyapi.com/api.php/provide/vod', name: '豪华点播' },
    jisu: { api: 'https://jszyapi.com/api.php/provide/vod', name: '极速点播' },
    suoni: { api: 'https://suoniapi.com/api.php/provide/vod/', name: '索尼点播' },
    feifan: { api: 'http://cj.ffzyapi.com/api.php/provide/vod/', name: '非凡点播' },
    liangzidianbo: { api: 'https://cj.lziapi.com/api.php/provide/vod/', name: '量子点播' },
    baofeng: { api: 'https://bfzyapi.com/api.php/provide/vod/', name: '暴风波点' },
    shandianDb: { api: 'http://sdzyapi.com/api.php/provide/vod/', name: '闪电点播' },
    wolongDb: { api: 'https://collect.wolongzyw.com/api.php/provide/vod/', name: '卧龙点播' },
    huya: { api: 'https://www.huyaapi.com/api.php/provide/vod/', name: '虎牙点播' },
    baiduDb: { api: 'https://api.apibdzy.com/api.php/provide/vod/', name: '百度点播' },
    piaoling: { api: 'https://p2100.net/api.php/provide/vod/', name: '飘零点播' },
    wujin: { api: 'https://api.wujinapi.com/api.php/provide/vod/', name: '无尽点播' },
    subo: { api: 'https://subocaiji.com/api.php/provide/vod/', name: '速博点播' },
    huohu: { api: 'https://hhzyapi.com/api.php/provide/vod', name: '火狐点播' },
    xinlang: { api: 'https://api.xinlangapi.com/xinlangapi.php/provide/vod/', name: '新浪点播' },
    // ===== 附件文档API清单 - 内置第三方视频源 =====
    heimuer: { api: 'https://json.heimuer.xyz/api.php/provide/vod', name: '黑木耳' },
    dyttzy: { api: 'http://caiji.dyttzyapi.com/api.php/provide/vod', name: '电影天堂资源' },
    ruyi: { api: 'https://cj.rycjapi.com/api.php/provide/vod', name: '如意资源' },
    bfzy: { api: 'https://bfzyapi.com/api.php/provide/vod', name: '暴风资源' },
    tyyszy: { api: 'https://tyyszy.com/api.php/provide/vod', name: '天涯资源' },
    ffzy: { api: 'http://ffzy5.tv/api.php/provide/vod', name: '非凡影视' },
    iqiyi: { api: 'https://www.iqiyizyapi.com/api.php/provide/vod', name: 'iqiyi资源' },
    hwba: { api: 'https://cjhwba.com/api.php/provide/vod', name: '华为吧资源' },
    dbzy: { api: 'https://dbzy.tv/api.php/provide/vod', name: '豆瓣资源' },
    mozhua: { api: 'https://mozhuazy.com/api.php/provide/vod', name: '魔爪资源' },
    mdzy: { api: 'https://www.mdzyapi.com/api.php/provide/vod', name: '魔都资源' },
    zuid: { api: 'https://api.zuidapi.com/api.php/provide/vod', name: '最大资源' },
    yinghua: { api: 'https://m3u8.apiyhzy.com/api.php/provide/vod', name: '樱花资源' },
    baidu: { api: 'https://api.apibdzy.com/api.php/provide/vod', name: '百度云资源' },
    wwzy: { api: 'https://wwzy.tv/api.php/provide/vod', name: '旺旺短剧' },
    ikun: { api: 'https://ikunzyapi.com/api.php/provide/vod', name: 'iKun资源' }
    //ARCHIVE https://telegra.ph/APIs-08-12
};

// 定义合并方法
function extendAPISites(newSites) {
    Object.assign(API_SITES, newSites);
}

// 暴露到全局
window.API_SITES = API_SITES;
window.extendAPISites = extendAPISites;


// 添加聚合搜索的配置选项
const AGGREGATED_SEARCH_CONFIG = {
    enabled: true,             // 是否启用聚合搜索
    timeout: 8000,            // 单个源超时时间（毫秒）
    maxResults: 10000,          // 最大结果数量
    parallelRequests: true,   // 是否并行请求所有源
    showSourceBadges: true    // 是否显示来源徽章
};

// 全局请求函数：优先走自有代理，失败后直连，最后走公共跨域中继
// 适配无代理后端的环境（如纯静态部署），保证采集站API始终有可用请求路径
async function fetchWithFallback(targetUrl, options = {}) {
    // 自有代理列表：先试 PHP (proxy.php)，再试 ASP.NET (proxy.ashx)
    const selfProxies = ['proxy.php?url=', 'proxy.ashx?url='];

    for (const proxyBase of selfProxies) {
        try {
            let proxied = proxyBase + encodeURIComponent(targetUrl);
            if (window.ProxyAuth && window.ProxyAuth.addAuthToProxyUrl) {
                proxied = await window.ProxyAuth.addAuthToProxyUrl(proxied);
            }
            // 给每个自有代理 8 秒超时
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);
            const resp = await fetch(proxied, { ...options, signal: controller.signal });
            clearTimeout(timeoutId);
            if (resp.ok) return resp;
        } catch (e) { /* 该代理不可用，尝试下一级 */ }
    }

    // 直连（目标采集站允许跨域时可用）
    try {
        const resp = await fetch(targetUrl, options);
        if (resp.ok) return resp;
    } catch (e) { /* 跨域受限或连接失败，尝试下一级 */ }

    // 公共跨域中继（多个备选，提高成功率）
    const relays = [
        u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
        u => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
        u => 'https://api.codetabs.com/v1/proxy/?quest=' + encodeURIComponent(u),
        u => 'https://thingproxy.freeboard.io/fetch/' + u
    ];
    for (const wrap of relays) {
        try {
            // 公共代理不传自定义 headers，避免 CORS 预检失败；每个代理 8 秒超时
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);
            const resp = await fetch(wrap(targetUrl), { signal: controller.signal });
            clearTimeout(timeoutId);
            if (resp.ok) return resp;
        } catch (e) { continue; }
    }
    throw new Error('所有请求路径均失败: ' + targetUrl);
}
window.fetchWithFallback = fetchWithFallback;

// 抽象API请求配置
const API_CONFIG = {
    search: {
        // 只拼接参数部分，不再包含 /api.php/provide/vod/
        path: '?ac=videolist&wd=',
        pagePath: '?ac=videolist&wd={query}&pg={page}',
        maxPages: 5, // 最大获取页数（控制并发请求量）
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
            'Accept': 'application/json'
        }
    },
    detail: {
        // 只拼接参数部分，使用 ac=detail 获取包含 vod_play_url 的完整详情
        path: '?ac=detail&ids=',
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
            'Accept': 'application/json'
        }
    }
};

// 优化后的正则表达式模式
const M3U8_PATTERN = /\$https?:\/\/[^"'\s]+?\.m3u8/g;

// 添加自定义播放器URL
const CUSTOM_PLAYER_URL = 'player.html'; // 使用相对路径引用本地player.html

// 增加视频播放相关配置
const PLAYER_CONFIG = {
    autoplay: true,
    allowFullscreen: true,
    width: '100%',
    height: '600',
    timeout: 15000,  // 播放器加载超时时间
    filterAds: true,  // 是否启用广告过滤
    autoPlayNext: true,  // 默认启用自动连播功能
    adFilteringEnabled: true, // 默认开启分片广告过滤
    adFilteringStorage: 'adFilteringEnabled' // 存储广告过滤设置的键名
};

// 增加错误信息本地化
const ERROR_MESSAGES = {
    NETWORK_ERROR: '网络连接错误，请检查网络设置',
    TIMEOUT_ERROR: '请求超时，服务器响应时间过长',
    API_ERROR: 'API接口返回错误，请尝试更换数据源',
    PLAYER_ERROR: '播放器加载失败，请尝试其他视频源',
    UNKNOWN_ERROR: '发生未知错误，请刷新页面重试'
};

// 添加进一步安全设置
const SECURITY_CONFIG = {
    enableXSSProtection: true,  // 是否启用XSS保护
    sanitizeUrls: true,         // 是否清理URL
    maxQueryLength: 100,        // 最大搜索长度
    // allowedApiDomains 不再需要，因为所有请求都通过内部代理
};

// 添加多个自定义API源的配置
const CUSTOM_API_CONFIG = {
    separator: ',',           // 分隔符
    maxSources: 5,            // 最大允许的自定义源数量
    testTimeout: 5000,        // 测试超时时间(毫秒)
    namePrefix: 'Custom-',    // 自定义源名称前缀
    validateUrl: true,        // 验证URL格式
    cacheResults: true,       // 缓存测试结果
    cacheExpiry: 5184000000,  // 缓存过期时间(2个月)
    adultPropName: 'isAdult' // 用于标记成人内容的属性名
};

// 隐藏内置黄色采集站API的变量（成人源已随清理删除，隐藏空分组）
const HIDE_BUILTIN_ADULT_APIS = true;
