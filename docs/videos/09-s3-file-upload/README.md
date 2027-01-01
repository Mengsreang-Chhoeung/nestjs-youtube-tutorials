# 09. How to Upload Files to S3-Compatible Storage

[Code example](../../../examples/09-s3-file-upload/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

Your app accepts profile pictures. Someone uploads `cat.png`. The name ends in
`.png`, and the request says it is an image. Inside is a web page with a script.

If you check the name, is it accepted? **Yes.** The name and the type header are
both written by the sender.

**Before you start:** [Video 04](../04-pipes-and-validation/README.md), Node.js
24, and Docker.

## Learning Objectives

After this lesson you can:

- Explain why files belong in object storage.
- Upload a file safely.
- Share a private file with a temporary link.

## Concept Explanation

### Where should files go?

| Place | Problem |
|---|---|
| The server's disk | Lost when the server is replaced; other servers cannot see it |
| The database | Large rows make the database slow and costly to back up |
| **Object storage** | Made for files, and shared by all servers |

Object storage keeps **objects** in **buckets**. Each object has a **key**, such as
`users/1/abc.png`. Your database stores only the key.

**S3** is Amazon's storage service. Many other servers speak the same API, so the
same code works with them. We use SeaweedFS on your machine.

### Check the file

1. Limit the **size**, before the whole file fills your memory.
2. Check the **content**: PNG and JPEG files start with known bytes.
3. Choose the **name** yourself. Never use the client's.

### Private files, temporary links

Keep the bucket private. To show a picture, the server creates a **presigned
URL**: a link with a signature and an expiry time. The client downloads straight
from storage, and never sees your secret key.

Anyone who has the link can use it until it expires, so keep that time short.

### In NestJS

```ts
@UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_BYTES } }))
```

The name comes from the server:

```ts
const key = `users/${userId}/${randomUUID()}.${image.extension}`;
```

And the link expires:

```ts
const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
return getSignedUrl(this.client, command, { expiresIn: seconds });
```

This example passes the file through your server, which is simple and lets you
check it. For very large files, a client can upload straight to storage with a
presigned URL. Then you cannot check the file first.

## How It Works

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    participant S as Storage
    C->>A: upload file
    A->>A: check size and content
    A->>S: save with a new key
    C->>A: GET avatar
    A-->>C: temporary link
    C->>S: download with the link
```

## Code Example

Follow the setup in
[examples/09-s3-file-upload/](../../../examples/09-s3-file-upload/README.md).

1. `npm run plain`: the name says image, the bytes say no.
2. Start the storage and the API. Upload both sample files.
3. Open the link, then open it without the part after `?`.

## Terminology

| Term | Meaning |
|---|---|
| Object storage | A service that stores files as objects |
| Bucket | A container for objects |
| Key | The name of an object in a bucket |
| Presigned URL | A temporary link that carries permission |
| Magic bytes | The first bytes that show a file's format |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: beat the checker

Make a file that starts like a PNG and then holds a script:

```bash
printf '\x89PNG\r\n\x1a\n<script>alert(1)</script>' > tricky.png
curl -F file=@tricky.png http://localhost:3000/users/1/avatar
```

<details>
<summary>Answer</summary>

**Accepted.** Checking the first bytes stops simple fakes, not a determined
attacker. To be stricter, decode the image and save a new copy with an image
library. Always serve files with the correct content type.

</details>

### Challenge 2: the link that dies

In `storage.service.ts`, change `seconds = 60` to `seconds = 5`. Get a link, open
it, wait ten seconds, and open it again.

<details>
<summary>Answer</summary>

It works first, then returns `403` with `Request has expired`. So do not save
presigned URLs in your database. Save the **key** and make a new link each time.

</details>

### Challenge 3: where did my avatar go?

Upload an avatar, restart the server, and ask for it.

<details>
<summary>Answer</summary>

`404`. The file is still in storage, but the key was only in memory. Without the
key, your application cannot find the file. Save keys in a database.

</details>

## Recap

- Store files in object storage, and keys in the database.
- Check size and content, and choose the name yourself.
- Keep buckets private and links short-lived.

### Practice task

A new upload leaves the old picture in storage. Delete it with
`DeleteObjectCommand` after the new one is saved. You are done when, after two
uploads, the first link returns `404` and the new one returns `200`.
