// /types/Boton.types.ts

import { PressableProps } from 'react-native';

// Definimos los tipos de props que acepta tu botón,
// extendiendo las props nativas de React Native (<Pressable>)

// NOTA: NativeWind usa 'className' sin que tengamos que extenderlo si ya usamos PressableProps.
// Sin embargo, para mayor claridad y tipado estricto, lo agregamos.

export interface ButtonProps extends PressableProps {
    /** El contenido del botón, puede ser un string (label/text) o elementos hijos. */
    label?: string;
    text?: string;
    children?: React.ReactNode;

    /** La acción que se ejecuta al presionar el botón. */
    onClick?: () => void; // En RN se usa onPress, pero mantenemos onClick para consistencia si es posible.

    /** Permite pasar clases adicionales de NativeWind (Tailwind CSS). */
    className?: string;

    /** Texto que describe la acción para accesibilidad. */
    ariaLabel?: string;

    // Propiedades de la librería web ELIMINADAS:
    // color?: "success" | "primary" | ...
    // variant?: "solid" | "ghost" | ...
    // size?: "sm" | "md" | "lg"
    // type?: "button" | "submit" | "reset" // RN no usa el tipo HTML
}