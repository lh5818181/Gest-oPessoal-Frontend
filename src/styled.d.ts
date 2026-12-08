import 'styled-components';

// Tipagem do tema da aplicação (o objeto `theme` de styles/GlobalStyles),
// para que `theme.colors`, `theme.gradients` e `theme.breakpoints` sejam
// reconhecidos dentro dos styled-components.
declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      primary: string;
      primaryDark: string;
      secondary: string;
      background: string;
      cardBackground: string;
      white: string;
      textLight: string;
      textDark: string;
      gray: string;
      dark: string;
      success: string;
      error: string;
      warning: string;
      info: string;
    };
    gradients: {
      primary: string;
      secondary: string;
      button: string;
    };
    breakpoints: {
      mobile: string;
      tablet: string;
      desktop: string;
    };
    animations: {
      slideIn: string;
      fadeIn: string;
      bounce: string;
    };
  }
}
