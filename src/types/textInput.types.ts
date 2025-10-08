export interface TextInputProps {
  etiqueta: string;
  valor: string;
  alCambiar: (text: string) => void;
  tipo?: string;
  marcador?: string;
}