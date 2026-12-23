"use client";

import { locationSearchBarContent } from "@/content/LandingPanel/FindNearby/locationSearchBar";
import { Loader2, MapPin } from "lucide-react";

interface LocationSearchBarProps {
  onSearch: (location: string) => void;
  loading: boolean;
  error: string | null;
  buttonLabel: string;
}

export function LocationSearchBar({
  onSearch,
  loading,
  error,
  buttonLabel,
}: LocationSearchBarProps) {
  return (
    <form
      role="search"
      aria-label={locationSearchBarContent.searchLabel}
      aria-busy={loading}
      onSubmit={(event) => {
        event.preventDefault();
        const field = event.currentTarget.elements.namedItem("location") as HTMLInputElement;
        const location = field.value.trim();
        if (!location) return;
        field.blur();
        onSearch(location);
      }}
    >
      <div className="flex items-center gap-2 rounded-full border border-line bg-surface p-1.5 pl-4 shadow-lg focus-within:ring-2 focus-within:ring-search-action sm:gap-3 sm:pl-5">
        <MapPin className="size-5 shrink-0 text-muted" aria-hidden />
        <input
          type="search"
          name="location"
          required
          maxLength={160}
          placeholder={locationSearchBarContent.placeholder}
          aria-label={locationSearchBarContent.locationLabel}
          className="min-w-0 flex-1 bg-transparent text-base font-medium text-foreground outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          className="flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-search-action px-4 text-sm font-bold text-surface transition-colors hover:bg-search-hover sm:px-5"
        >
          {loading && <Loader2 aria-label={locationSearchBarContent.searching} className="size-4 animate-spin" />}
          {buttonLabel}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 w-fit rounded-detail bg-surface px-4 py-2 text-sm shadow-md">
          {error}
        </p>
      )}
    </form>
  );
}
