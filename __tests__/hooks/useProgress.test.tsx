import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, renderHook } from "@testing-library/react-hooks";
import React from "react";
import { Category, UserProgress } from "../../data/types";
import {
  ProgressProvider,
  useCategoryProgress,
  useMilestones,
  useProgress,
  useProgressActions,
  useProgressStats,
} from "../../hooks/useProgress";

// Mock AsyncStorage
jest.mock("@react-native-async-storage/async-storage", () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
  removeItem: jest.fn(),
}));

const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

// Mock console.error to avoid noise in tests
const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});

// Wrapper component for testing hooks
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ProgressProvider>{children}</ProgressProvider>
);

const mockProgress: UserProgress = {
  totalScore: 500,
  categoriesCompleted: {
    [Category.MOVIES]: 3,
    [Category.SONGS]: 2,
    [Category.PHRASES]: 1,
  },
  bestScores: {
    [Category.MOVIES]: 200,
    [Category.SONGS]: 150,
    [Category.PHRASES]: 100,
  },
  hintsUsedTotal: 10,
};

describe("useProgress", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterAll(() => {
    consoleSpy.mockRestore();
  });

  it("should initialize with loading state", () => {
    mockAsyncStorage.getItem.mockResolvedValue(null);

    const { result } = renderHook(() => useProgress(), { wrapper });

    expect(result.current.state.isLoading).toBe(true);
    expect(result.current.state.error).toBeNull();
  });

  it("should load progress on mount", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

    const { result } = renderHook(() => useProgress(), { wrapper });

    // Wait for async loading to complete
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(result.current.state.isLoading).toBe(false);
    expect(result.current.state.progress).toEqual(mockProgress);
    expect(result.current.state.error).toBeNull();
  });

  it("should handle loading error gracefully", async () => {
    mockAsyncStorage.getItem.mockRejectedValue(new Error("Storage error"));

    const { result } = renderHook(() => useProgress(), { wrapper });

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(result.current.state.isLoading).toBe(false);
    expect(result.current.state.error).toBeNull(); // loadUserProgress doesn't throw, returns default
    expect(result.current.state.progress.totalScore).toBe(0); // Should have default progress
  });

  it("should update progress", async () => {
    mockAsyncStorage.getItem
      .mockResolvedValueOnce(JSON.stringify(mockProgress))
      .mockResolvedValueOnce(JSON.stringify(mockProgress));
    mockAsyncStorage.setItem.mockResolvedValue();

    const { result } = renderHook(() => useProgress(), { wrapper });

    // Wait for initial load
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    const updatedProgress = {
      ...mockProgress,
      totalScore: 600,
      categoriesCompleted: {
        ...mockProgress.categoriesCompleted,
        [Category.MOVIES]: 4,
      },
      hintsUsedTotal: 12,
    };

    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(updatedProgress));

    await act(async () => {
      await result.current.updateProgress(100, Category.MOVIES, 2);
    });

    expect(result.current.state.progress.totalScore).toBe(600);
    expect(
      result.current.state.progress.categoriesCompleted[Category.MOVIES]
    ).toBe(4);
    expect(result.current.state.progress.hintsUsedTotal).toBe(12);
  });

  it("should handle update progress error", async () => {
    // Initial load succeeds, but update fails when trying to save
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));
    mockAsyncStorage.setItem.mockRejectedValue(new Error("Storage error"));

    const { result } = renderHook(() => useProgress(), { wrapper });

    // Wait for initial load
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    await act(async () => {
      await result.current.updateProgress(100, Category.MOVIES, 2);
    });

    expect(result.current.state.error).toBe("Failed to update progress");
  });

  it("should clear progress", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));
    mockAsyncStorage.removeItem.mockResolvedValue();

    const { result } = renderHook(() => useProgress(), { wrapper });

    // Wait for initial load
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    await act(async () => {
      await result.current.clearProgress();
    });

    expect(result.current.state.progress.totalScore).toBe(0);
    expect(
      result.current.state.progress.categoriesCompleted[Category.MOVIES]
    ).toBe(0);
    expect(result.current.state.isLoading).toBe(false);
  });

  it("should handle clear progress error", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));
    mockAsyncStorage.removeItem.mockRejectedValue(new Error("Storage error"));

    const { result } = renderHook(() => useProgress(), { wrapper });

    // Wait for initial load
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    await act(async () => {
      await result.current.clearProgress();
    });

    expect(result.current.state.error).toBe("Failed to clear progress");
  });

  it("should get progress statistics", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

    const { result } = renderHook(() => useProgress(), { wrapper });

    // Wait for initial load
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    const stats = result.current.getStats();

    expect(stats.totalGamesPlayed).toBe(6);
    expect(stats.averageScore).toBe(83);
    expect(stats.favoriteCategory).toBe(Category.MOVIES);
    expect(stats.totalHintsUsed).toBe(10);
  });

  it("should get category statistics", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

    const { result } = renderHook(() => useProgress(), { wrapper });

    // Wait for initial load
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    const categoryStats = result.current.getCategoryStats(Category.MOVIES);

    expect(categoryStats.gamesPlayed).toBe(3);
    expect(categoryStats.bestScore).toBe(200);
    expect(categoryStats.averageScore).toBe(140);
  });

  it("should get milestones", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

    const { result } = renderHook(() => useProgress(), { wrapper });

    // Wait for initial load
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    const milestones = result.current.getMilestones();

    expect(milestones.allMilestones).toHaveLength(6);
    expect(
      milestones.allMilestones.some(
        (m: any) => m.name === "First Game" && m.achieved
      )
    ).toBe(true);
  });
});

