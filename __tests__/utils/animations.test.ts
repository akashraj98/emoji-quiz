import {
  ANIMATION_CONFIGS,
  ANIMATION_DURATIONS,
  ANIMATION_PRESETS,
  createSpringConfig,
  createStaggerDelay,
  createTimingConfig,
  getAccessibleAnimationConfig,
  getAccessibleDuration,
  shouldDisableAnimations,
} from '../../utils/animations';

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => ({
  Easing: {
    inOut: jest.fn(() => ({ __brand: 'Easing' })),
    out: jest.fn(() => ({ __brand: 'Easing' })),
    in: jest.fn(() => ({ __brand: 'Easing' })),
    quad: { __brand: 'Easing' },
    bounce: { __brand: 'Easing' },
    elastic: jest.fn(() => ({ __brand: 'Easing' })),
    bezier: jest.fn(() => ({ __brand: 'Easing' })),
  },
}));

// Mock accessibility utilities
jest.mock('../../utils/accessibility', () => ({
  isReducedMotionPreferred: jest.fn(),
}));

const mockIsReducedMotionPreferred = require('../../utils/accessibility').isReducedMotionPreferred;

describe('Animation Utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('ANIMATION_DURATIONS', () => {
    it('should have consistent duration values', () => {
      expect(ANIMATION_DURATIONS.fast).toBeLessThan(ANIMATION_DURATIONS.normal);
      expect(ANIMATION_DURATIONS.normal).toBeLessThan(ANIMATION_DURATIONS.slow);
      expect(ANIMATION_DURATIONS.slow).toBeLessThan(ANIMATION_DURATIONS.extra_slow);
    });
  });

  describe('ANIMATION_CONFIGS', () => {
    it('should have valid configuration objects', () => {
      Object.values(ANIMATION_CONFIGS).forEach(config => {
        expect(config).toHaveProperty('duration');
        expect(config).toHaveProperty('easing');
        expect(typeof config.duration).toBe('number');
        expect(config.duration).toBeGreaterThan(0);
      });
    });
  });

  describe('ANIMATION_PRESETS', () => {
    it('should have valid preset objects', () => {
      Object.values(ANIMATION_PRESETS).forEach(preset => {
        expect(preset).toHaveProperty('from');
        expect(preset).toHaveProperty('to');
        expect(preset).toHaveProperty('config');
      });
    });
  });

  describe('getAccessibleDuration', () => {
    it('should return original duration when reduced motion is disabled', async () => {
      mockIsReducedMotionPreferred.mockResolvedValue(false);
      
      const duration = await getAccessibleDuration(300);
      
      expect(duration).toBe(300);
    });

    it('should reduce duration when reduced motion is enabled', async () => {
      mockIsReducedMotionPreferred.mockResolvedValue(true);
      
      const duration = await getAccessibleDuration(300);
      
      expect(duration).toBeLessThan(300);
      expect(duration).toBeLessThanOrEqual(150);
    });

    it('should cap reduced duration at 150ms', async () => {
      mockIsReducedMotionPreferred.mockResolvedValue(true);
      
      const duration = await getAccessibleDuration(1000);
      
      expect(duration).toBe(150);
    });
  });

  describe('getAccessibleAnimationConfig', () => {
    it('should return config with adjusted duration for reduced motion', async () => {
      mockIsReducedMotionPreferred.mockResolvedValue(true);
      
      const config = await getAccessibleAnimationConfig('fadeIn');
      
      expect(config.duration).toBeLessThan(ANIMATION_CONFIGS.fadeIn.duration);
      expect(config.easing).toBe(ANIMATION_CONFIGS.fadeIn.easing);
    });

    it('should return original config when reduced motion is disabled', async () => {
      mockIsReducedMotionPreferred.mockResolvedValue(false);
      
      const config = await getAccessibleAnimationConfig('fadeIn');
      
      expect(config.duration).toBe(ANIMATION_CONFIGS.fadeIn.duration);
      expect(config.easing).toBe(ANIMATION_CONFIGS.fadeIn.easing);
    });
  });

  describe('shouldDisableAnimations', () => {
    it('should return true when reduced motion is preferred', async () => {
      mockIsReducedMotionPreferred.mockResolvedValue(true);
      
      const shouldDisable = await shouldDisableAnimations();
      
      expect(shouldDisable).toBe(true);
    });

    it('should return false when reduced motion is not preferred', async () => {
      mockIsReducedMotionPreferred.mockResolvedValue(false);
      
      const shouldDisable = await shouldDisableAnimations();
      
      expect(shouldDisable).toBe(false);
    });
  });

  describe('createTimingConfig', () => {
    it('should create timing config with default easing', () => {
      const config = createTimingConfig(300);
      
      expect(config.duration).toBe(300);
      expect(config.easing).toBeDefined();
    });

    it('should create timing config with custom easing', () => {
      const customEasing = { __brand: 'Easing' } as any;
      const config = createTimingConfig(300, customEasing);
      
      expect(config.duration).toBe(300);
      expect(config.easing).toBe(customEasing);
    });
  });

  describe('createSpringConfig', () => {
    it('should create spring config with default values', () => {
      const config = createSpringConfig();
      
      expect(config.damping).toBe(15);
      expect(config.stiffness).toBe(150);
      expect(config.mass).toBe(1);
    });

    it('should create spring config with custom values', () => {
      const config = createSpringConfig(20, 200, 2);
      
      expect(config.damping).toBe(20);
      expect(config.stiffness).toBe(200);
      expect(config.mass).toBe(2);
    });
  });

  describe('createStaggerDelay', () => {
    it('should calculate stagger delay with default base delay', () => {
      expect(createStaggerDelay(0)).toBe(0);
      expect(createStaggerDelay(1)).toBe(50);
      expect(createStaggerDelay(2)).toBe(100);
    });

    it('should calculate stagger delay with custom base delay', () => {
      expect(createStaggerDelay(0, 100)).toBe(0);
      expect(createStaggerDelay(1, 100)).toBe(100);
      expect(createStaggerDelay(2, 100)).toBe(200);
    });
  });
});