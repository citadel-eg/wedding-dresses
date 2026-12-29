import React from "react";
import {
  X,
  MapPin,
  ChevronDown,
  Phone,
  Map,
  Scissors,
  Sparkles,
  Shirt,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { allBranches } from "@/data/branches";
import { Button } from "../ui/button";
import { governorates, cities } from "egydata";

const EGYPT_LOCATIONS = Array.from(
  new Set([
    ...governorates.getAll().map((g: { name: string; code: string }) => g.name),
    ...governorates
      .getAll()
      .flatMap((g: { name: string; code: string }) =>
        cities.getByGovernorate(g.code).map((c: { name: string }) => c.name),
      ),
  ]),
);

// Helper to get coordinates, either direct governorate match or fallback to the city's governorate
const getCoordinatesForLocation = (locationName: string) => {
  if (governoratesCoords[locationName]) {
    return governoratesCoords[locationName];
  }
  const allGovs = governorates.getAll();
  for (const g of allGovs) {
    const govCities = cities.getByGovernorate(g.code);
    if (govCities.some((c: { name: string }) => c.name === locationName)) {
      return governoratesCoords[g.name] || null;
    }
  }
  return null;
};

// Common Wrapper for the Modals
function ModalContainer({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose?: () => void;
}) {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4">
      <div
        dir="rtl"
        className="bg-white border border-primary flex flex-col items-start overflow-hidden relative rounded-[28px] w-full max-w-lg shadow-[0px_40px_100px_-24px_rgba(80,56,16,0.55)] mx-auto max-h-[90vh]"
      >
        <Button
          onClick={onClose}
          className="absolute bg-white/90 border border-black/10 left-4 rounded-full size-8 top-4 flex items-center justify-center hover:bg-gray-50 transition-colors z-20"
          aria-label="Close"
        >
          <X className="size-3.5 text-gray-500" />
        </Button>
        <div className="w-full">{children}</div>
      </div>
    </div>
  );
}

// Step dots indicator
function StepDots({ step }: { step: 1 | 2 | 3 }) {
  return (
    <div className="flex gap-2 items-center justify-center">
      <div
        className={`transition-all duration-500 ease-out ${
          step === 1
            ? "bg-primary h-1.5 rounded-full w-7"
            : "bg-[#cad1da] rounded-full size-1.5"
        }`}
      />
      <div
        className={`transition-all duration-500 ease-out ${
          step === 2
            ? "bg-primary h-1.5 rounded-full w-7"
            : "bg-[#cad1da] rounded-full size-1.5"
        }`}
      />
      <div
        className={`transition-all duration-500 ease-out ${
          step === 3
            ? "bg-primary h-1.5 rounded-full w-7"
            : "bg-[#cad1da] rounded-full size-1.5"
        }`}
      />
    </div>
  );
}

// Helper function to calculate distance between two coordinates in km
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

// 1. Service Type Modal
export function ServiceTypeModal({
  onNext,
}: {
  onClose: () => void;
  onNext: (service: string) => void;
}) {
  return (
    <>
      <div className="flex flex-col gap-3 items-center w-full">
        <h2 className="font-semibold text-[24px] text-foreground text-center font-serif">
          اختاري أقرب فرع لكِ
        </h2>
        <p className="text-foreground-muted text-[14px] text-center font-sans">
          حدّدي نوع الخدمة وموقعكِ لنوصلكِ إلى الفرع المناسب.
        </p>
      </div>

      <div className="flex flex-col gap-3 items-start w-full">
        <p className="font-medium text-primary-active text-[16px] uppercase w-full">
          نوع الخدمة
        </p>
        <div className="flex gap-3 items-center justify-center w-full">
          <span
            onClick={() => onNext("تفصيل")}
            className="bg-background-alt border border-border flex flex-col gap-2.5 items-center py-6.25 rounded-[18px] flex-1 hover:border-primary transition-colors group cursor-pointer"
          >
            <Scissors className="size-8 text-foreground group-hover:text-primary transition-colors" />
            <span className="font-semibold text-foreground text-[16px] font-serif">
              تفصيل
            </span>
          </span>
          <span
            onClick={() => onNext("زفاف")}
            className="bg-background-alt border border-border flex flex-col gap-2.5 items-center py-6.25 rounded-[18px] flex-1 hover:border-primary transition-colors group cursor-pointer"
          >
            <Sparkles className="size-8 text-foreground group-hover:text-primary transition-colors" />
            <span className="font-semibold text-foreground text-[16px] font-serif">
              زفاف
            </span>
          </span>
          <span
            onClick={() => onNext("سواريه")}
            className="bg-background-alt border border-border flex flex-col gap-2.5 items-center py-6.25 rounded-[18px] flex-1 hover:border-primary transition-colors group cursor-pointer"
          >
            <Shirt className="size-8 text-foreground group-hover:text-primary transition-colors" />
            <span className="font-semibold text-foreground text-[16px] font-serif">
              سواريه
            </span>
          </span>
        </div>
      </div>
    </>
  );
}

