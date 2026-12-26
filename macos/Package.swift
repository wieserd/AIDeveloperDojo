// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "AIDeveloperDojo",
    platforms: [.macOS(.v13)],
    targets: [
        .executableTarget(
            name: "AIDeveloperDojo",
            path: "Sources/AIDeveloperDojo"
        )
    ]
)
