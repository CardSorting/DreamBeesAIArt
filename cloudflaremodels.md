{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "additionalProperties": false,
  "properties": {
    "height": {
      "description": "Height of the generated image in pixels (minimum 64). Omit to let BFL pick.",
      "maximum": 9007199254740991,
      "minimum": 64,
      "type": "integer"
    },
    "input_images": {
      "description": "Up to 8 reference images for editing or multi-image composition. Each entry is an HTTPS URL or a data:image/...;base64,... URI.",
      "items": {
        "type": "string"
      },
      "maxItems": 8,
      "type": "array"
    },
    "output_format": {
      "description": "Output image format. Defaults to jpeg.",
      "enum": [
        "jpeg",
        "png",
        "webp"
      ],
      "type": "string"
    },
    "prompt": {
      "description": "Text prompt for image generation or editing.",
      "type": "string"
    },
    "safety_tolerance": {
      "description": "Tolerance for input/output moderation. 0 is the strictest, 5 the most permissive. Defaults to 2.",
      "maximum": 5,
      "minimum": 0,
      "type": "integer"
    },
    "seed": {
      "description": "Optional seed for reproducible generation.",
      "maximum": 9007199254740991,
      "minimum": -9007199254740991,
      "type": "integer"
    },
    "width": {
      "description": "Width of the generated image in pixels (minimum 64). Omit to let BFL pick.",
      "maximum": 9007199254740991,
      "minimum": 64,
      "type": "integer"
    }
  },
  "required": [
    "prompt"
  ],
  "type": "object"
}{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "additionalProperties": false,
  "properties": {
    "image": {
      "description": "URL to the generated image",
      "format": "uri",
      "type": "string"
    }
  },
  "required": [
    "image"
  ],
  "type": "object"
  const response = await env.AI.run(
  'black-forest-labs/flux-2-max',
  {
    prompt:
      'A cat on its back legs running like a human is holding a big silver fish with its arms. The cat is running away from the shop owner and has a panicked look on his face. The scene is situated in a crowded market.',
    height: 2048,
    width: 1440,
  },
)
console.log(response)
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-2-max",
  "input": {
    "prompt": "A cat on its back legs running like a human is holding a big silver fish with its arms. The cat is running away from the shop owner and has a panicked look on his face. The scene is situated in a crowded market.",
    "height": 2048,
    "width": 1440
  }
}'
}