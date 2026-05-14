"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  MapPin,
  Store,
  User as UserIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { FudrLogo } from "@/components/brand/fudr-logo";
import { cn } from "@/lib/utils";

type OwnerForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  businessName: string;
};

type RestaurantForm = {
  name: string;
  ownerName: string;
  contactNumber: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  gstNumber: string;
};

type BranchForm = {
  name: string;
  contactNumber: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

const emptyOwner: OwnerForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  businessName: "",
};

const emptyRestaurant: RestaurantForm = {
  name: "",
  ownerName: "",
  contactNumber: "",
  email: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  gstNumber: "",
};

const emptyBranch: BranchForm = {
  name: "",
  contactNumber: "",
  email: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
};

const STEPS = [
  { id: 1, label: "Owner", icon: UserIcon, description: "Your account" },
  { id: 2, label: "Restaurant", icon: Store, description: "Business details" },
  { id: 3, label: "Branch", icon: MapPin, description: "First location" },
  { id: 4, label: "Review", icon: CheckCircle2, description: "Confirm & submit" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s-]{10,15}$/;
const GST_RE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const POSTAL_RE = /^[0-9]{4,10}$/;

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = React.useState(1);
  const [owner, setOwner] = React.useState<OwnerForm>(emptyOwner);
  const [restaurant, setRestaurant] = React.useState<RestaurantForm>(emptyRestaurant);
  const [branch, setBranch] = React.useState<BranchForm>(emptyBranch);
  const [singleBranch, setSingleBranch] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  // When the "single branch" checkbox flips on, mirror restaurant -> branch.
  // We re-mirror whenever restaurant fields change while the box is checked,
  // so the branch payload always matches what the user sees on step 2.
  React.useEffect(() => {
    if (!singleBranch) return;
    setBranch({
      name: restaurant.name,
      contactNumber: restaurant.contactNumber,
      email: restaurant.email,
      address: restaurant.address,
      city: restaurant.city,
      state: restaurant.state,
      postalCode: restaurant.postalCode,
      country: restaurant.country,
    });
  }, [singleBranch, restaurant]);

  function validateOwner(): Record<string, string> {
    const e: Record<string, string> = {};
    if (!owner.firstName.trim()) e.firstName = "Required";
    if (!owner.lastName.trim()) e.lastName = "Required";
    if (!owner.email.trim()) e.email = "Required";
    else if (!EMAIL_RE.test(owner.email)) e.email = "Invalid email";
    if (!owner.phone.trim()) e.phone = "Required";
    else if (!PHONE_RE.test(owner.phone)) e.phone = "Invalid phone number";
    if (!owner.password) e.password = "Required";
    else if (owner.password.length < 8) e.password = "At least 8 characters";
    if (!owner.businessName.trim()) e.businessName = "Required";
    return e;
  }

  function validateRestaurant(): Record<string, string> {
    const e: Record<string, string> = {};
    if (!restaurant.name.trim()) e.name = "Required";
    if (!restaurant.ownerName.trim()) e.ownerName = "Required";
    if (!restaurant.contactNumber.trim()) e.contactNumber = "Required";
    else if (!PHONE_RE.test(restaurant.contactNumber)) e.contactNumber = "Invalid phone number";
    if (!restaurant.email.trim()) e.email = "Required";
    else if (!EMAIL_RE.test(restaurant.email)) e.email = "Invalid email";
    if (!restaurant.address.trim()) e.address = "Required";
    if (!restaurant.city.trim()) e.city = "Required";
    if (!restaurant.state.trim()) e.state = "Required";
    if (!restaurant.postalCode.trim()) e.postalCode = "Required";
    else if (!POSTAL_RE.test(restaurant.postalCode)) e.postalCode = "Invalid postal code";
    if (!restaurant.country.trim()) e.country = "Required";
    if (!restaurant.gstNumber.trim()) e.gstNumber = "Required";
    else if (!GST_RE.test(restaurant.gstNumber.toUpperCase()))
      e.gstNumber = "Invalid GST format (e.g. 27ABCDE1234F1Z5)";
    return e;
  }

  function validateBranch(): Record<string, string> {
    if (singleBranch) return {};
    const e: Record<string, string> = {};
    if (!branch.name.trim()) e.name = "Required";
    if (!branch.contactNumber.trim()) e.contactNumber = "Required";
    else if (!PHONE_RE.test(branch.contactNumber)) e.contactNumber = "Invalid phone number";
    if (!branch.email.trim()) e.email = "Required";
    else if (!EMAIL_RE.test(branch.email)) e.email = "Invalid email";
    if (!branch.address.trim()) e.address = "Required";
    if (!branch.city.trim()) e.city = "Required";
    if (!branch.state.trim()) e.state = "Required";
    if (!branch.postalCode.trim()) e.postalCode = "Required";
    else if (!POSTAL_RE.test(branch.postalCode)) e.postalCode = "Invalid postal code";
    if (!branch.country.trim()) e.country = "Required";
    return e;
  }

  function handleNext() {
    let stepErrors: Record<string, string> = {};
    if (step === 1) stepErrors = validateOwner();
    if (step === 2) stepErrors = validateRestaurant();
    if (step === 3) stepErrors = validateBranch();
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;
    setStep((s) => Math.min(4, s + 1));
  }

  function handleBack() {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit() {
    const allErrors = {
      ...validateOwner(),
      ...validateRestaurant(),
      ...validateBranch(),
    };
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      return;
    }

    setSubmitting(true);
    setServerError(null);

    // Two payloads: one for user, one for restaurant + branches together.
    const userPayload = {
      firstName: owner.firstName.trim(),
      lastName: owner.lastName.trim(),
      email: owner.email.trim().toLowerCase(),
      phone: owner.phone.trim(),
      password: owner.password,
      businessName: owner.businessName.trim(),
    };

    const effectiveBranch: BranchForm = singleBranch
      ? {
          name: restaurant.name,
          contactNumber: restaurant.contactNumber,
          email: restaurant.email,
          address: restaurant.address,
          city: restaurant.city,
          state: restaurant.state,
          postalCode: restaurant.postalCode,
          country: restaurant.country,
        }
      : branch;

    const restaurantPayload = {
      name: restaurant.name.trim(),
      ownerName: restaurant.ownerName.trim(),
      contactNumber: restaurant.contactNumber.trim(),
      email: restaurant.email.trim().toLowerCase(),
      address: restaurant.address.trim(),
      city: restaurant.city.trim(),
      state: restaurant.state.trim(),
      postalCode: restaurant.postalCode.trim(),
      country: restaurant.country.trim(),
      gstNumber: restaurant.gstNumber.trim().toUpperCase(),
      branches: [
        {
          name: effectiveBranch.name.trim(),
          contactNumber: effectiveBranch.contactNumber.trim(),
          email: effectiveBranch.email.trim().toLowerCase(),
          address: effectiveBranch.address.trim(),
          city: effectiveBranch.city.trim(),
          state: effectiveBranch.state.trim(),
          postalCode: effectiveBranch.postalCode.trim(),
          country: effectiveBranch.country.trim(),
          isPrimary: true,
          mirroredFromRestaurant: singleBranch,
        },
      ],
    };

    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ user: userPayload, restaurant: restaurantPayload }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerError(data.message ?? "Something went wrong.");
        setSubmitting(false);
        return;
      }
      const qs = new URLSearchParams({
        userId: data.userId,
        restaurantId: data.restaurantId,
        branchId: data.branchIds[0] ?? "",
        restaurant: restaurant.name,
      });
      router.push(`/onboarding/success?${qs.toString()}`);
    } catch (err) {
      setServerError((err as Error).message);
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-warm-gradient">
      <header className="container flex h-16 items-center justify-between">
        <FudrLogo />
        <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
          ← Back to home
        </Link>
      </header>

      <div className="container max-w-3xl pb-16 pt-4">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold tracking-tight">Welcome to FUDR</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Let&apos;s set up your account, restaurant, and your first branch. Takes about 3 minutes.
          </p>
        </div>

        <Stepper currentStep={step} />

        <Card className="mt-6 p-6 md:p-8">
          {step === 1 && (
            <OwnerStep
              owner={owner}
              setOwner={setOwner}
              errors={errors}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
            />
          )}
          {step === 2 && (
            <RestaurantStep
              restaurant={restaurant}
              setRestaurant={setRestaurant}
              errors={errors}
            />
          )}
          {step === 3 && (
            <BranchStep
              branch={branch}
              setBranch={setBranch}
              singleBranch={singleBranch}
              setSingleBranch={setSingleBranch}
              errors={errors}
            />
          )}
          {step === 4 && (
            <ReviewStep
              owner={owner}
              restaurant={restaurant}
              branch={
                singleBranch
                  ? {
                      name: restaurant.name,
                      contactNumber: restaurant.contactNumber,
                      email: restaurant.email,
                      address: restaurant.address,
                      city: restaurant.city,
                      state: restaurant.state,
                      postalCode: restaurant.postalCode,
                      country: restaurant.country,
                    }
                  : branch
              }
              singleBranch={singleBranch}
            />
          )}

          {serverError && (
            <div className="mt-4 rounded-md border border-destructive/40 bg-destructive/5 px-3 py-2 text-sm text-destructive">
              {serverError}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
            <Button
              type="button"
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1 || submitting}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            {step < 4 ? (
              <Button type="button" onClick={handleNext}>
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="button" onClick={handleSubmit} disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating account…
                  </>
                ) : (
                  <>
                    Create account
                    <Check className="h-4 w-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Stepper({ currentStep }: { currentStep: number }) {
  return (
    <ol className="flex items-center gap-2">
      {STEPS.map((s, idx) => {
        const isCurrent = currentStep === s.id;
        const isDone = currentStep > s.id;
        const Icon = s.icon;
        return (
          <li key={s.id} className="flex flex-1 items-center gap-2">
            <div className="flex flex-1 flex-col items-start gap-1.5">
              <div
                className={cn(
                  "flex h-8 w-full items-center gap-2 rounded-md border px-2 text-xs transition-colors",
                  isCurrent && "border-primary bg-primary/5 text-primary",
                  isDone && "border-success/30 bg-success/5 text-success",
                  !isCurrent && !isDone && "border-border bg-background text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold",
                    isCurrent && "bg-primary text-primary-foreground",
                    isDone && "bg-success text-success-foreground",
                    !isCurrent && !isDone && "bg-muted text-muted-foreground",
                  )}
                >
                  {isDone ? <Check className="h-3 w-3" /> : s.id}
                </span>
                <Icon className="h-3.5 w-3.5" />
                <span className="font-medium">{s.label}</span>
              </div>
              <span className="hidden text-[10px] text-muted-foreground md:block">
                {s.description}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div
                className={cn(
                  "hidden h-px w-4 shrink-0 md:block",
                  currentStep > s.id ? "bg-success/40" : "bg-border",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs text-destructive">{message}</p>;
}

function OwnerStep({
  owner,
  setOwner,
  errors,
  showPassword,
  setShowPassword,
}: {
  owner: OwnerForm;
  setOwner: React.Dispatch<React.SetStateAction<OwnerForm>>;
  errors: Record<string, string>;
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
}) {
  return (
    <div>
      <SectionHeader
        icon={UserIcon}
        title="Tell us about you"
        subtitle="This becomes your owner login. You can invite team members later."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="First name" error={errors.firstName}>
          <Input
            value={owner.firstName}
            onChange={(e) => setOwner({ ...owner, firstName: e.target.value })}
            placeholder="Riya"
            autoComplete="given-name"
          />
        </Field>
        <Field label="Last name" error={errors.lastName}>
          <Input
            value={owner.lastName}
            onChange={(e) => setOwner({ ...owner, lastName: e.target.value })}
            placeholder="Sharma"
            autoComplete="family-name"
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input
            type="email"
            value={owner.email}
            onChange={(e) => setOwner({ ...owner, email: e.target.value })}
            placeholder="riya@yourbrand.com"
            autoComplete="email"
          />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <Input
            type="tel"
            value={owner.phone}
            onChange={(e) => setOwner({ ...owner, phone: e.target.value })}
            placeholder="+91 98765 43210"
            autoComplete="tel"
          />
        </Field>
        <Field label="Password" error={errors.password}>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={owner.password}
              onChange={(e) => setOwner({ ...owner, password: e.target.value })}
              placeholder="At least 8 characters"
              autoComplete="new-password"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </Field>
        <Field label="Business name" error={errors.businessName}>
          <Input
            value={owner.businessName}
            onChange={(e) => setOwner({ ...owner, businessName: e.target.value })}
            placeholder="Saffron Hospitality Pvt. Ltd."
            autoComplete="organization"
          />
        </Field>
      </div>
    </div>
  );
}

function RestaurantStep({
  restaurant,
  setRestaurant,
  errors,
}: {
  restaurant: RestaurantForm;
  setRestaurant: React.Dispatch<React.SetStateAction<RestaurantForm>>;
  errors: Record<string, string>;
}) {
  return (
    <div>
      <SectionHeader
        icon={Store}
        title="Restaurant details"
        subtitle="The brand-level info that anchors all your branches and loyalty programs."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Restaurant name" error={errors.name}>
          <Input
            value={restaurant.name}
            onChange={(e) => setRestaurant({ ...restaurant, name: e.target.value })}
            placeholder="Saffron House"
          />
        </Field>
        <Field label="Restaurant owner name" error={errors.ownerName}>
          <Input
            value={restaurant.ownerName}
            onChange={(e) => setRestaurant({ ...restaurant, ownerName: e.target.value })}
            placeholder="Riya Sharma"
          />
        </Field>
        <Field label="Contact number" error={errors.contactNumber}>
          <Input
            type="tel"
            value={restaurant.contactNumber}
            onChange={(e) => setRestaurant({ ...restaurant, contactNumber: e.target.value })}
            placeholder="+91 98765 43210"
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input
            type="email"
            value={restaurant.email}
            onChange={(e) => setRestaurant({ ...restaurant, email: e.target.value })}
            placeholder="hello@saffronhouse.in"
          />
        </Field>
        <Field label="Address" error={errors.address} className="md:col-span-2">
          <Input
            value={restaurant.address}
            onChange={(e) => setRestaurant({ ...restaurant, address: e.target.value })}
            placeholder="221B, MI Road"
          />
        </Field>
        <Field label="City" error={errors.city}>
          <Input
            value={restaurant.city}
            onChange={(e) => setRestaurant({ ...restaurant, city: e.target.value })}
            placeholder="Jaipur"
          />
        </Field>
        <Field label="State" error={errors.state}>
          <Input
            value={restaurant.state}
            onChange={(e) => setRestaurant({ ...restaurant, state: e.target.value })}
            placeholder="Rajasthan"
          />
        </Field>
        <Field label="Postal code" error={errors.postalCode}>
          <Input
            value={restaurant.postalCode}
            onChange={(e) => setRestaurant({ ...restaurant, postalCode: e.target.value })}
            placeholder="302001"
            inputMode="numeric"
          />
        </Field>
        <Field label="Country" error={errors.country}>
          <Input
            value={restaurant.country}
            onChange={(e) => setRestaurant({ ...restaurant, country: e.target.value })}
            placeholder="India"
          />
        </Field>
        <Field label="GST number" error={errors.gstNumber} className="md:col-span-2">
          <Input
            value={restaurant.gstNumber}
            onChange={(e) =>
              setRestaurant({ ...restaurant, gstNumber: e.target.value.toUpperCase() })
            }
            placeholder="27ABCDE1234F1Z5"
            maxLength={15}
            className="font-mono uppercase"
          />
        </Field>
      </div>
    </div>
  );
}

function BranchStep({
  branch,
  setBranch,
  singleBranch,
  setSingleBranch,
  errors,
}: {
  branch: BranchForm;
  setBranch: React.Dispatch<React.SetStateAction<BranchForm>>;
  singleBranch: boolean;
  setSingleBranch: (v: boolean) => void;
  errors: Record<string, string>;
}) {
  return (
    <div>
      <SectionHeader
        icon={MapPin}
        title="First branch"
        subtitle="Each physical location is a branch. You can add more after onboarding."
      />

      <label className="mb-5 flex items-start gap-3 rounded-lg border bg-secondary/40 p-3">
        <Checkbox
          checked={singleBranch}
          onCheckedChange={(v) => setSingleBranch(v === true)}
          className="mt-0.5"
        />
        <div className="text-sm">
          <div className="font-medium">I have only one branch</div>
          <div className="text-xs text-muted-foreground">
            Use the same details as the restaurant for this branch. You can change them later.
          </div>
        </div>
      </label>

      <div
        className={cn(
          "grid gap-4 md:grid-cols-2",
          singleBranch && "pointer-events-none opacity-60",
        )}
      >
        <Field label="Branch name" error={errors.name}>
          <Input
            value={branch.name}
            onChange={(e) => setBranch({ ...branch, name: e.target.value })}
            placeholder="Saffron House — MI Road"
            disabled={singleBranch}
          />
        </Field>
        <Field label="Contact number" error={errors.contactNumber}>
          <Input
            type="tel"
            value={branch.contactNumber}
            onChange={(e) => setBranch({ ...branch, contactNumber: e.target.value })}
            placeholder="+91 98765 43210"
            disabled={singleBranch}
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input
            type="email"
            value={branch.email}
            onChange={(e) => setBranch({ ...branch, email: e.target.value })}
            placeholder="miroad@saffronhouse.in"
            disabled={singleBranch}
          />
        </Field>
        <Field label="Address" error={errors.address}>
          <Input
            value={branch.address}
            onChange={(e) => setBranch({ ...branch, address: e.target.value })}
            placeholder="221B, MI Road"
            disabled={singleBranch}
          />
        </Field>
        <Field label="City" error={errors.city}>
          <Input
            value={branch.city}
            onChange={(e) => setBranch({ ...branch, city: e.target.value })}
            placeholder="Jaipur"
            disabled={singleBranch}
          />
        </Field>
        <Field label="State" error={errors.state}>
          <Input
            value={branch.state}
            onChange={(e) => setBranch({ ...branch, state: e.target.value })}
            placeholder="Rajasthan"
            disabled={singleBranch}
          />
        </Field>
        <Field label="Postal code" error={errors.postalCode}>
          <Input
            value={branch.postalCode}
            onChange={(e) => setBranch({ ...branch, postalCode: e.target.value })}
            placeholder="302001"
            inputMode="numeric"
            disabled={singleBranch}
          />
        </Field>
        <Field label="Country" error={errors.country}>
          <Input
            value={branch.country}
            onChange={(e) => setBranch({ ...branch, country: e.target.value })}
            placeholder="India"
            disabled={singleBranch}
          />
        </Field>
      </div>
    </div>
  );
}

function ReviewStep({
  owner,
  restaurant,
  branch,
  singleBranch,
}: {
  owner: OwnerForm;
  restaurant: RestaurantForm;
  branch: BranchForm;
  singleBranch: boolean;
}) {
  return (
    <div>
      <SectionHeader
        icon={CheckCircle2}
        title="Review and submit"
        subtitle="Make sure everything looks right. You can edit any section before creating the account."
      />

      <ReviewSection title="Owner" icon={UserIcon}>
        <ReviewRow label="Name" value={`${owner.firstName} ${owner.lastName}`} />
        <ReviewRow label="Email" value={owner.email} />
        <ReviewRow label="Phone" value={owner.phone} />
        <ReviewRow label="Business" value={owner.businessName} />
        <ReviewRow label="Password" value={"•".repeat(owner.password.length)} />
      </ReviewSection>

      <ReviewSection title="Restaurant" icon={Store}>
        <ReviewRow label="Name" value={restaurant.name} />
        <ReviewRow label="Owner" value={restaurant.ownerName} />
        <ReviewRow label="Contact" value={restaurant.contactNumber} />
        <ReviewRow label="Email" value={restaurant.email} />
        <ReviewRow
          label="Address"
          value={`${restaurant.address}, ${restaurant.city}, ${restaurant.state} ${restaurant.postalCode}, ${restaurant.country}`}
        />
        <ReviewRow label="GST" value={restaurant.gstNumber} mono />
      </ReviewSection>

      <ReviewSection
        title="Branch"
        icon={MapPin}
        badge={singleBranch ? "Same as restaurant" : undefined}
      >
        <ReviewRow label="Name" value={branch.name} />
        <ReviewRow label="Contact" value={branch.contactNumber} />
        <ReviewRow label="Email" value={branch.email} />
        <ReviewRow
          label="Address"
          value={`${branch.address}, ${branch.city}, ${branch.state} ${branch.postalCode}, ${branch.country}`}
        />
      </ReviewSection>
    </div>
  );
}

function SectionHeader({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-3 border-b border-border pb-5">
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <h2 className="font-display text-lg font-bold">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="mb-1.5 block text-xs font-medium text-foreground/80">{label}</Label>
      {children}
      <FieldError message={error} />
    </div>
  );
}

function ReviewSection({
  title,
  icon: Icon,
  badge,
  children,
}: {
  title: string;
  icon: React.ElementType;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4 rounded-lg border bg-secondary/30 p-4">
      <div className="mb-3 flex items-center gap-2">
        <Icon className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-semibold">{title}</h3>
        {badge && (
          <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-medium text-accent-foreground">
            {badge}
          </span>
        )}
      </div>
      <dl className="grid gap-1.5 text-sm">{children}</dl>
    </div>
  );
}

function ReviewRow({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className={cn("col-span-2 text-sm", mono && "font-mono")}>{value || "—"}</dd>
    </div>
  );
}
