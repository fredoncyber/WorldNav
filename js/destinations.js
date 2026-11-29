export const normalize = value => String(value ?? "").normalize("NFKD")
        .replace(/\p{M}/gu, "").toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
      export const matches = (name, query) => {
        const n = normalize(name), q = normalize(query);
        return Boolean(q) && (" " + n + " ").includes(" " + q + " ");
      };
