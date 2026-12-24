import Foundation
import WebKit

/// Serves the studio's files from inside the app, so it works with no connection.
final class BundleFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "wajh"
    static let home = URL(string: "wajh://app/index.html")!
    private static let types = ["html": "text/html", "css": "text/css", "js": "text/javascript", "png": "image/png", "woff2": "font/woff2"]
    private let root = Bundle.main.bundleURL.appendingPathComponent("web", isDirectory: true).standardizedFileURL

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return task.didFailWithError(URLError(.badURL)) }
        let file = root.appendingPathComponent(url.path).standardizedFileURL
        guard file.path.hasPrefix(root.path + "/"), let type = Self.types[file.pathExtension], let data = try? Data(contentsOf: file),
              let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                                             headerFields: ["Content-Type": type.hasPrefix("text") ? type + "; charset=utf-8" : type,
                                                            "Content-Length": String(data.count)])
        else { return task.didFailWithError(URLError(.fileDoesNotExist)) }
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}   // files are sent in one go, so there is nothing to stop
}
