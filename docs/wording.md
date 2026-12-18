# Wording guide

Short, warm, and plain. This follows the Writing and Empty state parts of `DESIGN.md`. Use these texts as written, so every screen sounds the same.

## Rules for every message

- Say what happened, then what to do next.
- Never blame the reader. Talk about the thing that went wrong, not the person.
- Use everyday words. No codes, no jargon.
- Buttons name their action: "Upload painting", not "Submit".
- Keep it to one or two short sentences.

## Error messages

| When | Message |
|---|---|
| Wrong password | That password doesn't match this account. Try again, or reset your password. |
| Email already used | There's already an account with this email. Log in instead, or use a different email. |
| Username taken | That username belongs to someone else. Try another one. |
| Image too large | That image is bigger than 20 MB. Choose a smaller file, or shrink it and try again. |
| Wrong image type | We can only show JPG, PNG or WebP images. Choose a file in one of those types. |
| Upload interrupted | Your upload stopped before it finished. Check your connection, then upload again. |
| No connection | You're offline right now. Check your connection and we'll try again. |
| Not allowed | This page is only open to its owner. Go back to your own profile to keep going. |

## Empty states

Each has a heading with one heavy word in bold, one sentence, and one button.

### No paintings yet
- **Heading:** Your first **painting**
- **Sentence:** Add a painting and it will show up on your profile.
- **Button:** Upload painting

### Empty feed
- **Heading:** A quiet **feed**
- **Sentence:** Follow a few painters and their new work will appear here.
- **Button:** Find painters

### No search results
- **Heading:** Nothing **found**
- **Sentence:** Try a different word, or look through all paintings.
- **Button:** Explore paintings

### No messages
- **Heading:** No **messages** yet
- **Sentence:** Start a chat with a painter whose work you like.
- **Button:** Find painters

### No saved paintings
- **Heading:** Nothing **saved**
- **Sentence:** Save the paintings you love and they will wait for you here.
- **Button:** Explore paintings

## Do and do not

**Do** say what happened and how to fix it.
- "Your upload stopped before it finished. Check your connection, then upload again."

**Do not** blame the reader.
- "You entered the wrong password."

**Do** use plain words.
- "You're offline right now."

**Do not** use technical words.
- "Network request failed (error 503)."

**Do** name the action on a button.
- "Upload painting", "Find painters"

**Do not** use vague button labels.
- "Submit", "OK", "Click here"

**Do** keep it warm and short.
- "Nothing saved. Save the paintings you love and they will wait for you here."

**Do not** shout or apologise at length.
- "ERROR! We are so sorry, something has gone terribly wrong!"
