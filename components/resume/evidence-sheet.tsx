import { sourceById } from "@/content/sources";
import { resumeClaims } from "./proof";

/** Paper only: disclosures can't open in print, so the evidence is written out after the résumé. */
export function EvidenceSheet() {
  const { open, unlinked } = resumeClaims();
  return (
    <section data-part="evidence" data-print="only" aria-labelledby="evidence-title">
      <h2 id="evidence-title">Evidence</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Claim</th>
            <th scope="col">Where to check it</th>
            <th scope="col">What this does not show</th>
          </tr>
        </thead>
        <tbody>
          {open.map((claim) => (
            <tr key={claim.id}>
              <th scope="row">{claim.short}</th>
              <td>
                {claim.sources.map((id) => {
                  const source = sourceById[id];
                  return (
                    <span key={id} data-part="source">
                      <a href={source.url}>{source.title}</a>
                      {source.ref ? <code>{source.ref}</code> : null}
                    </span>
                  );
                })}
              </td>
              <td>{claim.limit}</td>
            </tr>
          ))}
          {unlinked.map((claim) => (
            <tr key={claim.id}>
              <th scope="row">{claim.short}</th>
              <td>No public link</td>
              <td />
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
