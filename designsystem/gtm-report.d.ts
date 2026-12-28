/** GTM Report: komponenterna är HTML + klasser i bundle.css. bundle.js ger fyra hjälpfunktioner på window.GTMReport. */
export interface DotFigureHandle { rebuild(): void; stop(): void }
/** Ritar en interaktiv prickfigur i en canvas. draw ritar formen i vitt/grått på svart; ljusare = större prick. Prickfärg = temats --dot. */
export declare function dotFigure(canvas: HTMLCanvasElement, draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void): DotFigureHandle;
/** Lägger .in på varje .gtm-chart när den syns (direkt vid reducerad rörelse) och fyller donuts (.fg med data-p). */
export declare function observeCharts(root?: ParentNode): void;
/** Fyller ett .gtm-waf .d-element med n prickar. */
export declare function waffle(el: Element, n: number): void;
/** Bygger kapitelprickar i nav och byter headerns data-theme efter synlig .gtm-ch. */
export declare function chapterNav(nav: Element, header?: Element): void;
declare global { interface Window { GTMReport: { dotFigure: typeof dotFigure; observeCharts: typeof observeCharts; waffle: typeof waffle; chapterNav: typeof chapterNav } } }