// Governorate coordinates lookup
const governoratesCoords: Record<string, { lat: number; lng: number }> = {
  القاهرة: { lat: 30.0444, lng: 31.2357 },
  الإسكندرية: { lat: 31.2001, lng: 29.9187 },
  الجيزة: { lat: 30.0131, lng: 31.2089 },
  الدقهلية: { lat: 31.0379, lng: 31.3815 },
  الشرقية: { lat: 30.5877, lng: 31.502 },
  المنوفية: { lat: 30.5972, lng: 31.019 },
  القليوبية: { lat: 30.4069, lng: 31.1843 },
  البحيرة: { lat: 31.0364, lng: 30.4668 },
  الغربية: { lat: 30.7865, lng: 31.0004 },
  بورسعيد: { lat: 31.2565, lng: 32.2841 },
  دمياط: { lat: 31.4165, lng: 31.8133 },
  الإسماعيلية: { lat: 30.5965, lng: 32.2715 },
  السويس: { lat: 29.9668, lng: 32.5498 },
  "كفر الشيخ": { lat: 31.1107, lng: 30.9388 },
  الفيوم: { lat: 29.3084, lng: 30.8428 },
  "بني سويف": { lat: 29.0661, lng: 31.0994 },
  مطروح: { lat: 31.3525, lng: 27.2373 },
  "شمال سيناء": { lat: 30.8025, lng: 33.8006 },
  "جنوب سيناء": { lat: 28.2364, lng: 33.6254 },
  المنيا: { lat: 28.0871, lng: 30.7618 },
  أسيوط: { lat: 27.181, lng: 31.1837 },
  سوهاج: { lat: 26.5591, lng: 31.6957 },
  قنا: { lat: 26.1551, lng: 32.716 },
  "البحر الأحمر": { lat: 27.2579, lng: 33.8116 },
  الأقصر: { lat: 25.6872, lng: 32.6396 },
  أسوان: { lat: 24.0889, lng: 32.8998 },
  "الوادي الجديد": { lat: 25.4514, lng: 30.5463 },
};

