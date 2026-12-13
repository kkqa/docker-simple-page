# docker-simple-page
simple html page in docker

## How to build and run

1. **Build the Docker image**

```bash
docker build --no-cache -t simple-page .
```

2. **Run the Docker container**

```bash
docker run -d -p 8080:80 --name html-page simple-page
```

3. **Open your browser** and visit:

```
http://localhost:8080
```