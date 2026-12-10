// Copyright: Original work for TRIPOTHON S1.5 GAME JAM: Chapter Zero.
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "NormandyChapterZeroGameModeBase.generated.h"

/**
 * Chapter Zero game mode: 3 clear objectives, 6-8 minutes.
 * 1. Reach the seawall. 2. Blow the wire. 3. Clear the MG bunker.
 * Suppression: when the player is in an MG firing lane, Suppression rises;
 * at 100 the player is pinned and must crawl, smoke, or flank.
 */
UCLASS()
class NORMANDYCHAPTERZERO_API ANormandyChapterZeroGameModeBase : public AGameModeBase
{
    GENERATED_BODY()

public:
    ANormandyChapterZeroGameModeBase();

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Chapter Zero")
    TArray<FString> Objectives;

    UPROPERTY(BlueprintReadOnly, Category = "Chapter Zero")
    int32 CurrentObjectiveIndex = 0;

    UPROPERTY(BlueprintReadOnly, Category = "Chapter Zero")
    float Suppression = 0.f;

    UFUNCTION(BlueprintCallable, Category = "Chapter Zero")
    void CompleteCurrentObjective();

    UFUNCTION(BlueprintCallable, Category = "Chapter Zero")
    void AddSuppression(float Amount);

    UFUNCTION(BlueprintCallable, Category = "Chapter Zero")
    FString GetCurrentObjective() const;
};
