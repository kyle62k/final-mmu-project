import CoreMotion
import Photos
import UIKit
import WebKit

/// Shows the card studio (the files in the bundle's "web" folder) and gives it the phone's own features.
final class StudioViewController: UIViewController {
    private let vault = Vault()
    private let motion = CMMotionManager()
    private let tick = UISelectionFeedbackGenerator()
    private let done = UINotificationFeedbackGenerator()
    private let slam = UIImpactFeedbackGenerator(style: .heavy)
    private var restPitch: Double?
    private var lightBar = false

    private lazy var web: WKWebView = {
        let configuration = WKWebViewConfiguration()
        configuration.setURLSchemeHandler(BundleFiles(), forURLScheme: BundleFiles.scheme)
        configuration.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "wajh")
        let view = WKWebView(frame: .zero, configuration: configuration)
        view.navigationDelegate = self
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.isOpaque = false
        view.backgroundColor = .systemBackground
        #if DEBUG
        if #available(iOS 16.4, *) { view.isInspectable = true }
        #endif
        return view
    }()

    override var preferredStatusBarStyle: UIStatusBarStyle { lightBar ? .lightContent : .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
        web.frame = view.bounds
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(web)
        load()
    }

    /// Hands the saved wallet to the page before its scripts run, then opens it.
    private func load() {
        let scripts = web.configuration.userContentController
        scripts.removeAllUserScripts()
        scripts.addUserScript(WKUserScript(source: "window.wajhBoot = \(vault.bootJSON());",
                                           injectionTime: .atDocumentStart, forMainFrameOnly: true))
        web.load(URLRequest(url: BundleFiles.home))
    }

    // MARK: Tilt

    func startTilt() {
        guard motion.isDeviceMotionAvailable, !motion.isDeviceMotionActive, !UIAccessibility.isReduceMotionEnabled else { return }
        restPitch = nil
        motion.deviceMotionUpdateInterval = 1.0 / 30.0
        motion.startDeviceMotionUpdates(to: .main) { [weak self] data, _ in
            guard let self, let attitude = data?.attitude else { return }
            // The resting angle follows the hand slowly, so the card settles however the phone is held.
            let rest = self.restPitch ?? attitude.pitch
            self.restPitch = rest + (attitude.pitch - rest) * 0.02
            let across = Self.unit(0.5 + attitude.roll / 1.2)
            let down = Self.unit(0.5 + (attitude.pitch - rest) / 1.0)
            self.web.evaluateJavaScript("window.wajhTilt && wajhTilt(\(across), \(down))", completionHandler: nil)
        }
    }

    func stopTilt() { motion.stopDeviceMotionUpdates() }

    private static func unit(_ value: Double) -> Double { min(1, max(0, value)) }

    // MARK: Photos and sharing

    /// Adds the PNG to Photos as it is. Returns "saved" or "denied".
    private nonisolated static func addToPhotos(_ png: Data) async throws -> String {
        let status = await PHPhotoLibrary.requestAuthorization(for: .addOnly)
        guard status == .authorized || status == .limited else { return "denied" }
        try await PHPhotoLibrary.shared().performChanges {
            PHAssetCreationRequest.forAsset().addResource(with: .photo, data: png, options: nil)
        }
        return "saved"
    }

    private func share(_ png: Data, name: String) throws {
        let file = FileManager.default.temporaryDirectory.appendingPathComponent((name as NSString).lastPathComponent)
        try png.write(to: file, options: .atomic)
        let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
        sheet.popoverPresentationController?.sourceView = view
        sheet.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        present(sheet, animated: true)
    }

    private func paintBar(_ hex: String, light: Bool) {
        if let color = UIColor(hex: hex) { web.underPageBackgroundColor = color }
        lightBar = light
        setNeedsStatusBarAppearanceUpdate()
    }
}

// MARK: Messages from the page

extension StudioViewController: WKScriptMessageHandlerWithReply {
    func userContentController(_ controller: WKUserContentController,
                               didReceive message: WKScriptMessage) async -> (Any?, String?) {
        guard message.frameInfo.isMainFrame, let body = message.body as? [String: Any], let action = body["do"] as? String else {
            return (nil, "bad message")
        }
        do {
            switch action {
            case "set":
                guard let key = body["k"] as? String, let json = body["v"] as? String else { return (nil, "bad message") }
                try vault.save(json, for: key)
            case "buzz":
                switch body["k"] as? String {
                case "done": done.notificationOccurred(.success)
                case "slam": slam.impactOccurred()
                default: tick.selectionChanged()
                }
            case "bar":
                paintBar(body["c"] as? String ?? "", light: body["light"] as? Bool ?? false)
            case "photo", "share":
                guard let text = body["data"] as? String, let png = Data(base64Encoded: text) else { return (nil, "bad image") }
                if action == "photo" { return (try await Self.addToPhotos(png), nil) }
                try share(png, name: body["name"] as? String ?? "talon-card.png")
            default:
                return (nil, "unknown action")
            }
            return ("ok", nil)
        } catch {
            return (nil, error.localizedDescription)
        }
    }
}

// MARK: Navigation

extension StudioViewController: WKNavigationDelegate {
    /// The studio stays in the app; any other link opens in Safari.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction) async -> WKNavigationActionPolicy {
        guard let url = action.request.url else { return .cancel }
        if url.scheme == BundleFiles.scheme { return .allow }
        if url.scheme == "https", action.navigationType == .linkActivated { _ = await UIApplication.shared.open(url) }
        return .cancel
    }

    /// iOS can stop the page to free memory. Reopen it with what was saved last.
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { load() }
}

private extension UIColor {
    convenience init?(hex: String) {
        guard hex.count == 7, hex.hasPrefix("#"), let value = Int(hex.dropFirst(), radix: 16) else { return nil }
        self.init(red: CGFloat(value >> 16 & 255) / 255, green: CGFloat(value >> 8 & 255) / 255,
                  blue: CGFloat(value & 255) / 255, alpha: 1)
    }
}
