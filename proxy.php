<?php
/**
 * 服务端代理：PHP 版本，用于 IIS 未安装 ASP.NET 时的备用方案
 * 用法：proxy.php?url={encodeURIComponent(目标URL)}
 */
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Range, Content-Type, Accept');
header('Access-Control-Expose-Headers: Content-Length, Content-Range, Accept-Ranges, Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// 获取目标 URL
$target = isset($_GET['url']) ? $_GET['url'] : '';

// 尝试从 PATH_INFO 获取（兼容 /proxy/xxx 格式）
if (empty($target)) {
    $pathInfo = isset($_SERVER['PATH_INFO']) ? $_SERVER['PATH_INFO'] : '';
    $requestUri = $_SERVER['REQUEST_URI'] ?? '';
    $proxyPos = strpos($requestUri, '/proxy/');
    if ($proxyPos !== false) {
        $encoded = substr($requestUri, $proxyPos + 7);
        $qmark = strpos($encoded, '?');
        if ($qmark !== false) $encoded = substr($encoded, 0, $qmark);
        $target = urldecode($encoded);
    }
}

if (empty($target) || !preg_match('/^https?:\/\//', $target)) {
    http_response_code(400);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'invalid target']);
    exit;
}

// 对 URL 中的非 ASCII 字符（如中文）进行百分号编码，避免 cURL 无法处理
$target = preg_replace_callback('/[^\x21-\x7e]/', function($match) {
    return rawurlencode($match[0]);
}, $target);

// 初始化 cURL
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $target);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
curl_setopt($ch, CURLOPT_MAXREDIRS, 5);
curl_setopt($ch, CURLOPT_TIMEOUT, 15);
curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 10);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);

// 设置请求头
$headers = [
    'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
    'Accept: application/json, text/plain, */*',
];

// 豆瓣 API 需要特殊请求头
if (strpos($target, 'douban.com') !== false) {
    $headers[] = 'Referer: https://movie.douban.com/';
    $headers[] = 'Accept-Language: zh-CN,zh;q=0.9,en;q=0.8';
    $headers[] = 'Sec-Fetch-Dest: empty';
    $headers[] = 'Sec-Fetch-Mode: cors';
    $headers[] = 'Sec-Fetch-Site: same-site';
    // 生成随机 bid cookie
    $bid = substr(str_shuffle('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'), 0, 16);
    $headers[] = 'Cookie: bid=' . $bid;
}

// 转发 Range 请求头
if (isset($_SERVER['HTTP_RANGE'])) {
    $headers[] = 'Range: ' . $_SERVER['HTTP_RANGE'];
}

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);

// 执行请求
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$contentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE);

if (curl_errno($ch)) {
    http_response_code(502);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'upstream failed', 'detail' => curl_error($ch)]);
    curl_close($ch);
    exit;
}

curl_close($ch);

// 返回响应
http_response_code($httpCode);
header('Content-Type: ' . ($contentType ?: 'application/octet-stream'));
echo $response;
