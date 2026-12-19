"use client";

import { useEffect, useState } from "react";
import { DownloadSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { useLanguage } from "@/components/providers/language-provider";
import { Heading, Reveal } from "@/components/ui/reveal";
import { info } from "@/lib/content";

function LocalTime() {
  const [time, setTime] = useState("");
  const { t } = useLanguage();
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = window.setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    time && (
      <span className="clock" aria-label={t.about.time + " " + time + " WIB"}>
        {time} WIB
      </span>
    )
  );
}

export function Why() {
  const {
    t: { about },
    lang,
  } = useLanguage();
  return (
    <section id="tentang" className="wrap band about">
      <Reveal className="city">
        <Image alt="" src="/studio/jakarta.webp" fill unoptimized />
        <div className="city-color" aria-hidden />
        <div className="city-stamp">
          <span>
            <MapPin size={20} weight="fill" />
            Jakarta, ID
          </span>
          <LocalTime />
        </div>
      </Reveal>
      <div className="about-text">
        <Heading label={about.label} title={about.title} />
        <Reveal delay={85}>
          <p className="body-copy">{about.body}</p>
          <p className="body-copy">{about.more}</p>
          <div className="download">
            <a
              className="pill solid"
              href={info.profile}
              download
              type="application/pdf"
              hrefLang="id"
            >
              {about.pdf}
              <DownloadSimple size={20} weight="bold" />
            </a>
            <span>PDF · {lang === "id" ? "3,4 MB" : "3.4 MB · ID"}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
