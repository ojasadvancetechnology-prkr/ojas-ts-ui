import { useEffect, useMemo, useState } from "react";
import {
  AsYouType,
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  parsePhoneNumberFromString,
} from "libphonenumber-js";
import examples from "libphonenumber-js/mobile/examples";
import { ChevronDown, Search } from "lucide-react";

const DEFAULT_COUNTRY = "IN";

const getFlagEmoji = (countryCode) =>
  countryCode
    .toUpperCase()
    .replace(/./g, (char) =>
      String.fromCodePoint(127397 + char.charCodeAt(0))
    );

const getCountryName = (countryCode) => {
  try {
    return (
      new Intl.DisplayNames(["en"], { type: "region" }).of(countryCode) ||
      countryCode
    );
  } catch {
    return countryCode;
  }
};

export default function PhoneInput({
  value = "",
  onChange,
  error = "",
  disabled = false,
}) {
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const countries = useMemo(() => {
    return getCountries()
      .map((code) => ({
        code,
        name: getCountryName(code),
        callingCode: getCountryCallingCode(code),
      }))
      .filter(({ name, callingCode }) =>
        `${name} +${callingCode}`
          .toLowerCase()
          .includes(search.toLowerCase().trim())
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [search]);

  // Keep the selected country in sync when an E.164 number is loaded.
  useEffect(() => {
    if (!value) {
      setCountry(DEFAULT_COUNTRY);
      return;
    }

    const parsed = parsePhoneNumberFromString(value);

    if (parsed?.country) {
      setCountry(parsed.country);
    }
  }, [value]);

  const displayValue = useMemo(() => {
    if (!value) return "";

    const parsed = parsePhoneNumberFromString(value);

    if (parsed) {
      return parsed.formatNational();
    }

    return value;
  }, [value]);

  const exampleNumber = useMemo(() => {
    try {
      const example = getExampleNumber(country, examples);
      return example?.formatNational() || "";
    } catch {
      return "";
    }
  }, [country]);

  const handleCountryChange = (nextCountry) => {
    setCountry(nextCountry);
    setIsOpen(false);
    setSearch("");

    // Keep an existing local number when the user changes country.
    const digits = displayValue.replace(/\D/g, "");

    if (!digits) {
      onChange("");
      return;
    }

    const formatter = new AsYouType(nextCountry);
    const formatted = formatter.input(digits);
    const parsed = parsePhoneNumberFromString(formatted, nextCountry);

    onChange(parsed?.number || formatted);
  };

  const handlePhoneChange = (event) => {
    const input = event.target.value;

    if (!input.trim()) {
      onChange("");
      return;
    }

    // If the user explicitly starts with +, treat it as an international number.
    if (input.trim().startsWith("+")) {
      const formatter = new AsYouType();
      const formatted = formatter.input(input);
      const parsed = parsePhoneNumberFromString(formatted);

      if (parsed?.country) {
        setCountry(parsed.country);
      }

      onChange(parsed?.number || formatted);
      return;
    }

    // Otherwise format using the currently selected country.
    const formatter = new AsYouType(country);
    const formatted = formatter.input(input);
    const parsed = parsePhoneNumberFromString(formatted, country);

    onChange(parsed?.number || formatted);
  };

  return (
    <div className="phone-input-wrapper">
      <div
        className={`phone-input ${error ? "phone-input-invalid" : ""}`}
      >
        <div className="phone-country">
          <button
            type="button"
            className="phone-country-trigger"
            onClick={() => setIsOpen((open) => !open)}
            disabled={disabled}
            aria-expanded={isOpen}
            aria-label="Select country"
          >
            <span>{getFlagEmoji(country)}</span>
            <span>+{getCountryCallingCode(country)}</span>
            <ChevronDown size={15} aria-hidden="true" />
          </button>

          {isOpen && (
            <div className="phone-country-menu">
              <div className="phone-country-search">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  autoFocus
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search country..."
                  aria-label="Search country"
                />
              </div>

              <div className="phone-country-list">
                {countries.map(({ code, name, callingCode }) => (
                  <button
                    type="button"
                    key={code}
                    className={code === country ? "is-selected" : ""}
                    onClick={() => handleCountryChange(code)}
                  >
                    <span className="phone-country-flag">
                      {getFlagEmoji(code)}
                    </span>
                    <span className="phone-country-name">{name}</span>
                    <span className="phone-country-code">
                      +{callingCode}
                    </span>
                  </button>
                ))}

                {!countries.length && (
                  <div className="phone-no-results">
                    No countries found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={displayValue}
          onChange={handlePhoneChange}
          placeholder={exampleNumber || "Phone number"}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "phone-error" : undefined}
        />
      </div>

      {error && (
        <span id="phone-error" className="contact-field-error">
          {error}
        </span>
      )}
    </div>
  );
}