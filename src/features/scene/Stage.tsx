"use client";

import dynamic from "next/dynamic";

export const Stage = dynamic(() => import("./ShoeStage"), { ssr: false });