describe("useProgressStats", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return progress statistics with loading state", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

    const { result } = renderHook(() => useProgressStats(), { wrapper });

    expect(result.current.isLoading).toBe(true);

    // Wait for loading to complete
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.totalGamesPlayed).toBe(6);
    expect(result.current.averageScore).toBe(83);
    expect(result.current.favoriteCategory).toBe(Category.MOVIES);
  });
});

describe("useCategoryProgress", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return category-specific progress with loading state", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

    const { result } = renderHook(() => useCategoryProgress(Category.MOVIES), {
      wrapper,
    });

    expect(result.current.isLoading).toBe(true);

    // Wait for loading to complete
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.gamesPlayed).toBe(3);
    expect(result.current.bestScore).toBe(200);
    expect(result.current.averageScore).toBe(140);
  });
});

describe("useMilestones", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return milestones with loading state", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

    const { result } = renderHook(() => useMilestones(), { wrapper });

    expect(result.current.isLoading).toBe(true);

    // Wait for loading to complete
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.allMilestones).toHaveLength(6);
    expect(result.current.newMilestones).toEqual([]);
  });
});

describe("useProgressActions", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should provide progress action functions", async () => {
    mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockProgress));

    const { result } = renderHook(() => useProgressActions(), { wrapper });

    expect(typeof result.current.updateProgress).toBe("function");
    expect(typeof result.current.clearProgress).toBe("function");
    expect(typeof result.current.loadProgress).toBe("function");
  });
});

describe("ProgressProvider", () => {
  it("should throw error when useProgress is used outside provider", () => {
    // Mock console.error to suppress error output during test
    const originalError = console.error;
    console.error = jest.fn();

    try {
      const { result } = renderHook(() => useProgress());

      // If we get here, the hook didn't throw during render
      // Check if there's an error in the result
      expect(result.error).toBeDefined();
      expect((result.error as Error)?.message).toBe(
        "useProgress must be used within a ProgressProvider"
      );
    } catch (error) {
      // If renderHook throws, check the error message
      expect((error as Error).message).toBe(
        "useProgress must be used within a ProgressProvider"
      );
    } finally {
      console.error = originalError;
    }
  });
});
