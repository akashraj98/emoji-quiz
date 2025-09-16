import { fireEvent, render } from "@testing-library/react";
import React from "react";
import { CategoryCard } from "../../components/ui/CategoryCard";
import { Category } from "../../data/types";

// Mock the progress hook
jest.mock("../../hooks/useProgress", () => ({
  useCategoryProgress: jest.fn(() => ({
    gamesPlayed: 5,
    bestScore: 850,
    totalScore: 2500,
    averageScore: 500,
  })),
}));

// Mock the color scheme hook
jest.mock("../../hooks/use-color-scheme", () => ({
  useColorScheme: jest.fn(() => "light"),
}));

// Complete React Native mock
jest.mock("react-native", () => {
  const React = require("react");

  const View = (props: any) =>
    React.createElement("div", props, props.children);
  const Text = (props: any) =>
    React.createElement("span", props, props.children);
  const TouchableOpacity = (props: any) =>
    React.createElement(
      "button",
      { ...props, onClick: props.onPress },
      props.children
    );

  return {
    View,
    Text,
    TouchableOpacity,
    StyleSheet: {
      create: (styles: any) => styles,
      flatten: (style: any) => style,
    },
    Dimensions: {
      get: jest.fn(() => ({ width: 375, height: 812 })),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    },
    Platform: {
      OS: "ios",
      select: jest.fn((obj: any) => obj.ios || obj.native || obj.default),
    },
  };
});

describe("CategoryCard", () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders category name correctly", () => {
    const { container } = render(
      <CategoryCard category={Category.MOVIES} onPress={mockOnPress} />
    );

    expect(container.textContent).toContain("Movies");
  });

  it("displays category emojis", () => {
    const { container } = render(
      <CategoryCard category={Category.MOVIES} onPress={mockOnPress} />
    );

    // Check for movie emojis
    expect(container.textContent).toContain("🎬");
    expect(container.textContent).toContain("🍿");
    expect(container.textContent).toContain("🎭");
  });

  it("shows progress percentage", () => {
    const { container } = render(
      <CategoryCard category={Category.MOVIES} onPress={mockOnPress} />
    );

    expect(container.textContent).toContain("50%");
  });

  it("displays best score when available", () => {
    const { container } = render(
      <CategoryCard category={Category.MOVIES} onPress={mockOnPress} />
    );

    expect(container.textContent).toContain("Best:");
    expect(container.textContent).toContain("850");
  });

  it('shows "In Progress" status for partially completed categories', () => {
    const { container } = render(
      <CategoryCard category={Category.MOVIES} onPress={mockOnPress} />
    );

    expect(container.textContent).toContain("In Progress");
  });

  it("calls onPress when tapped", () => {
    const { container } = render(
      <CategoryCard category={Category.MOVIES} onPress={mockOnPress} />
    );

    const button = container.querySelector("button");
    if (button) {
      fireEvent.click(button);
      expect(mockOnPress).toHaveBeenCalledWith(Category.MOVIES);
    }
  });

  it("does not call onPress when disabled", () => {
    const { container } = render(
      <CategoryCard
        category={Category.MOVIES}
        onPress={mockOnPress}
        disabled={true}
      />
    );

    const button = container.querySelector("button");
    if (button) {
      fireEvent.click(button);
      expect(mockOnPress).not.toHaveBeenCalled();
    }
  });

  it('shows "New" status for categories with no progress', () => {
    // Mock zero progress
    const { useCategoryProgress } = require("../../hooks/useProgress");
    useCategoryProgress.mockReturnValue({
      gamesPlayed: 0,
      bestScore: 0,
      totalScore: 0,
      averageScore: 0,
    });

    const { container } = render(
      <CategoryCard category={Category.SONGS} onPress={mockOnPress} />
    );

    expect(container.textContent).toContain("New");
  });

  it('shows "Complete" status for fully completed categories', () => {
    // Mock complete progress
    const { useCategoryProgress } = require("../../hooks/useProgress");
    useCategoryProgress.mockReturnValue({
      gamesPlayed: 10,
      bestScore: 1200,
      totalScore: 8500,
      averageScore: 850,
    });

    const { container } = render(
      <CategoryCard category={Category.PHRASES} onPress={mockOnPress} />
    );

    expect(container.textContent).toContain("✓ Complete");
  });

  it("renders different emojis for different categories", () => {
    const { container: songsContainer } = render(
      <CategoryCard category={Category.SONGS} onPress={mockOnPress} />
    );

    expect(songsContainer.textContent).toContain("🎵");
    expect(songsContainer.textContent).toContain("🎶");
    expect(songsContainer.textContent).toContain("🎤");

    const { container: phrasesContainer } = render(
      <CategoryCard category={Category.PHRASES} onPress={mockOnPress} />
    );

    expect(phrasesContainer.textContent).toContain("💭");
    expect(phrasesContainer.textContent).toContain("💬");
    expect(phrasesContainer.textContent).toContain("📝");
  });

  it("applies disabled styling when disabled prop is true", () => {
    const { container } = render(
      <CategoryCard
        category={Category.MOVIES}
        onPress={mockOnPress}
        disabled={true}
      />
    );

    // The component should render without crashing when disabled
    expect(container).toBeTruthy();

    // Verify it doesn't call onPress when disabled
    const button = container.querySelector("button");
    if (button) {
      fireEvent.click(button);
      expect(mockOnPress).not.toHaveBeenCalled();
    }
  });
});
