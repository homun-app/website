/** Explanatory website data, not an implementation of Engramma's search engine. */
export const ENGRAMMA_EMBEDDING_MODEL = {
  id: "granite-embedding-97m-multilingual-r2",
  name: "IBM Granite R2",
  parameters: "97M",
  downloadMb: 420,
  dimensions: 384,
  commands: [
    "engramma model pull granite-embedding-97m-multilingual-r2",
    "engramma model use granite-embedding-97m-multilingual-r2",
    "engramma embed",
  ],
} as const;

export const ENGRAMMA_ENGINE_STEPS = [
  {
    id: "download",
    label: "Download once",
    title: "The engine is built in. The weights are not.",
    description: "Download the Granite embedding model once, with a SHA-256 check. Its weights stay on your computer. No account, API key or model service is required.",
    command: ENGRAMMA_EMBEDDING_MODEL.commands[0],
  },
  {
    id: "index",
    label: "Index your notes",
    title: "Readable notes. Searchable meaning.",
    description: "Activate the model and embed your existing notes. Granite turns text into 384-dimensional vectors, locally on your CPU. New notes are embedded as they arrive; your Markdown remains readable.",
    command: `${ENGRAMMA_EMBEDDING_MODEL.commands[1]}\n${ENGRAMMA_EMBEDDING_MODEL.commands[2]}`,
  },
  {
    id: "search",
    label: "Find the context",
    title: "A different language. The same meaning.",
    description: "The same model embeds your question. Engramma combines semantic matches with word search, the entity graph and time, and returns notes with their sources and reasons. Your assistant uses that context to answer.",
    command: 'engramma search "moved house"',
  },
] as const;

export type EngineStepId = (typeof ENGRAMMA_ENGINE_STEPS)[number]["id"];

export const ENGRAMMA_EXAMPLE_NOTE = {
  title: "Claudio abita a Milano",
  body: "Claudio ha traslocato a [[Milano]] con [[Gaia]] a settembre 2026.",
  source: "user",
  validFrom: "2026-09-01",
} as const;

// This example deliberately shares neither words nor named entities with its query.
// It illustrates the README's before/after example, not a live search or a score.
export function getEmbeddingExample(modelReady: boolean) {
  return modelReady
    ? { found: true, branch: "vector", note: ENGRAMMA_EXAMPLE_NOTE }
    : { found: false, branch: null, note: null };
}
