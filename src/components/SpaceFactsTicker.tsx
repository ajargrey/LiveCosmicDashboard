"use client";

import { useState, useEffect } from "react";

const FACTS = [
  "The Sun makes up 99.86% of all mass in the Solar System",
  "A day on Venus (243 Earth days) is longer than its year (225 Earth days)",
  "Neutron stars can spin up to 600 times per second",
  "There are more stars in the universe than grains of sand on all Earth's beaches",
  "The largest known star, UY Scuti, could fit nearly 5 billion Suns inside it",
  "Light from the Sun takes 8 minutes and 20 seconds to reach Earth",
  "A teaspoon of neutron star material would weigh about 6 billion kilograms",
  "Saturn would float if you could find a bathtub big enough",
  "The Milky Way and Andromeda galaxies will collide in about 4.5 billion years",
  "Olympus Mons on Mars is nearly 3 times the height of Mount Everest",
  "There are more molecules in a glass of water than glasses of water in all Earth's oceans",
  "The footprints on the Moon will last for 100 million years — there is no wind to erase them",
  "Jupiter's Great Red Spot is a storm that has been raging for over 350 years",
  "If you could fly a plane to Pluto, the trip would take more than 800 years",
  "One million Earths could fit inside the Sun",
  "Space is completely silent — there is no medium for sound to travel through",
  "The Voyager 1 spacecraft is the farthest human-made object from Earth, over 24 billion km away",
  "A year on Mercury is just 88 Earth days, but a single day lasts 59 Earth days",
  "The Pillars of Creation in the Eagle Nebula are 6,500 light-years from Earth",
  "Galaxies can collide and merge — and new stars are born in the process",
  "The observable universe is about 93 billion light-years in diameter",
  "Diamonds rain down on Neptune and Uranus",
  "The International Space Station orbits Earth every 90 minutes at 28,000 km/h",
  "There may be a planet made entirely of diamonds, called 55 Cancri e",
  "The Boomerang Nebula is the coldest known place in the universe at -272 C",
];

export default function SpaceFactsTicker() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % FACTS.length);
        setFade(true);
      }, 500);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="soviet-panel px-4 py-3 overflow-hidden">
      <div className="flex items-center gap-3 relative z-10">
        <span className="text-[#c5a228] text-[10px] shrink-0 font-mono tracking-widest">///</span>
        <p
          className={`text-sm text-[#e8dcc8]/80 font-mono transition-opacity duration-500 ${
            fade ? "opacity-100" : "opacity-0"
          }`}
        >
          {FACTS[index]}
        </p>
        <span className="text-[#c5a228] text-[10px] shrink-0 font-mono tracking-widest">///</span>
      </div>
    </div>
  );
}
