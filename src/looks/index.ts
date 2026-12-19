import type { ComponentType } from "react";
import Still from "./still/Engagement";
import Stepped from "./stepped/Engagement";
import type { EngagementProps, Look } from "./types";

export const LOOKS: Record<Look, ComponentType<EngagementProps>> = {
  still: Still,
  stepped: Stepped,
};
