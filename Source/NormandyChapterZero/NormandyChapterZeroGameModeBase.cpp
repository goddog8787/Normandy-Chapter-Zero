// Copyright: Original work for TRIPOTHON S1.5 GAME JAM: Chapter Zero.
#include "NormandyChapterZeroGameModeBase.h"

ANormandyChapterZeroGameModeBase::ANormandyChapterZeroGameModeBase()
{
    Objectives = {TEXT("Reach the seawall"), TEXT("Blow the wire"), TEXT("Clear the MG bunker")};
}

void ANormandyChapterZeroGameModeBase::CompleteCurrentObjective()
{
    if (CurrentObjectiveIndex < Objectives.Num() - 1)
    {
        CurrentObjectiveIndex++;
        Suppression = FMath::Max(0.f, Suppression - 40.f);
    }
    else
    {
        // Last objective cleared: Chapter Zero ends, hook for Chapter One.
        CurrentObjectiveIndex = Objectives.Num();
    }
}

void ANormandyChapterZeroGameModeBase::AddSuppression(float Amount)
{
    Suppression = FMath::Clamp(Suppression + Amount, 0.f, 100.f);
}

FString ANormandyChapterZeroGameModeBase::GetCurrentObjective() const
{
    if (CurrentObjectiveIndex >= 0 && CurrentObjectiveIndex < Objectives.Num())
    {
        return Objectives[CurrentObjectiveIndex];
    }
    return TEXT("Chapter Zero complete — see you in Chapter One.");
}
