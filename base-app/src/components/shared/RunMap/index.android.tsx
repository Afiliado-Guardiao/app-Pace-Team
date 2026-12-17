import React from "react";

import { TileMap } from "./tiles/TileMap";
import { IRunMapProps } from "./types";

// Android: mapa gratuito do OpenStreetMap (sem a chave e a cobrança do Google).
// O iPhone continua no mapa da Apple (index.tsx). Trocar entre rota e regiões
// recomeça o mapa, como no iPhone.
export const RunMap: React.FC<IRunMapProps> = (props) => (
	<TileMap key={props.regions ? "regions" : "route"} {...props} />
);

export * from "./types";
