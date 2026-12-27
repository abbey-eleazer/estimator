import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

import { FormField } from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CompanyProfileRecord } from "@/data/db";
import {
  EMPTY_COMPANY_PROFILE,
  LOGO_SIZE_LIMITS,
  trimCompanyProfile,
  validateCompanyProfile,
  type CompanyProfileErrors,
} from "./companyProfile";
import { loadCompanyProfile, saveCompanyProfile } from "./companyProfileStore";
import { prepareLogoDataUrl } from "./logoImage";

type SaveState =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "saved" }
  | { kind: "error"; message: string };

export default function CompanyDetailsPage() {
  const [form, setForm] = useState<CompanyProfileRecord>(EMPTY_COMPANY_PROFILE);
  const [errors, setErrors] = useState<CompanyProfileErrors>({});
  const [saveState, setSaveState] = useState<SaveState>({ kind: "idle" });
  const [logoError, setLogoError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    loadCompanyProfile()
      .then((profile) => {
        if (!isActive) return;
        setForm(profile);
        setIsLoading(false);
      })
      .catch(() => {
        if (!isActive) return;
        setIsLoading(false);
        setSaveState({
          kind: "error",
          message: "This browser could not load your company details.",
        });
      });

    return () => {
      isActive = false;
    };
  }, []);

  function updateField<K extends keyof CompanyProfileRecord>(
    field: K,
    value: CompanyProfileRecord[K],
  ) {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (saveState.kind !== "idle") setSaveState({ kind: "idle" });
  }

  async function handleLogoPicked(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setLogoError("");
    try {
      updateField("logo", await prepareLogoDataUrl(file));
    } catch (error) {
      setLogoError(
        error instanceof Error ? error.message : "That file is not an image.",
      );
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = trimCompanyProfile(form);
    const nextErrors = validateCompanyProfile(cleaned);
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone) return;

    setSaveState({ kind: "saving" });
    try {
      await saveCompanyProfile(cleaned);
      setForm(cleaned);
      setSaveState({ kind: "saved" });
    } catch {
      setSaveState({
        kind: "error",
        message: "This browser could not save your changes.",
      });
    }
  }

  return (
    <div>
      <Link
        to="/"
        className="inline-flex min-h-10 items-center py-4 text-[15px] font-bold text-primary"
      >
        <ChevronLeft size={20} aria-hidden="true" />
        Home
      </Link>
      <h1>Company details</h1>

      {isLoading ? (
        <p className="text-mute">Loading…</p>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <FormField
            id="company-name"
            label="Company or painter name"
            value={form.name}
            onChange={(value) => updateField("name", value)}
            error={errors.name}
            autoComplete="organization"
            required
          />
          <FormField
            id="company-phone"
            label="Phone"
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(value) => updateField("phone", value)}
            error={errors.phone}
            autoComplete="tel"
            required
          />
          <FormField
            id="company-address"
            label="Address"
            value={form.address}
            onChange={(value) => updateField("address", value)}
            autoComplete="street-address"
          />
          <FormField
            id="company-contact"
            label="Contact"
            value={form.contact}
            onChange={(value) => updateField("contact", value)}
            hint="Contact person, WhatsApp or a second number."
          />

          <h2>Payment details</h2>
          <FormField
            id="momo-number"
            label="MoMo number"
            type="tel"
            inputMode="tel"
            value={form.momoNumber}
            onChange={(value) => updateField("momoNumber", value)}
          />
          <FormField
            id="momo-account-name"
            label="MoMo account name"
            value={form.momoAccountName}
            onChange={(value) => updateField("momoAccountName", value)}
          />

          <h2>Logo</h2>
          <div className="my-3.5">
            <Label htmlFor="company-logo">Logo image</Label>
            <Input
              id="company-logo"
              type="file"
              accept="image/*"
              onChange={handleLogoPicked}
              className="mt-1.5 py-2 file:mr-3 file:rounded-[10px] file:border-0 file:bg-muted file:px-3 file:py-1.5 file:text-[0.85rem] file:font-bold"
            />
            <p className="mt-1 text-[0.8rem] text-mute">
              Optional. The image is shrunk to fit 512 px.
            </p>
            {logoError ? (
              <p
                role="alert"
                className="mt-1 text-[0.8rem] font-semibold text-red"
              >
                {logoError}
              </p>
            ) : null}
          </div>

          {form.logo ? (
            <div className="my-3.5 rounded-[14px] border border-line bg-card p-4">
              <img
                src={form.logo}
                alt="Company logo preview"
                className="block max-w-full object-contain"
                style={{ maxHeight: form.logoSize }}
              />
              <Button
                type="button"
                variant="ghost"
                className="mt-2 min-h-11 px-2 text-red"
                onClick={() => updateField("logo", "")}
              >
                Remove logo
              </Button>
            </div>
          ) : null}

          <div className="my-3.5">
            <Label htmlFor="logo-size">
              Logo size on estimates: {form.logoSize} px
            </Label>
            <input
              id="logo-size"
              type="range"
              min={LOGO_SIZE_LIMITS.min}
              max={LOGO_SIZE_LIMITS.max}
              value={form.logoSize}
              onChange={(event) =>
                updateField("logoSize", Number(event.target.value))
              }
              className="mt-2 w-full accent-primary"
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={saveState.kind === "saving"}
          >
            {saveState.kind === "saving" ? "Saving…" : "Save details"}
          </Button>
          <p
            role="status"
            aria-live="polite"
            className={
              saveState.kind === "error"
                ? "mt-3 text-[0.9rem] font-bold text-red"
                : "mt-3 text-[0.9rem] font-bold text-green"
            }
          >
            {saveState.kind === "saved"
              ? "Details saved."
              : saveState.kind === "error"
                ? saveState.message
                : ""}
          </p>
        </form>
      )}
    </div>
);
}
