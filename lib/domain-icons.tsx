import {
  Brain,
  Bug,
  Code2,
  Database,
  Gamepad2,
  Link2,
  PenTool,
  Server,
  Shield,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { DomainId } from "@/lib/domains";

export const DOMAIN_ICONS: Record<DomainId, LucideIcon> = {
  sde: Code2,
  "ai-ml": Brain,
  devops: Server,
  mobile: Smartphone,
  data: Database,
  security: Shield,
  "product-design": PenTool,
  qa: Bug,
  blockchain: Link2,
  "game-dev": Gamepad2,
};
