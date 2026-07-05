"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import QRCodeStyling from "qr-code-styling";
import { Download, X } from "lucide-react";

function WebsiteIcon({ active }: { active: boolean }) {
  return (
    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${active ? "bg-blue-100" : "bg-gray-100"}`}>
      <svg className={`w-5 h-5 ${active ? "text-primary" : "text-gray-500"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    </div>
  );
}

function TextIcon({ active }: { active: boolean }) {
  return (
    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${active ? "bg-blue-100" : "bg-gray-100"}`}>
      <svg className={`w-5 h-5 ${active ? "text-primary" : "text-gray-500"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    </div>
  );
}

function PDFIcon({ active }: { active: boolean }) {
  return (
    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${active ? "bg-blue-100" : "bg-gray-100"}`}>
      <svg className={`w-5 h-5 ${active ? "text-primary" : "text-gray-500"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M9 15h6" />
        <path d="M9 11h6" />
      </svg>
    </div>
  );
}

function ImagesIcon({ active }: { active: boolean }) {
  return (
    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${active ? "bg-blue-100" : "bg-gray-100"}`}>
      <svg className={`w-5 h-5 ${active ? "text-primary" : "text-gray-500"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    </div>
  );
}

function VCardIcon({ active }: { active: boolean }) {
  return (
    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${active ? "bg-blue-100" : "bg-gray-100"}`}>
      <svg className={`w-5 h-5 ${active ? "text-primary" : "text-gray-500"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </div>
  );
}

function VideoIcon({ active }: { active: boolean }) {
  return (
    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${active ? "bg-blue-100" : "bg-gray-100"}`}>
      <svg className={`w-5 h-5 ${active ? "text-primary" : "text-gray-500"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
        <line x1="7" y1="2" x2="7" y2="22" />
        <line x1="17" y1="2" x2="17" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="2" y1="7" x2="7" y2="7" />
        <line x1="2" y1="17" x2="7" y2="17" />
        <line x1="17" y1="17" x2="22" y2="17" />
        <line x1="17" y1="7" x2="22" y2="7" />
      </svg>
    </div>
  );
}

const contentTabs = [
  { id: "website", label: "Website", IconComponent: WebsiteIcon },
  { id: "text", label: "Text", IconComponent: TextIcon },
  { id: "pdf", label: "PDF", IconComponent: PDFIcon },
  { id: "images", label: "Images", IconComponent: ImagesIcon },
  { id: "vcard", label: "vCard Plus", IconComponent: VCardIcon },
  { id: "video", label: "Video", IconComponent: VideoIcon },
];

const tabDescriptions: Record<string, { title: string; description: string }> = {
  pdf: {
    title: "QR PDF",
    description:
      "From menus to user guides to creative portfolios, give your clients access to PDF documents quickly and efficiently.",
  },
  images: {
    title: "QR Images",
    description:
      "Share photo galleries, product images, or visual content instantly. Perfect for real estate, photography, and e-commerce.",
  },
  video: {
    title: "QR Video",
    description:
      "Connect your audience to video content instantly. Share tutorials, promotions, and product demos with a simple scan.",
  },
  vcard: {
    title: "QR vCard Plus",
    description:
      "Share your contact information digitally. Include your name, phone, email, company, and social links in one scan.",
  },
};

const designTabs = [
  { id: "frame", label: "Frame" },
  { id: "shape", label: "Shape" },
  { id: "color", label: "Color" },
  { id: "logo", label: "Logo" },
  { id: "level", label: "Level" },
];

const frameOptions = [
  { id: "none", label: "None" },
  { id: "rounded", label: "Rounded" },
  { id: "square", label: "Square" },
  { id: "circle", label: "Circle" },
];

const shapeOptions = [
  { id: "square", label: "Square" },
  { id: "rounded", label: "Rounded" },
  { id: "dots", label: "Dots" },
  { id: "classy", label: "Classy" },
];

const colorPresets = [
  { fg: "#000000", bg: "#ffffff", label: "Classic" },
  { fg: "#1d59f9", bg: "#ffffff", label: "Blue" },
  { fg: "#7c3aed", bg: "#ffffff", label: "Purple" },
  { fg: "#059669", bg: "#ffffff", label: "Green" },
  { fg: "#dc2626", bg: "#ffffff", label: "Red" },
  { fg: "#ea580c", bg: "#ffffff", label: "Orange" },
  { fg: "#ffffff", bg: "#000000", label: "Inverted" },
  { fg: "#1d59f9", bg: "#f0f4ff", label: "Light Blue" },
];

const levelOptions = [
  { id: "L", label: "Low", description: "7% recovery" },
  { id: "M", label: "Medium", description: "15% recovery" },
  { id: "Q", label: "Quartile", description: "25% recovery" },
  { id: "H", label: "High", description: "30% recovery" },
];

function FrameIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <rect x="7" y="7" width="10" height="10" rx="1" />
    </svg>
  );
}

function ShapeIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  );
}

function ColorIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" fill="currentColor" />
    </svg>
  );
}

function LogoIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

function LevelIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="4 7 4 4 20 4 20 7" />
      <line x1="9" y1="20" x2="15" y2="20" />
      <line x1="12" y1="4" x2="12" y2="20" />
    </svg>
  );
}

const designTabIcons: Record<string, React.FC> = {
  frame: FrameIcon,
  shape: ShapeIcon,
  color: ColorIcon,
  logo: LogoIcon,
  level: LevelIcon,
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState("website");
  const [activeDesignTab, setActiveDesignTab] = useState("frame");
  const [showDesign, setShowDesign] = useState(false);

  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [vcard, setVcard] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    company: "",
    website: "",
  });

  const [qrSettings, setQrSettings] = useState({
    fgColor: "#000000",
    bgColor: "#ffffff",
    shape: "square" as const,
    frame: "none",
    level: "M" as "L" | "M" | "Q" | "H",
    logoFile: null as File | null,
    logoUrl: "",
  });

  const [showDownload, setShowDownload] = useState(false);
  const [qrInstance, setQrInstance] = useState<QRCodeStyling | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const getQRData = useCallback(() => {
    switch (activeTab) {
      case "website":
        return url;
      case "text":
        return text;
      case "pdf":
        return pdfUrl;
      case "images":
        return imageUrl;
      case "video":
        return videoUrl;
      case "vcard":
        if (!vcard.firstName && !vcard.lastName && !vcard.phone) return "";
        return `BEGIN:VCARD\nVERSION:3.0\nN:${vcard.lastName};${vcard.firstName}\nFN:${vcard.firstName} ${vcard.lastName}\nORG:${vcard.company}\nTEL:${vcard.phone}\nEMAIL:${vcard.email}\nURL:${vcard.website}\nEND:VCARD`;
      default:
        return "";
    }
  }, [activeTab, url, text, pdfUrl, imageUrl, videoUrl, vcard]);

  const getDotStyle = useCallback((shape: string) => {
    switch (shape) {
      case "dots":
        return { type: "dots" as const };
      case "rounded":
        return { type: "extra-rounded" as const };
      case "classy":
        return { type: "classy" as const };
      default:
        return { type: "square" as const };
    }
  }, []);

  const generateQR = useCallback(async () => {
    const data = getQRData();
    if (!data) {
      if (canvasRef.current) {
        canvasRef.current.innerHTML = "";
      }
      setQrInstance(null);
      return;
    }

    try {
      const qr = new QRCodeStyling({
        width: 280,
        height: 280,
        data,
        margin: 5,
        qrOptions: {
          typeNumber: 0,
          errorCorrectionLevel: qrSettings.level,
        },
        dotsOptions: {
          ...getDotStyle(qrSettings.shape),
          color: qrSettings.fgColor,
        },
        backgroundOptions: {
          color: qrSettings.bgColor,
        },
        imageOptions: qrSettings.logoUrl
          ? {
              hideBackgroundDots: true,
              imageSize: 0.4,
              crossOrigin: "anonymous",
            }
          : undefined,
        image: qrSettings.logoUrl || undefined,
      });

      setQrInstance(qr);

      if (canvasRef.current) {
        canvasRef.current.innerHTML = "";
        await qr.append(canvasRef.current);
      }
    } catch {
      // QR generation error
    }
  }, [getQRData, qrSettings, getDotStyle]);

  useEffect(() => {
    const timer = setTimeout(() => {
      generateQR();
    }, 200);
    return () => clearTimeout(timer);
  }, [generateQR]);

  const handleDownload = async (format: "png" | "svg" | "webp") => {
    if (!qrInstance) return;
    try {
      const blob = await qrInstance.getRawData(format);
      if (!blob) return;
      const url = URL.createObjectURL(blob as Blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `qrfy-qr-code.${format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setShowDownload(false);
    } catch {
      // Download error
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const logoUrl = URL.createObjectURL(file);
      setQrSettings((prev) => ({ ...prev, logoFile: file, logoUrl }));
    }
  };

  const removeLogo = () => {
    if (qrSettings.logoUrl) URL.revokeObjectURL(qrSettings.logoUrl);
    setQrSettings((prev) => ({ ...prev, logoFile: null, logoUrl: "" }));
  };

  const qrData = getQRData();
  const isDescriptionTab = ["pdf", "images", "video", "vcard"].includes(activeTab);
  const descData = tabDescriptions[activeTab];

  return (
    <section className="bg-white min-h-[calc(100vh-4rem)] flex items-center">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="text-center mb-3 md:mb-8">
          <h1 className="text-xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-1 md:mb-3 leading-tight">
            Create QR Code Instantly
          </h1>
          <p className="text-xs sm:text-sm md:text-lg text-gray-500 max-w-2xl mx-auto">
            Generate beautiful, customizable QR codes. Free &amp; fast.
          </p>
        </div>
        <div className="max-w-5xl mx-auto">
          <div className="bg-gray-100 rounded-xl p-1 sm:p-2 md:p-5">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="flex border-b border-gray-200 overflow-x-auto scrollbar-hide">
                {contentTabs.map((tab) => (
                  <button key={tab.id} onClick={() => { setActiveTab(tab.id); setShowDesign(false); }}
                    className={`flex items-center gap-1 px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-medium whitespace-nowrap flex-shrink-0 transition-all ${activeTab === tab.id ? "text-primary border-b-2 border-primary" : "text-gray-400 hover:text-gray-600"}`}>
                    <tab.IconComponent active={activeTab === tab.id} />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>
              <div className="grid md:grid-cols-2">
                <div className="p-3 sm:p-5 md:p-7 border-b md:border-b-0 md:border-r border-gray-100">
                  {isDescriptionTab && descData ? (
                    <div className="py-4">
                      <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-2">{descData.title}</h2>
                      <p className="text-gray-500 text-sm mb-4">{descData.description}</p>
                      <a href="#" className="inline-block px-6 py-2.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-blue-700 transition-colors">Register now</a>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-5 h-5 bg-gray-900 text-white rounded flex items-center justify-center text-[10px] font-bold shrink-0">1</span>
                        <span className="text-xs font-bold text-gray-800">Complete the content</span>
                      </div>
                      {activeTab === "website" && (
                        <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://qrfy.com"
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-primary mb-2" />
                      )}
                      {activeTab === "text" && (
                        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter some text..." rows={2}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-primary resize-none mb-2" />
                      )}
                      <hr className="border-gray-100 my-2" />
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-5 h-5 bg-gray-900 text-white rounded flex items-center justify-center text-[10px] font-bold shrink-0">2</span>
                        <span className="text-xs font-bold text-gray-800">Design your QR</span>
                      </div>
                      <div className="flex gap-1 flex-wrap mb-2">
                        {designTabs.map((tab) => {
                          const IconComp = designTabIcons[tab.id];
                          return (
                            <button key={tab.id} onClick={() => { setActiveDesignTab(tab.id); setShowDesign((p) => !(p && activeDesignTab === tab.id)); }}
                              className={`flex items-center gap-1 px-2.5 py-1.5 text-[11px] rounded-full border transition-all ${showDesign && activeDesignTab === tab.id ? "bg-blue-50 text-primary border-blue-200" : "text-gray-500 border-transparent hover:bg-gray-100"}`}>
                              {IconComp && <IconComp />}{tab.label}
                            </button>
                          );
                        })}
                      </div>
                      {showDesign && (
                        <div className="bg-gray-50 rounded-lg p-2.5 border border-gray-100 max-h-28 overflow-y-auto">
                          {activeDesignTab === "frame" && (
                            <div className="grid grid-cols-4 gap-1.5">
                              {frameOptions.map((opt) => (
                                <button key={opt.id} onClick={() => setQrSettings((p) => ({ ...p, frame: opt.id }))}
                                  className={`py-1.5 rounded text-[11px] ${qrSettings.frame === opt.id ? "bg-primary text-white" : "bg-white text-gray-600 border border-gray-200"}`}>{opt.label}</button>
                              ))}
                            </div>
                          )}
                          {activeDesignTab === "shape" && (
                            <div className="grid grid-cols-4 gap-1.5">
                              {shapeOptions.map((opt) => (
                                <button key={opt.id} onClick={() => setQrSettings((p) => ({ ...p, shape: opt.id as typeof p.shape }))}
                                  className={`py-1.5 rounded text-[11px] ${qrSettings.shape === opt.id ? "bg-primary text-white" : "bg-white text-gray-600 border border-gray-200"}`}>{opt.label}</button>
                              ))}
                            </div>
                          )}
                          {activeDesignTab === "color" && (
                            <div>
                              <div className="grid grid-cols-4 gap-1 mb-1.5">
                                {colorPresets.map((preset, i) => (
                                  <button key={i} onClick={() => setQrSettings((p) => ({ ...p, fgColor: preset.fg, bgColor: preset.bg }))}
                                    className={`rounded p-1 border text-[9px] ${qrSettings.fgColor === preset.fg ? "border-primary" : "border-gray-200"}`}>
                                    <div className="w-full h-4 rounded mb-0.5" style={{ background: `linear-gradient(135deg,${preset.fg} 50%,${preset.bg} 50%)` }} />{preset.label}
                                  </button>
                                ))}
                              </div>
                              <div className="flex gap-3">
                                <div className="flex items-center gap-1"><span className="text-[10px] text-gray-500">FG</span>
                                  <input type="color" value={qrSettings.fgColor} onChange={(e) => setQrSettings((p) => ({ ...p, fgColor: e.target.value }))} className="w-7 h-7 rounded border border-gray-200 cursor-pointer" /></div>
                                <div className="flex items-center gap-1"><span className="text-[10px] text-gray-500">BG</span>
                                  <input type="color" value={qrSettings.bgColor} onChange={(e) => setQrSettings((p) => ({ ...p, bgColor: e.target.value }))} className="w-7 h-7 rounded border border-gray-200 cursor-pointer" /></div>
                              </div>
                            </div>
                          )}
                          {activeDesignTab === "logo" && (
                            qrSettings.logoUrl ? (
                              <div className="flex items-center gap-2">
                                <img src={qrSettings.logoUrl} alt="Logo" className="w-10 h-10 rounded object-cover border border-gray-200" />
                                <button onClick={removeLogo} className="text-[11px] text-red-500 flex items-center gap-1"><X className="w-3 h-3" />Remove</button>
                              </div>
                            ) : (
                              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-2 cursor-pointer hover:border-primary transition-all">
                                <span className="text-[11px] text-gray-500">Click to upload logo</span>
                                <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                              </label>
                            )
                          )}
                          {activeDesignTab === "level" && (
                            <div className="grid grid-cols-2 gap-1.5">
                              {levelOptions.map((opt) => (
                                <button key={opt.id} onClick={() => setQrSettings((p) => ({ ...p, level: opt.id as typeof p.level }))}
                                  className={`py-1.5 px-2 rounded text-[11px] text-left ${qrSettings.level === opt.id ? "bg-primary text-white" : "bg-white text-gray-600 border border-gray-200"}`}>
                                  {opt.label} <span className="opacity-60 text-[9px]">{opt.description}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
                <div className="bg-gray-50 p-3 sm:p-5 md:p-7 flex flex-col items-center justify-center">
                  <div className="flex items-center gap-2 mb-3 self-start">
                    <span className="w-5 h-5 bg-gray-900 text-white rounded flex items-center justify-center text-[10px] font-bold shrink-0">3</span>
                    <span className="text-xs font-bold text-gray-800">Design your QR</span>
                  </div>
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2 mb-3 w-full max-w-[160px] sm:max-w-[200px] md:max-w-[240px] aspect-square flex items-center justify-center overflow-hidden relative">
                    <img src="/qr image.png" alt="QR Code Preview" className="w-28 h-28 object-contain" />
                    <div ref={canvasRef} className={`absolute inset-0 flex items-center justify-center ${qrData ? "opacity-100" : "opacity-0 pointer-events-none"}`} />
                  </div>
                  <div className="relative">
                    <button onClick={() => setShowDownload(!showDownload)} disabled={!qrData}
                      className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 text-xs font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">
                      <Download className="w-3.5 h-3.5" />Download QR
                      <svg className={`w-3.5 h-3.5 transition-transform ${showDownload ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {showDownload && qrData && (
                      <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-lg border border-gray-200 p-1.5 min-w-[160px] z-10">
                        {(["png","svg","webp"] as const).map((fmt) => (
                          <button key={fmt} onClick={() => handleDownload(fmt)}
                            className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 rounded-lg flex items-center gap-2">
                            <span className="w-5 h-5 bg-blue-100 text-primary rounded flex items-center justify-center text-[9px] font-bold uppercase">{fmt}</span>
                            Download as {fmt.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}