import { create } from 'zustand';

export type AggressionTier = 'conservative' | 'average' | 'aggressive';

export interface ConfigurationState {
  // Overarching Topology
  drive_motor_count: 2 | 4;
  is_split_circuit: boolean;
  aggression_profile: AggressionTier;

  // The Component Ledger 
  drive_motor_id: string;
  drive_esc_id: string;
  weapon_motor_id: string;
  weapon_esc_id: string;

  // The Power Bus
  primary_battery_id: string;
  weapon_battery_id: string;

  // The Mutation Gatekeepers (Actions/Setters)
  set_drive_motor_count: (count: 2 | 4) => void;
  toggle_split_circuit: (is_split: boolean) => void;
  set_aggression_profile: (tier: AggressionTier) => void;

  set_drive_motor_id: (id: string) => void;
  set_drive_esc_id: (id: string) => void;
  set_weapon_motor_id: (id: string) => void;
  set_weapon_esc_id: (id: string) => void;

  set_primary_battery_id: (id: string) => void;
  set_weapon_battery_id: (id: string) => void;
}

export const useConfigStore = create<ConfigurationState>((set) => ({
  // Initialization Rules (Strict Defaults)
  drive_motor_count: 2,
  is_split_circuit: false,
  aggression_profile: 'average',

  drive_motor_id: 'unselected',
  drive_esc_id: 'unselected',
  weapon_motor_id: 'unselected',
  weapon_esc_id: 'unselected',

  primary_battery_id: 'unselected',
  weapon_battery_id: 'unselected',

  // Actions
  set_drive_motor_count: (count) => set({ drive_motor_count: count }),

  // V3: FIXED RUTHLESS SETTER
  // CRITICAL DESTRUCTIVE SETTER
  // Automatically and ruthlessly overwrites BOTH batteries to "unselected" when circuit topology changes.
  toggle_split_circuit: (is_split) => set({
    is_split_circuit: is_split,
    primary_battery_id: 'unselected',
    weapon_battery_id: 'unselected'
  }),

  set_aggression_profile: (tier) => set({ aggression_profile: tier }),

  set_drive_motor_id: (id) => set({ drive_motor_id: id }),
  set_drive_esc_id: (id) => set({ drive_esc_id: id }),
  set_weapon_motor_id: (id) => set({ weapon_motor_id: id }),
  set_weapon_esc_id: (id) => set({ weapon_esc_id: id }),

  set_primary_battery_id: (id) => set({ primary_battery_id: id }),
  set_weapon_battery_id: (id) => set({ weapon_battery_id: id }),
}));
