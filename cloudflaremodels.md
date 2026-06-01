{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "additionalProperties": false,
  "properties": {
    "negative_prompt": {
      "type": "string"
    },
    "prompt": {
      "type": "string"
    },
    "size": {
      "pattern": "^\\d+x\\d+$",
      "type": "string"
    }
  },
  "required": [
    "prompt"
  ],
  "type": "object"
}
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "additionalProperties": false,
  "properties": {
    "image": {
      "format": "uri",
      "type": "string"
    }
  },
  "required": [
    "image"
  ],
  "type": "object"
}
const response = await env.AI.run(
  'alibaba/wan-2.6-image',
  { prompt: 'A golden retriever puppy playing in autumn leaves' },
)
console.log(response)