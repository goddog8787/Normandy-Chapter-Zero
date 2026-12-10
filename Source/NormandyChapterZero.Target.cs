// Copyright: Original work for TRIPOTHON S1.5 GAME JAM: Chapter Zero.
using UnrealBuildTool;

public class NormandyChapterZeroTarget : TargetRules
{
    public NormandyChapterZeroTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.Latest;
        IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
        ExtraModuleNames.Add("NormandyChapterZero");

        // UE 5.9 Preview 2 (2026-12-10 decision): Wasm + WebGPU web target is back,
        // experimental. Preview 2 allows Blueprint-only projects (no C++ class
        // required) and uses wasm64 with >2 GB heaps, but still needs
        // Emscripten 6.0.10 exactly. Web build uses the mobile renderer:
        // no Nanite, no Lumen, no ray tracing. Keep the web cook small:
        // one beach sector, baked lighting, compressed textures, target <100 MB ZIP.
        if (Target.Platform == UnrealTargetPlatform.Web)
        {
            bUseLoggingInShipping = false;
        }
    }
}
