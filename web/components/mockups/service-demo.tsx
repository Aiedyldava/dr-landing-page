import Image from "next/image";
import {
  Barcode,
  Bell,
  Browser,
  Check,
  Clock,
  Cursor,
  DotsThree,
  FileText,
  Invoice,
  Keyboard,
  MagnifyingGlass,
  Monitor,
  Mouse,
  Package,
  PaperPlaneTilt,
  Printer,
  Scan,
  SealCheck,
  Truck,
  Wallet,
} from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import type { ServiceId } from "@/lib/content";

const states = [PaperPlaneTilt, Clock, Check];
const nodes = [FileText, SealCheck, Wallet, Bell];

function Portal() {
  const {
    t: { services: s },
  } = useLanguage();
  return (
    <div className="portal">
      <div className="demo-window">
        <span />
        <span />
        <span />
        <Browser weight="duotone" size="1.5em" />
      </div>
      <div className="demo-header">
        <Invoice weight="duotone" size="1.4em" />
        {s.portal}
        <MagnifyingGlass size="1em" />
      </div>
      <div className="demo-grid demo-fields">
        {s.fields.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      {s.rows.map(([item, owner, status], i) => {
        const Icon = states[i];
        return (
          <div className={"demo-grid demo-record status-" + i} key={item}>
            <b>{item}</b>
            <span>{owner}</span>
            <div>
              <Icon size="1.15em" weight="bold" />
              {status}
            </div>
            <DotsThree weight="bold" size="1.6em" />
          </div>
        );
      })}
      <Cursor className="demo-pointer" size="2.8em" weight="fill" />
    </div>
  );
}

function Delivery() {
  const {
    t: {
      services: { mobile },
    },
  } = useLanguage();
  return (
    <div className="delivery">
      <div className="delivery-phone">
        <div className="delivery-title">
          <Truck size="1.3em" weight="duotone" />
          {mobile.title}
        </div>
        <svg className="delivery-map" viewBox="0 0 240 134" fill="none">
          <rect width="240" height="134" fill="#e6efff" />
          <path d="M0 0H95L49 41H0ZM121 120l86-78h33v92H121Z" fill="#c2f2e1" />
          <path
            d="M-6 102H90L179 6H248M47 -4V144M-4 41H109L201 137M212 -8V145M-4 71H245M92 -8V139M156 -8V139"
            stroke="white"
            strokeWidth="6"
          />
          <path
            d="M47 102H92V71H156V37H206"
            stroke="#0a58eb"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <circle cx="47" cy="102" r="8" stroke="white" strokeWidth="3" fill="#0a58eb" />
          <circle
            className="delivery-dot"
            cx="47"
            cy="102"
            r="9"
            stroke="white"
            strokeWidth="3"
            fill="#009e74"
          />
          <path d="M206 37c-4-4-14-14-14-21a14 14 0 0 1 28 0c0 7-10 17-14 21Z" fill="#073eae" />
          <circle cx="206" cy="16" r="5" fill="#fff" />
        </svg>
        <b>{mobile.destination}</b>
        {mobile.steps.map((step) => (
          <div className="delivery-step" key={step}>
            <Check size="1.3em" weight="bold" />
            {step}
          </div>
        ))}
      </div>
      <div className="delivery-proof">
        <SealCheck size="1.65em" weight="fill" />
        {mobile.confirmation}
      </div>
    </div>
  );
}

const products = [Monitor, Keyboard, Mouse];
function Inventory() {
  const {
    t: {
      services: { desktop },
    },
  } = useLanguage();
  return (
    <div className="inventory">
      <div className="inventory-screen">
        <div className="demo-window">
          <span />
          <span />
          <span />
          {desktop.title}
        </div>
        <div className="inventory-tools">
          <Package weight="duotone" />
          <Barcode />
          <Printer />
        </div>
        <div className="inventory-body">
          <div className="inventory-title">
            {desktop.stock}
            <span>
              <Scan size="1.3em" weight="bold" />
              {desktop.reader}
            </span>
          </div>
          {desktop.items.map((name, i) => {
            const Icon = products[i];
            return (
              <div key={name} className="inventory-product">
                <Icon size="1.65em" weight="duotone" />
                {name}
                <i />
              </div>
            );
          })}
        </div>
      </div>
      <div className="inventory-print">
        <Barcode size="2.1em" />
        {desktop.printed}
        <Check size="1.1em" weight="bold" />
      </div>
    </div>
  );
}

function Inspection() {
  const {
    t: { services: s },
  } = useLanguage();
  return (
    <>
      <Image src="/studio/machining.webp" alt="" fill unoptimized />
      <div className="inspect-beam" />
      <div className="inspect-target">
        <div>
          <Scan size="1.3em" weight="bold" />
          {s.review}
        </div>
      </div>
      <span className="inspect-caption">{s.vision}</span>
    </>
  );
}

function Flow() {
  const {
    t: { services: s },
  } = useLanguage();
  return (
    <div className="flow-diagram">
      <svg viewBox="0 0 500 300" fill="none" strokeWidth="2">
        <defs>
          <path
            id="route"
            d="M90 150H225 M225 150H278Q308 150 308 120V105Q308 75 338 75H412 M225 150H278Q308 150 308 180V195Q308 225 338 225H412"
          />
        </defs>
        <use href="#route" stroke="#8bbac2" />
        <use
          href="#route"
          className="flow-current"
          stroke="#005de4"
          strokeWidth="3"
          strokeDasharray="18 95"
          strokeLinecap="round"
        />
      </svg>
      {s.flow.map((label, i) => {
        const Icon = nodes[i];
        return (
          <div key={label} className={"flow-node node-" + i}>
            <i>
              <Icon weight="duotone" size="52%" />
            </i>
            {label}
          </div>
        );
      })}
    </div>
  );
}

const demos = {
  web: Portal,
  mobile: Delivery,
  desktop: Inventory,
  ai: Inspection,
  integration: Flow,
};

export function ServiceDemo({ service }: { service: ServiceId }) {
  const { t } = useLanguage();
  const Demo = demos[service];
  return (
    <div className={"service-demo demo-" + service} aria-hidden>
      <Demo />
      <div className="demo-label">{t.services.demo}</div>
    </div>
  );
}
