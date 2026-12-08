/** Resolve an app-owned hash without changing or rewriting browser history. */
export function resolveTopicId(hash, topicIds) {
  const requested = hash.startsWith("#") ? hash.slice(1) : "";
  return topicIds.includes(requested) ? requested : topicIds[0];
}
