// Copyright: Original work for TRIPOTHON S1.5 GAME JAM: Chapter Zero.
using UnrealBuildTool;

public class NormandyChapterZeroEditorTarget : TargetRules
{
    public NormandyChapterZeroEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.Latest;
        IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
        ExtraModuleNames.Add("NormandyChapterZero");
    }
}
