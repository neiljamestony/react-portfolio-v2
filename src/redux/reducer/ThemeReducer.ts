import { createSlice } from "@reduxjs/toolkit";
interface Theme {
    theme: "light" | "dark"
}

const getStoredTheme = (): Theme["theme"] => {
    if (typeof window === "undefined") return "light"

    try {
        return window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light"
    } catch {
        return "light"
    }
}

const initialState: Theme = {
    theme: getStoredTheme(),
}

const themeSlice = createSlice({
    name: 'authSlice',
    initialState,
    reducers: {
        setTheme: (state, action) => {
            state.theme = action.payload
        },
    }
});

export const { setTheme } = themeSlice.actions;

export default themeSlice.reducer;
