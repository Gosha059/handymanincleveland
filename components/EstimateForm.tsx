"use client";

import {
  useState,
  useEffect,
  useRef,
  type FormEvent,
  type ChangeEvent,
} from "react";

import {
  ArrowUpRight,
  Camera,
  X,
  LoaderCircle,
} from "lucide-react";

import { clearFieldError } from "../lib/forms";
import { uploadPhotos } from "../lib/cloudinary";
import { CldUploadWidget } from 'next-cloudinary';

const MAX_PHOTOS = 5;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

type Status = "idle" | "uploading" | "sending" | "success" | "error";

export default function EstimateForm({ service = "" }) {
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [status, setStatus] = useState<Status>("idle");


  const fileInput = useRef<HTMLInputElement>(null);

  const isLoading = status === "uploading" || status === "sending";

  useEffect(() => {
    const urls = photos.map((file) => URL.createObjectURL(file));

    setPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [photos]);

  function handlePhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);

    event.target.value = "";

    setPhotoError("");
    setStatus("idle");

    if (photos.length + files.length > MAX_PHOTOS) {
      setPhotoError("You can add up to 5 photos.");
      return;
    }

    const accepted = [...photos];

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setPhotoError("Please use JPG, PNG or WebP images.");
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        setPhotoError("Each photo must be under 10 MB.");
        return;
      }

      const duplicate = accepted.some(
        (photo) =>
          photo.name === file.name &&
          photo.size === file.size &&
          photo.lastModified === file.lastModified
      );

      if (!duplicate) {
        accepted.push(file);
      }
    }

    setPhotos(accepted);
  }

  function removePhoto(index: number) {
    setPhotos((previous) =>
      previous.filter((_, i) => i !== index)
    );

    setPhotoError("");
    setStatus("idle");
  }

  async function prepareEstimate(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isLoading) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const zipCode = String(formData.get("zipCode") ?? "").trim();
    const job = String(formData.get("job") ?? "").trim();

    const nameInput = form.elements.namedItem("name");
    const phoneInput = form.elements.namedItem("phone");

    if (
      !(nameInput instanceof HTMLInputElement) ||
      !(phoneInput instanceof HTMLInputElement)
    ) return;

    const digits = phone.replace(/\D/g, "");

    const validPhone =
      /^[+0-9().\s-]+$/.test(phone) &&
      digits.length >= 7 &&
      digits.length <= 15;

    nameInput.setCustomValidity(
      name ? "" : "Enter your name."
    );

    phoneInput.setCustomValidity(
      validPhone ? "" : "Enter a valid phone number."
    );

    if (!form.reportValidity()) return;

   try {
  setPhotoError("");

  let photoUrls: string[] = [];

  if (photos.length) {
    setStatus("uploading");

    console.log("STEP 1: Uploading photos", photos.length);

    photoUrls = await uploadPhotos(photos);

    console.log("STEP 2: Uploaded photos", photoUrls.length);
  }

  setStatus("sending");

  console.log("STEP 3: Sending request");

  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      phone,
      zipCode,
      job,
      photos: photoUrls,
    }),
  });

  if (!response.ok) {
    const error = await response.text();

    console.error("API ERROR:", response.status, error);

    throw new Error(`Request failed: ${response.status}`);
  }

  console.log("STEP 4: Success");

  form.reset();
  setPhotos([]);
  setStatus("success");

} catch (error) {
  console.error("FORM ERROR:", error);

  setStatus("error");
}
  }

  return (
    <form
      className="estimate-form"
      onSubmit={prepareEstimate}
      onInput={(event) => {
        clearFieldError(event);

        if (!isLoading) {
          setStatus("idle");
        }
      }}
      aria-label="Request a free estimate"
      aria-busy={isLoading}
    >
      <label>
        Name
        <input
          name="name"
          autoComplete="name"
          maxLength={100}
          required
          disabled={isLoading}
          placeholder="Your name"
        />
      </label>

      <label>
        Phone number
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={28}
          required
          disabled={isLoading}
          placeholder="Your phone number"
        />
      </label>

      <label>
        ZIP code
        <input
          name="zipCode"
          type="text"
          autoComplete="postal-code"
          pattern="[0-9]{5}(-[0-9]{4})?"
          maxLength={10}
          required
          disabled={isLoading}
          placeholder="Your ZIP code"
        />
      </label>

      <label className="full">
        Project details <span>(optional)</span>

        <textarea
          name="job"
          rows={3}
          maxLength={800}
          defaultValue={service}
          disabled={isLoading}
          placeholder="What can we help you with?"
        />
      </label>

      <div className="photo-section full">
        <div className="photo-heading">
          <span>
            Project photos <small>(optional)</small>
          </span>

          <small>{photos.length} / {MAX_PHOTOS}</small>
        </div>

        <input
          ref={fileInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          disabled={isLoading}
          onChange={handlePhotos}
        />

        {photos.length < MAX_PHOTOS && (
          <button
            type="button"
            className="photo-upload"
            disabled={isLoading}
            onClick={() => fileInput.current?.click()}
          >
            <Camera size={26} />

            <strong>Add photos</strong>

            <small>JPG, PNG or WebP · Up to 10 MB each</small>
          </button>
        )}

        {previews.length > 0 && (
          <div className="photo-previews">
            {previews.map((url, index) => (
              <div className="photo-preview" key={url}>
                <img
                  src={url}
                  alt={`Project photo ${index + 1}`}
                />

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => removePhoto(index)}
                  aria-label={`Remove photo ${index + 1}`}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        {photoError && (
          <small className="form-error" role="alert">
            {photoError}
          </small>
        )}

        <small>
          Photos help us provide a more accurate estimate.
        </small>
      </div>

      <div className="form-actions full">
        <button
          className="btn primary"
          type="submit"
          disabled={isLoading}
        >
          {status === "uploading"
            ? "Uploading photos..."
            : status === "sending"
              ? "Sending..."
              : "Get Free Estimate"}

          {isLoading ? (
            <LoaderCircle className="spinner" size={20} />
          ) : (
            <ArrowUpRight size={20} />
          )}
        </button>

        <small aria-live="polite">
          {status === "idle" &&
            "No payment required. No obligation."}

          {status === "success" &&
            "Thank you! We'll contact you shortly."}

          {status === "error" &&
            "Something went wrong. Please try again."}
        </small>
      </div>
    </form>
  );
}