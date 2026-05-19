import type { RoutineRule } from '../types'

export const routineRules: RoutineRule[] = [
  {
    problemArea: 'hips',
    exerciseIds: {
      warmup: ['hip-flexor-rock', 'glute-bridge'],
      main: ['couch-stretch', '90-90-hip-switch', 'deep-squat-hold'],
      activation: ['glute-bridge'],
      cooldown: ['childs-pose'],
    },
  },
  {
    problemArea: 'lower-back',
    exerciseIds: {
      warmup: ['cat-cow', 'pelvic-tilt'],
      main: ['childs-pose', 'dead-bug', 'bird-dog'],
      activation: ['glute-bridge-lb', 'dead-bug'],
      cooldown: ['childs-pose', 'cat-cow'],
    },
  },
  {
    problemArea: 'shoulders',
    exerciseIds: {
      warmup: ['thoracic-rotation', 'wall-slides'],
      main: ['doorway-stretch', 'band-pull-apart', 'thoracic-rotation'],
      activation: ['band-pull-apart', 'wall-slides'],
      cooldown: ['doorway-stretch'],
    },
  },
  {
    problemArea: 'ankles',
    exerciseIds: {
      warmup: ['ankle-circles', 'calf-stretch'],
      main: ['knee-to-wall', 'calf-stretch', 'tibialis-raise'],
      activation: ['tibialis-raise', 'knee-to-wall'],
      cooldown: ['calf-stretch'],
    },
  },
  {
    problemArea: 'hamstrings',
    exerciseIds: {
      warmup: ['hamstring-flossing'],
      main: ['rdl-patterning', 'elephant-walk', 'hamstring-flossing'],
      activation: ['glute-bridge'],
      cooldown: ['childs-pose', 'hamstring-flossing'],
    },
  },
  {
    problemArea: 'knees',
    exerciseIds: {
      warmup: ['vmo-activation', 'ankle-circles'],
      main: ['terminal-knee-extension', 'step-down', 'foam-roll-quads'],
      activation: ['vmo-activation', 'terminal-knee-extension'],
      cooldown: ['foam-roll-quads'],
    },
  },
  {
    problemArea: 'neck',
    exerciseIds: {
      warmup: ['chin-tucks', 'cervical-rotation'],
      main: ['scalene-stretch', 'cervical-rotation', 'chin-tucks'],
      activation: ['chin-tucks', 'thoracic-rotation'],
      cooldown: ['scalene-stretch', 'childs-pose'],
    },
  },
  {
    problemArea: 'full-body',
    exerciseIds: {
      warmup: ['hip-flexor-rock', 'ankle-circles', 'cat-cow'],
      main: ['worlds-greatest-stretch', 'thoracic-windmill', 'standing-hip-cars'],
      activation: ['glute-bridge', 'dead-bug'],
      cooldown: ['downward-dog-flow', 'childs-pose'],
    },
  },
]