// 2. Location Selection Modal
export function LocationModal({
  selectedService,
  onNext,
  onBack,
}: {
  selectedService: string;
  onClose: () => void;
  onNext: (
    location: string,
    coords: { lat: number; lng: number } | null,
  ) => void;
  onBack: () => void;
}) {
  const [selectedLocation, setSelectedLocation] = React.useState("");
  const [isLocationOpen, setIsLocationOpen] = React.useState(false);
  const [isLoadingLocation, setIsLoadingLocation] = React.useState(false);
  const [locationError, setLocationError] = React.useState("");
  const [dropdownPlacement, setDropdownPlacement] = React.useState<
    "bottom" | "top"
  >("bottom");
  const inputRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (isLocationOpen && inputRef.current) {
      const rect = inputRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      if (spaceBelow < 250) {
        setDropdownPlacement("top");
      } else {
        setDropdownPlacement("bottom");
      }
    }
  }, [isLocationOpen]);

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("المتصفح الخاص بك لا يدعم تحديد الموقع");
      return;
    }

    setIsLoadingLocation(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=ar`,
          );
          const data = await res.json();

          let govName =
            data.principalSubdivision ||
            data.city ||
            data.locality ||
            "موقع غير معروف";
          govName = govName.replace("محافظة ", "");

          setSelectedLocation(govName);
          setIsLoadingLocation(false);

          setTimeout(
            () => onNext(govName, { lat: latitude, lng: longitude }),
            300,
          );
        } catch {
          setLocationError("فشل في تحديد الموقع. حاول اختيار مدينتك يدوياً.");
          setIsLoadingLocation(false);
        }
      },
      () => {
        setLocationError("يرجى السماح بصلاحية الموقع من إعدادات المتصفح.");
        setIsLoadingLocation(false);
      },
    );
  };

  return (
    <>
      <div className="flex flex-col gap-3 items-center w-full">
        <h2 className="font-semibold text-[24px] text-foreground text-center font-serif">
          اختاري أقرب فرع لكِ
        </h2>
        <p className="text-foreground-muted text-[14px] text-center font-sans">
          أخبرينا بموقعكِ لنعثر على أقرب فرع إليكِ.
        </p>
      </div>

      <div className="flex flex-col gap-6 items-start w-full">
        {/* Selected Service */}
        <div className="bg-background-alt border border-border rounded-[8px] w-full p-4 flex items-center justify-between">
          <span className="text-foreground-muted text-[16px] font-medium font-sans">
            الخدمة المختارة
          </span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-foreground text-[15px] font-serif">
                {selectedService || "الكل"}
              </span>
              {selectedService === "تفصيل" ? (
                <Scissors className="size-4 text-foreground" />
              ) : selectedService === "زفاف" ? (
                <Sparkles className="size-4 text-foreground" />
              ) : (
                <Shirt className="size-4 text-foreground" />
              )}
            </div>
            <Button
              onClick={onBack}
              className="text-primary-active text-[12px] font-medium underline font-sans  transition-colors"
            >
              تغيير
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <p className="font-medium text-primary-active text-[16px] font-sans">
            موقعكِ
          </p>
          <div className="flex flex-col gap-2 w-full">
            <button
              onClick={handleGetCurrentLocation}
              disabled={isLoadingLocation}
              className="bg-primary hover:bg-[#b08d40] disabled:bg-[#d8c393] disabled:cursor-not-allowed text-white rounded-full py-4 flex items-center justify-center gap-2 w-full transition-colors cursor-pointer"
            >
              <span className="font-medium text-[16px] font-serif">
                {isLoadingLocation
                  ? "جاري تحديد موقعكِ..."
                  : "استخدمي موقعي الحالي"}
              </span>
              {!isLoadingLocation && <MapPin className="size-5" />}
            </button>
            {locationError && (
              <span className="text-red-500 text-[12px] font-sans text-center">
                {locationError}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full">
            <div className="h-px bg-border flex-1" />
            <span className="text-foreground-muted text-[16px] font-sans">
              أو
            </span>
            <div className="h-px bg-border flex-1" />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label className="font-medium text-primary-active text-[16px] font-sans">
              اختاري مدينتكِ
            </label>
            <div
              ref={inputRef}
              className="relative w-full"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsLocationOpen(false);
                }
              }}
            >
              <div className="bg-[#fffefb] border border-border h-13 rounded-[16px] w-full flex items-center px-5 gap-3 transition-colors hover:border-primary">
                <input
                  type="text"
                  placeholder="ابحث عن مدينة أو محافظة..."
                  value={selectedLocation}
                  onChange={(e) => {
                    setSelectedLocation(e.target.value);
                    setIsLocationOpen(true);
                  }}
                  onFocus={() => setIsLocationOpen(true)}
                  className="bg-transparent border-none outline-none w-full text-right font-sans text-foreground placeholder:text-foreground-muted min-w-0"
                  dir="rtl"
                />
                <ChevronDown className="size-5 text-foreground-muted shrink-0" />
              </div>

              {isLocationOpen && (
                <div
                  className={`absolute ${
                    dropdownPlacement === "top"
                      ? "bottom-full mb-2"
                      : "top-full mt-2"
                  } w-full bg-white border border-border rounded-[16px] shadow-lg z-50 flex flex-col overflow-hidden max-h-60 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none`}
                  dir="rtl"
                  data-lenis-prevent
                >
                  {EGYPT_LOCATIONS.filter((loc) =>
                    loc.includes(selectedLocation.trim()),
                  ).map((loc) => (
                    <div
                      key={loc}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setSelectedLocation(loc);
                        setIsLocationOpen(false);
                        onNext(loc, getCoordinatesForLocation(loc));
                      }}
                      className="px-4 py-3 hover:bg-[#f7efe3] hover:text-primary cursor-pointer text-right font-sans transition-colors border-b border-border last:border-0"
                    >
                      {loc}
                    </div>
                  ))}
                  {EGYPT_LOCATIONS.filter((loc) =>
                    loc.includes(selectedLocation.trim()),
                  ).length === 0 && (
                    <div className="p-4 text-center font-sans text-foreground-muted">
                      لا توجد نتائج
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// 3. Available Branches Modal
export function AvailableBranchesModal({
  selectedService,
  selectedLocation,
  userCoords,
  onBack,
}: {
  selectedService: string;
  selectedLocation: string;
  userCoords: { lat: number; lng: number } | null;
  onClose: () => void;
  onBack: () => void;
}) {
  const [liveBranches, setLiveBranches] = React.useState(allBranches);

  React.useEffect(() => {
    let cancelled = false;
    fetch("/api/branches", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.branches) && data.branches.length > 0) {
          setLiveBranches(data.branches);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredAndSortedBranches = React.useMemo(() => {
    // 1. Filter by service type
    const matches = liveBranches.filter((branch) =>
      selectedService ? branch.type === selectedService : true,
    );

    // 2. If we have user coordinates, sort by distance
    if (userCoords) {
      return matches
        .map((branch) => {
          let distance = 0;
          if (branch.lat && branch.lng) {
            distance = calculateDistance(
              userCoords.lat,
              userCoords.lng,
              branch.lat,
              branch.lng,
            );
          }
          return { ...branch, distance };
        })
        .sort((a, b) => a.distance - b.distance);
    }

    // Fallback: If no coords (e.g. unknown manual city), just show them
    return matches.map((b) => ({ ...b, distance: null }));
  }, [selectedService, userCoords]);

  return (
    <>
      <div className="flex flex-col gap-3 items-center w-full">
        <h2 className="font-semibold text-[24px] text-foreground text-center font-serif">
          الفروع المتاحة
        </h2>
        <p className="text-foreground-muted text-[14px] text-center font-sans">
          {filteredAndSortedBranches.length > 0
            ? `${filteredAndSortedBranches.length} فرع متاح — اختاري وتواصلي مباشرةً.`
            : "لا توجد فروع متاحة لهذه الخدمة."}
        </p>
      </div>

      <div className="flex flex-col gap-4 w-full">
        {/* Tags row: Put Change Choice Button alone on its own row first */}
        <div className="flex w-full justify-start mb-1">
          <Button
            onClick={onBack}
            variant={"outline"}
            className="bg-background-alt border border-border flex items-center gap-1.5 hover:bg-[#f2eadc] transition-colors cursor-pointer"
          >
            <span className="text-primary-active text-[12px] font-sans whitespace-nowrap">
              تغيير الاختيارات
            </span>
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full justify-start -mt-2">
          <div className="bg-background-alt border border-border rounded-full px-3.75 py-1.25 flex items-center gap-1.5">
            {selectedService === "تفصيل" ? (
              <Scissors className="size-3 text-primary-active shrink-0" />
            ) : selectedService === "زفاف" ? (
              <Sparkles className="size-3 text-primary-active shrink-0" />
            ) : (
              <Shirt className="size-3 text-primary-active shrink-0" />
            )}
            <span className="text-primary-active text-[12px] font-sans whitespace-nowrap">
              {selectedService || "الكل"}
            </span>
          </div>
          {selectedLocation && (
            <div className="bg-background-alt border border-border rounded-full px-3.75 py-1.25 flex items-center gap-1.5">
              <MapPin className="size-3 text-primary-active shrink-0" />
              <span className="text-primary-active text-[12px] font-sans whitespace-nowrap">
                {selectedLocation}
              </span>
            </div>
          )}
        </div>

        <div
          className="flex flex-col gap-4 w-full mt-2 overflow-y-auto max-h-[60vh] custom-scrollbar pr-2 pt-6 pb-12"
          data-lenis-prevent
        >
          {filteredAndSortedBranches.map((branch, index) => (
            <div
              key={branch.id}
              className="bg-white border border-border rounded-[16px] p-4 flex flex-col gap-4 w-full relative"
              dir="ltr"
            >
              {/* Nearest Branch Badge (Only for the first one if distance is known) */}
              {index === 0 && branch.distance !== null && (
                <div className="absolute -top-3 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-medium font-sans flex items-center gap-1 z-10">
                  <MapPin className="size-3" />
                  الأقرب إليكِ
                </div>
              )}

              <div className="flex flex-col gap-1 items-end justify-center w-full">
                <div className="flex items-center justify-between w-full">
                  {/* Distance Badge */}
                  <div className="bg-background-alt text-primary-active px-3 py-1 rounded-full font-sans text-[12px]">
                    {branch.distance !== null
                      ? `${branch.distance.toFixed(1)} كم`
                      : branch.type}
                  </div>
                  <h3
                    className="font-serif text-[18px] font-semibold text-foreground text-right"
                    dir="rtl"
                  >
                    {branch.name}
                  </h3>
                </div>

                <div className="flex items-center justify-end gap-2 w-full text-foreground-muted mt-1">
                  <span className="font-sans text-[14px] text-right">
                    {branch.city}
                  </span>
                  <MapPin className="size-3.5 shrink-0" />
                </div>
              </div>

              <div className="border-t border-border pt-3 pb-1 flex flex-col gap-2">
                <div className="flex items-center justify-end gap-2 text-foreground-muted">
                  <span className="font-sans text-[12px] leading-relaxed text-right">
                    {branch.address}
                  </span>
                  <Map className="size-3.5 shrink-0" />
                </div>
                <div className="flex items-center justify-end gap-2 text-foreground-muted">
                  <span className="font-sans text-[12px] text-right" dir="ltr">
                    {branch.phone}
                  </span>
                  <Phone className="size-3.5 shrink-0" />
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 mt-1 w-full">
                <a
                  href={branch.phoneLink}
                  className="flex-1 flex items-center justify-center gap-2 border border-primary text-primary h-10 rounded-full hover:bg-background-alt transition-colors font-sans text-[12px] tracking-0.09"
                >
                  اتصال
                  <Phone className="size-3.5" />
                </a>
                {branch.googleMapsLink && branch.googleMapsLink !== "#" && (
                  <a
                    href={branch.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 border border-primary text-primary h-10 rounded-full hover:bg-background-alt transition-colors font-sans text-[12px] tracking-0.09"
                  >
                    الموقع
                    <MapPin className="size-3.5" />
                  </a>
                )}
                <a
                  href={branch.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-primary text-white h-10 rounded-full hover:bg-primary/90 transition-colors font-sans text-[12px] font-bold tracking-0.09"
                >
                  واتساب
                  <WhatsAppIcon className="size-4 shrink-0" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function BranchModalWizard({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = React.useState<string>("");
  const [selectedLocation, setSelectedLocation] = React.useState<string>("");
  const [userCoords, setUserCoords] = React.useState<{
    lat: number;
    lng: number;
  } | null>(null);

  const handleClose = () => {
    setStep(1);
    setSelectedService("");
    setSelectedLocation("");
    setUserCoords(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <ModalContainer onClose={handleClose}>
      <div className="flex flex-col gap-6 items-start px-5 md:px-9 py-8 w-full">
        <div className="flex flex-col gap-3 items-center w-full">
          <StepDots step={step} />
        </div>
        <div key={step} className="flex flex-col gap-6 w-full animate-step">
          {step === 1 && (
            <ServiceTypeModal
              onClose={handleClose}
              onNext={(service) => {
                setSelectedService(service);
                setStep(2);
              }}
            />
          )}
          {step === 2 && (
            <LocationModal
              selectedService={selectedService}
              onClose={handleClose}
              onBack={() => setStep(1)}
              onNext={(location, coords) => {
                setSelectedLocation(location);
                setUserCoords(coords);
                setStep(3);
              }}
            />
          )}
          {step === 3 && (
            <AvailableBranchesModal
              selectedService={selectedService}
              selectedLocation={selectedLocation}
              userCoords={userCoords}
              onClose={handleClose}
              onBack={() => setStep(2)}
            />
          )}
        </div>
      </div>
    </ModalContainer>
  );
}
