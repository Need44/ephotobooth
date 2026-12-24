import { App } from "./ui/App";
import { ThemeToggle } from './helpers/ThemeChanger';
import './styles/base.css';

const themeBtn = document.querySelector<HTMLButtonElement>("#theme-toggle");
if (themeBtn) new ThemeToggle(themeBtn);
// Starts app
void new App(document.getElementById("app")!).start();