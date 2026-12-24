import Foundation

/// Keeps the wallet, the draft and the language as JSON files on the phone. Nothing is sent anywhere.
final class Vault {
    static let keys = ["cards", "draft", "lang"]
    struct UnknownKey: Error {}
    private let folder: URL

    init(folder: URL? = nil) {
        self.folder = folder ?? FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("Wajh", isDirectory: true)
    }

    func save(_ json: String, for key: String) throws {
        guard Self.keys.contains(key) else { throw UnknownKey() }
        let data = Data(json.utf8)
        _ = try JSONSerialization.jsonObject(with: data, options: .fragmentsAllowed)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        try data.write(to: file(key), options: .atomic)
    }

    /// One JSON object with everything saved. A file that is missing or damaged is left out.
    func bootJSON() -> String {
        let parts = Self.keys.compactMap { key -> String? in
            guard let data = try? Data(contentsOf: file(key)),
                  (try? JSONSerialization.jsonObject(with: data, options: .fragmentsAllowed)) != nil,
                  let text = String(data: data, encoding: .utf8) else { return nil }
            return "\"\(key)\":\(text)"
        }
        return "{\(parts.joined(separator: ","))}"
    }

    private func file(_ key: String) -> URL { folder.appendingPathComponent(key + ".json") }
}
