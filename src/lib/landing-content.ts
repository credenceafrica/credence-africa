/**
 * Consultation page link that preselects an area of interest in its form. `consult` is an existing
 * key from `consultationInterests`: never invent or rename keys, child sites rely on them. `topic`
 * also fills in the choice or product that goes with it.
 */
export const consultHref = (consult?: string, topic?: string) =>
  consult ? `/consult?consult=${consult}${topic ? `&topic=${encodeURIComponent(topic)}` : ""}` : "/consult";
