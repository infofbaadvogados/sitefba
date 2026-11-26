"use client";

import { useEffect } from "react";
import { initBotId } from "botid/client/core";

export function AdminBotIdInit() {
  useEffect(() => {
    initBotId({
      protect: [
        { path: "/painel-admin/login", method: "POST" },
        { path: "/painel-admin/insights*", method: "POST" },
      ],
    });
  }, []);

  return null;
}
