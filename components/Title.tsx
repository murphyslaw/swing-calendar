import type { ComponentChildren } from "preact";

export interface Props {
  children?: ComponentChildren;
}

export function Title(props: Props) {
  return <h1 className="btn btn-dash btn-primary" {...props} />;
}
