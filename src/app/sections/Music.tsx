"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Container from "../components/Container";
import SectionTitle from "../components/SectionTitle";

const playlistIds = [
  "12cEz4oEAo2lVShPOETHV1",
  "7DSeM9BO827mJhvCkA8ubZ",
  "37i9dQZF1E8HKktnn8Mw1t",
  "1dWaw9Tc9NcbmCAosUeGaK",
];

export default function Music() {
  const [playlistId, setPlaylistId] = useState(playlistIds[0]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * playlistIds.length);
      setPlaylistId(playlistIds[randomIndex]);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="music" className="py-16 md:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <SectionTitle
            title={`${String.fromCodePoint(127911)} Currently Listening`}
          />
          <div className="rounded-xl border border-[#1F1F1F] bg-[#111111] p-2 shadow-[0_14px_38px_rgba(0,0,0,0.16)] transition duration-200 hover:shadow-[0_14px_42px_rgba(124,58,237,0.06)]">
            <iframe
              title="Spotify embed placeholder"
              src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
              width="100%"
              height="460"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-lg"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
