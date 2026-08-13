<%@ WebHandler Language="C#" Class="VodProxy" %>
// 服务端代理：IIS 原生 .ashx 处理器，转发采集站 API 请求，解决浏览器跨域限制
// 用法：/proxy/{encodeURIComponent(目标URL)}  或  /proxy/?url={目标URL}  或  proxy.ashx?url={encodeURIComponent(目标URL)}
using System;
using System.IO;
using System.Net;
using System.Web;

public class VodProxy : IHttpHandler {
    public bool IsReusable { get { return true; } }

    public void ProcessRequest(HttpContext context) {
        context.Response.AddHeader("Access-Control-Allow-Origin", "*");
        context.Response.AddHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
        context.Response.AddHeader("Access-Control-Allow-Headers", "Range, Content-Type, Accept");
        context.Response.AddHeader("Access-Control-Expose-Headers", "Content-Length, Content-Range, Accept-Ranges, Content-Type");
        if (context.Request.HttpMethod == "OPTIONS") { context.Response.StatusCode = 204; return; }

        string target = null;
        string raw = context.Request.RawUrl;

        // 分离路径和查询字符串，避免代理鉴权参数（auth、t）被误包含在目标 URL 中
        int queryStart = raw.IndexOf('?');
        string pathPart = queryStart >= 0 ? raw.Substring(0, queryStart) : raw;

        // 方式1：路径模式 /proxy/{encodedUrl}
        int idx = pathPart.IndexOf("/proxy/", StringComparison.OrdinalIgnoreCase);
        if (idx >= 0 && pathPart.Length > idx + 7) {
            target = context.Server.UrlDecode(pathPart.Substring(idx + 7));
        }
        // 方式2：查询参数模式 proxy.ashx?url={encodedUrl}
        if (string.IsNullOrEmpty(target)) target = context.Request.QueryString["url"];
        if (string.IsNullOrEmpty(target) || !(target.StartsWith("http://") || target.StartsWith("https://"))) {
            context.Response.StatusCode = 400;
            context.Response.ContentType = "application/json; charset=utf-8";
            context.Response.Write("{\"error\":\"invalid target\"}");
            return;
        }

        try {
            HttpWebRequest req = (HttpWebRequest)WebRequest.Create(target);
            req.Timeout = 15000;
            req.ReadWriteTimeout = 30000;
            req.UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36";
            req.Accept = "application/json, text/plain, */*";

            // 豆瓣 API 需要特殊请求头，否则会拒绝请求
            if (target.Contains("douban.com")) {
                req.Referer = "https://movie.douban.com/";
                req.Headers.Add("Accept-Language", "zh-CN,zh;q=0.9,en;q=0.8");
                req.Headers.Add("Sec-Fetch-Dest", "empty");
                req.Headers.Add("Sec-Fetch-Mode", "cors");
                req.Headers.Add("Sec-Fetch-Site", "same-site");
                // 生成随机 bid cookie（豆瓣用此标识访客）
                string bid = GenerateBid();
                req.Headers.Add("Cookie", "bid=" + bid);
            }

            // 转发 Range 请求头（支持视频分段加载和拖拽跳转）
            string rangeHeader = context.Request.Headers["Range"];
            if (!string.IsNullOrEmpty(rangeHeader)) {
                req.AddRange(rangeHeader.Replace("bytes=", ""));
            }
            using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
            using (Stream upstream = resp.GetResponseStream()) {
                context.Response.StatusCode = (int)resp.StatusCode;
                context.Response.ContentType = string.IsNullOrEmpty(resp.ContentType)
                    ? "application/octet-stream" : resp.ContentType;
                // 转发分段内容相关响应头
                if (resp.Headers["Content-Range"] != null)
                    context.Response.AddHeader("Content-Range", resp.Headers["Content-Range"]);
                if (resp.Headers["Accept-Ranges"] != null)
                    context.Response.AddHeader("Accept-Ranges", resp.Headers["Accept-Ranges"]);
                if (resp.Headers["Content-Length"] != null)
                    context.Response.AddHeader("Content-Length", resp.Headers["Content-Length"]);
                upstream.CopyTo(context.Response.OutputStream);
            }
        } catch (WebException ex) {
            context.Response.StatusCode = 502;
            context.Response.ContentType = "application/json; charset=utf-8";
            string errDetail = ex.Message != null ? ex.Message.Replace("\"", "'") : "unknown";
            context.Response.Write("{\"error\":\"upstream failed\",\"detail\":\"" + errDetail + "\"}");
        } catch (Exception ex) {
            context.Response.StatusCode = 500;
            context.Response.ContentType = "application/json; charset=utf-8";
            string errDetail = ex.Message != null ? ex.Message.Replace("\"", "'") : "unknown";
            context.Response.Write("{\"error\":\"proxy error\",\"detail\":\"" + errDetail + "\"}");
        }
    }

    // 生成豆瓣 bid cookie（16位随机字符串）
    private string GenerateBid() {
        const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        char[] buffer = new char[16];
        Random rnd = new Random();
        for (int i = 0; i < 16; i++) {
            buffer[i] = chars[rnd.Next(chars.Length)];
        }
        return new string(buffer);
    }
}
