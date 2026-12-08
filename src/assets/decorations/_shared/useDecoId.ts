import { useId } from "react";

// id univoco per istanza, ripulito dai caratteri che rompono i riferimenti url(#...)
export const useDecoId = (prefix: string) => `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
