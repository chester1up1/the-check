"use client";

import Lottie from "lottie-react";
import musicAnimation from "@/shared/assets/animations/music-animation.json";

export function MusicLottie() {
  return <Lottie animationData={musicAnimation} autoplay className="aspect-square w-full" loop />;
}
