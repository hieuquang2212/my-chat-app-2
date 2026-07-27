import { ThemeProvider } from "styled-components"
import { DarkTheme, LightTheme } from "../utils/themes"
import type { SelectableTheme } from "../utils/types"
import { useSelector } from "react-redux"
import type { RootState } from "../store"
import { LayoutPage } from "../utils/styles"
import { Outlet } from "react-router-dom"

export const AppPage = () => {
    const { theme } = useSelector((state: RootState) => state.settings);
    console.log('App theme :', theme);
    const storageTheme = localStorage.getItem("theme") as  SelectableTheme;
    console.log('Storage theme :', storageTheme);

    const defaultTheme = theme === 'dark' ? DarkTheme : LightTheme;

    console.log('Default theme :', defaultTheme)

    return (
        <ThemeProvider theme={
            storageTheme ? storageTheme === 'dark' ? DarkTheme : LightTheme
             : defaultTheme
        }>
            <LayoutPage>
                <Outlet/>
            </LayoutPage>
        </ThemeProvider>
    )
}