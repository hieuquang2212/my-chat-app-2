import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SelectableTheme } from "../../utils/types";

export interface SettingState {
    theme: SelectableTheme;
}

const initialState: SettingState = {
    theme: 'light'
}

export const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setTheme: (state: SettingState, action: PayloadAction<SelectableTheme>) => {
            state.theme = action.payload;
        }
    }
});

export const { setTheme } = settingsSlice.actions;

export default settingsSlice.reducer;