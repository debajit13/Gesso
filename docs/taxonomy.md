# Taxonomy: painting mediums and styles

The agreed words for filtering profiles and the explore page by medium and style. Code, Firestore data and URLs use the `id`; people see the `label`.

## Mediums

| id | Label | Description |
|---|---|---|
| `oil` | Oil | Pigment mixed with oil; slow drying, rich and blendable. |
| `acrylic` | Acrylic | Fast-drying paint made with plastic polymer, used thick or thin. |
| `watercolor` | Watercolor | Transparent paint thinned with water and painted onto paper. |
| `gouache` | Gouache | Opaque, water-based paint with a flat, matte finish. |
| `ink` | Ink | Liquid ink applied with brush or pen, often in black or a few colors. |
| `tempera` | Tempera | Pigment bound with egg yolk, giving a fine, matte surface. |
| `encaustic` | Encaustic | Pigment mixed into hot beeswax and fused with heat. |
| `fresco` | Fresco | Pigment painted onto wet lime plaster so it dries into the wall. |
| `casein` | Casein | Milk-protein paint that dries to a velvety, matte finish. |
| `pastel-painting` | Pastel painting | Soft pastel worked like paint, with sticks of pure pigment. |
| `spray-paint` | Spray paint | Paint from aerosol cans, common in street and large-scale work. |
| `digital-painting` | Digital painting | Painting made with a tablet or computer instead of physical paint. |
| `encaustic-mixed-wax` | Wax and resin | Paintings built from layers of wax, resin or similar materials. |
| `mixed-media` | Mixed media | More than one material in one work, such as paint with collage or ink. |

## Styles

| id | Label | Description |
|---|---|---|
| `realism` | Realism | Subjects shown as they look in real life, in close detail. |
| `photorealism` | Photorealism | Painting so precise it looks like a photograph. |
| `impressionism` | Impressionism | Loose brushstrokes that catch light and the feeling of a moment. |
| `expressionism` | Expressionism | Bold color and distorted forms to show emotion over accuracy. |
| `abstract` | Abstract | Shape, color and line with no attempt to show real objects. |
| `abstract-expressionism` | Abstract expressionism | Large, energetic abstract work made with gesture and spontaneity. |
| `minimalism` | Minimalism | Very few elements, flat color and plenty of empty space. |
| `surrealism` | Surrealism | Dreamlike scenes that mix real things in impossible ways. |
| `cubism` | Cubism | Subjects broken into geometric shapes seen from several angles. |
| `pop-art` | Pop art | Bright, graphic images drawn from advertising and popular culture. |
| `figurative` | Figurative | Work centered on the human figure or recognizable forms, not strict realism. |
| `portraiture` | Portraiture | Paintings of a person, showing their likeness or character. |
| `landscape` | Landscape | Outdoor scenes such as fields, mountains, seas and skies. |
| `still-life` | Still life | Everyday objects like fruit, flowers or bottles arranged and painted. |
| `street-art` | Street art | Work with roots in murals, graffiti and public walls. |
| `contemporary` | Contemporary | Current work that does not fit a traditional movement. |

## Adding or retiring a value

Saved profiles and paintings store ids, so an id is a permanent key.

- **Add:** pick a new id that uses only lowercase letters, digits and hyphens and appears in neither table. Add the row here first, then to the code that reads this list. Existing data needs no change.
- **Never change an id.** To fix a typo in a label or description, edit the label; the id stays as it is. If the meaning must change, retire the old id and add a new one.
- **Never reuse an id**, even after retiring it, because old data would silently change meaning.
- **Retire:** move the row to a "Retired" list below this section instead of deleting it, so old data still resolves to a label. Stop offering it in pickers and filters, but keep showing it on existing profiles and paintings. Remove it from saved data only through a planned migration.
- **Merge or rename:** retire the old id, add the new one, and migrate saved data in a separate change. Keep both ids readable until the migration has finished.
