<?php
/**
 * 豆瓣 API 专用代理（带缓存）
 * 用法：douban_api.php?type=movie&tag=热门&page_limit=16&page_start=0
 * 
 * 缓存策略：成功响应缓存 1 小时，减少对豆瓣服务器的请求频率
 * 容错策略：如果豆瓣不可达，返回上次缓存数据（如有）
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ===== 参数获取 =====
$type       = isset($_GET['type']) ? $_GET['type'] : 'movie';
$tag        = isset($_GET['tag']) ? $_GET['tag'] : '热门';
$pageLimit  = isset($_GET['page_limit']) ? intval($_GET['page_limit']) : 16;
$pageStart  = isset($_GET['page_start']) ? intval($_GET['page_start']) : 0;

// 标签页 URL（搜索标签）
if (isset($_GET['action']) && $_GET['action'] === 'search_tags') {
    $targetUrl = "https://movie.douban.com/j/search_tags?type=" . urlencode($type);
} else {
    $targetUrl = "https://movie.douban.com/j/search_subjects?"
        . "type=" . urlencode($type)
        . "&tag=" . urlencode($tag)
        . "&sort=recommend"
        . "&page_limit=" . $pageLimit
        . "&page_start=" . $pageStart;
}

// ===== 缓存目录 =====
$cacheDir = __DIR__ . '/douban_cache';
if (!is_dir($cacheDir)) {
    @mkdir($cacheDir, 0755, true);
}

// 缓存键：基于请求参数的 MD5
$cacheKey = md5($targetUrl);
$cacheFile = $cacheDir . '/' . $cacheKey . '.json';
$cacheTime = 3600; // 缓存 1 小时

// ===== 检查缓存 =====
if (file_exists($cacheFile) && (time() - filemtime($cacheFile) < $cacheTime)) {
    $cached = file_get_contents($cacheFile);
    if ($cached) {
        echo $cached;
        exit;
    }
}

// ===== 请求豆瓣 API =====
function fetchDouban($url) {
    // 生成随机 bid cookie
    $bid = substr(str_shuffle('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'), 0, 16);
    
    $headers = [
        'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
        'Accept: application/json, text/plain, */*',
        'Accept-Language: zh-CN,zh;q=0.9,en;q=0.8',
        'Referer: https://movie.douban.com/',
        'Sec-Fetch-Dest: empty',
        'Sec-Fetch-Mode: cors',
        'Sec-Fetch-Site: same-site',
        'Cookie: bid=' . $bid,
    ];

    // 方式1：cURL
    if (function_exists('curl_init')) {
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
        curl_setopt($ch, CURLOPT_MAXREDIRS, 5);
        curl_setopt($ch, CURLOPT_TIMEOUT, 10);
        curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 8);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $error = curl_error($ch);
        curl_close($ch);
        
        if ($response !== false && $httpCode >= 200 && $httpCode < 300) {
            return ['success' => true, 'data' => $response];
        }
        return ['success' => false, 'error' => "cURL: HTTP $httpCode, $error"];
    }
    
    // 方式2：file_get_contents
    $opts = [
        'http' => [
            'method' => 'GET',
            'header' => implode("\r\n", $headers),
            'timeout' => 10,
        ],
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
        ],
    ];
    $context = stream_context_create($opts);
    $response = @file_get_contents($url, false, $context);
    
    if ($response !== false) {
        return ['success' => true, 'data' => $response];
    }
    return ['success' => false, 'error' => 'file_get_contents 失败'];
}

$result = fetchDouban($targetUrl);

if ($result['success']) {
    // 验证 JSON 格式
    $decoded = json_decode($result['data']);
    if ($decoded !== null) {
        // 写入缓存
        @file_put_contents($cacheFile, $result['data']);
        echo $result['data'];
    } else {
        // JSON 解析失败，尝试返回过期缓存
        if (file_exists($cacheFile)) {
            echo file_get_contents($cacheFile);
        } else {
            http_response_code(502);
            echo json_encode(['error' => 'Invalid JSON from Douban', 'subjects' => []]);
        }
    }
} else {
    // 豆瓣不可达，尝试返回过期缓存
    if (file_exists($cacheFile)) {
        $cached = file_get_contents($cacheFile);
        if ($cached) {
            echo $cached;
            exit;
        }
    }
    
    // 无缓存，返回友好错误（包含调试信息）
    http_response_code(503);
    echo json_encode([
        'error' => 'Douban API unavailable',
        'detail' => $result['error'],
        'subjects' => [],
        'hint' => '豆瓣服务暂时不可达，请稍后重试'
    ]);
}
