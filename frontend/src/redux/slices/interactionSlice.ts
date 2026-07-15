import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
interface InteractionState {
  id: number;
  hcp_name: string;
  interaction_type: string;
  interaction_date: string;
  topics_discussed: string;
  materials_shared: string;
  sentiment: string;
  outcomes: string;
  follow_up: string;
}

const initialState: InteractionState = {
  id: 0,
  hcp_name: "",
  interaction_type: "",
  interaction_date: "",
  topics_discussed: "",
  materials_shared: "",
  sentiment: "",
  outcomes: "",
  follow_up: "",
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,

  reducers: {
    setInteraction(state, action: PayloadAction<InteractionState>) {
      return action.payload;
    },

    clearInteraction() {
      return initialState;
    },
  },
});

export const { setInteraction, clearInteraction } =
  interactionSlice.actions;

export default interactionSlice.reducer;