# docker-simple-page

A simple static login page served from a Docker container (nginx:alpine).

## Project Structure

```
docker-simple-page/
├── Dockerfile            # nginx:alpine, copies site/ to the web root, exposes port 80
├── README.md             # This file
├── page-requirements.md  # Requirements spec for the login page (UI, validation, a11y)
└── site/                 # Static web content
    ├── index.html        # Login form (email/username, password, remember me, etc.)
    ├── styles.css        # Responsive styling for the login card
    ├── scripts.js        # Client-side validation, password show/hide toggle
    └── images/
        └── example_1797187764.webp
```

### What the page includes

- Email/username + password fields with labels, placeholders, and inline validation errors
- Show/hide password toggle button
- "Remember me" checkbox
- "Forgot password?" and "Sign up" links
- Client-side validation (required fields, email format, minimum password length)
- Accessibility: ARIA labels, live-region alerts, keyboard focus management
- The login submit is a **placeholder** — it simulates a failed login after 800 ms. To connect a real backend, replace the `setTimeout` block in `site/scripts.js` with a `fetch('/login', ...)` call.

## How to Build and Run

1. **Build the Docker image**

   ```bash
   docker build --no-cache -t simple-page .
   ```

2. **Run the container**

   ```bash
   docker run -d -p 8080:80 --name html-page simple-page
   ```

3. **Open in a browser**

   ```
   http://localhost:8080
   ```

## Cleanup

```bash
docker rm -f html-page        # stop & remove container
docker rmi simple-page        # remove the image (optional)
```

## Notes

- The form submits to `/login` and links to `/forgot-password` / `/signup`, but no such routes exist inside this static container — they will return 404. Pair with a backend or adjust the URLs if you need working pages.