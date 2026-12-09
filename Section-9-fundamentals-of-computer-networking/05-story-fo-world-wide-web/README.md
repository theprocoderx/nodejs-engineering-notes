# Lesson 05 — Story of the World Wide Web

## Overview

The **World Wide Web (WWW)** is an information system built on top of the Internet that enables users to access, publish, share, and navigate interconnected resources—such as web pages, media, documents, interactive web applications, and APIs—through web browsers.

For a **Node.js backend developer**, this lesson connects the complete request-response flow: how a browser parses a URL, uses DNS to resolve a server IP, communicates over HTTP/HTTPS, and receives HTML or data from a backend application.

---

## 1. What is the World Wide Web?

The Web is an information system operating over the Internet that links resources together.

| Technology / Layer | Responsibility                                             |
| :----------------- | :--------------------------------------------------------- |
| **HTML**           | Defines the structure and content of web pages             |
| **HTTP / HTTPS**   | Defines how clients and servers exchange web messages      |
| **URL**            | Identifies the location of a resource and how to access it |
| **Web browser**    | Requests, receives, and displays web resources             |
| **Web server**     | Receives requests and provides responses                   |
| **Internet**       | Provides the underlying network infrastructure             |

> **Important:** The Web is **not** the Internet itself. The Internet is the underlying network infrastructure, while the Web is one service built on top of it.

---

## 2. Why Was the World Wide Web Created?

In the late 1980s, the Internet already existed, but sharing and navigating information across different computers, operating systems, and formats was difficult:

- Documents lived on separate machines without a universal linking mechanism.
- Researchers had to know where files were located and deal with varying formats or manual searching.

The Web was designed to make information:

1. **Accessible** across different computers.
2. **Connected** through links to related documents.
3. **Shareable** so researchers could publish information for others.
4. **Platform-independent** across different types of computers.
5. **Easy to navigate** by following links instead of manually searching for every document.

The core idea was connecting documents via **hyperlinks** and accessing them from anywhere through a common interface.

---

## 3. Who Invented the World Wide Web?

Invented by **Sir Tim Berners-Lee** while working at **CERN** in Switzerland through a series of milestones:

- **March 1989:** Wrote _Information Management: A Proposal_, describing an Internet-based hypertext system connecting information across computers.
- **November 1990:** Formalized the project with CERN colleague Robert Cailliau (_WorldWideWeb: Proposal for a HyperText Project_).
- **Late 1990:** Built the first working Web—browser (`WorldWideWeb`), web server, and foundational technologies **HTML**, **HTTP**, and **URLs**.
- **1991:** Made web software available beyond CERN and announced the project on Internet newsgroups in August 1991.
- **30 April 1993:** CERN made the Web software royalty-free, helping developers and organizations adopt and extend it.
- **1993 onward:** Browsers such as **NCSA Mosaic** helped make the Web accessible to ordinary users.
- **1994:** Established the **World Wide Web Consortium (W3C)** to promote common Web standards and long-term development.

---

## 4. The First Website

- **Website Address:** `http://info.cern.ch`
- **First Web Page:** `http://info.cern.ch/hypertext/WWW/TheProject.html`
- **Created:** 1990 at CERN by Tim Berners-Lee
- **Purpose:** Explained what the Web was, how hypertext worked, how to access documents, and how to create a web server using hypertext links (rather than modern visual styling, animations, or complex layouts).

---

## 5. The Three Technologies That Made the Web Possible

### 5.1 HTML — Structure of a Web Page

**HTML (HyperText Markup Language)** is the standard markup language used to describe the structure and meaning of content on a web page.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My First Website</title>
  </head>

  <body>
    <h1>Welcome to the Web</h1>

    <p>This is my first web page.</p>

    <a href="[https://example.com](https://example.com)"> Visit Example </a>
  </body>
</html>
```

| HTML Element      | Purpose                         |
| :---------------- | :------------------------------ |
| `<!DOCTYPE html>` | Declares the HTML document type |
| `<html>`          | Root element of the document    |
| `<head>`          | Contains document metadata      |
| `<title>`         | Defines the browser tab title   |
| `<body>`          | Contains visible page content   |
| `<h1>`            | Defines a primary heading       |
| `<p>`             | Defines a paragraph             |
| `<a href="...">`  | Creates a hyperlink             |

- **Hypertext:** Text containing links to other documents or resources. Clicking `<a href="https://procoderx.com">Visit ProCoderX</a>` navigates the browser to that resource.
- **Distinction:** **HTML** describes structure and content, **CSS** controls presentation, and **JavaScript** adds behavior and interactivity.

---

### 5.2 HTTP — Communication Between Browser and Server

**HTTP (HyperText Transfer Protocol)** is an application-layer protocol defining how a client communicates with a server to access or manipulate resources.

#### Simplified HTTP Request

```http
GET /products HTTP/1.1
Host: example.com
Accept: text/html
```

- `GET`: HTTP method
- `/products`: Requested resource path
- `HTTP/1.1`: HTTP protocol version
- `Host`: Requested hostname
- `Accept`: Response media type the client can accept

#### Simplified HTTP Response

```http
HTTP/1.1 200 OK
Content-Type: text/html

<h1>Our Products</h1>
<p>Explore our products.</p>
```

- `200 OK`: Request succeeded
- `Content-Type`: Response contains HTML
- Response body: Content returned by the server

#### Common HTTP Methods

| Method     | Common Purpose                   |
| :--------- | :------------------------------- |
| **GET**    | Retrieve a resource              |
| **POST**   | Submit data or create a resource |
| **PUT**    | Replace a resource               |
| **PATCH**  | Partially update a resource      |
| **DELETE** | Delete a resource                |

---

### 5.3 URL — Address of a Web Resource

A **URL (Uniform Resource Locator)** identifies a resource and describes how it can be accessed:

```text
[https://www.example.com/products?id=10#details](https://www.example.com/products?id=10#details)
```

| Component             | Example           | Meaning                                            |
| :-------------------- | :---------------- | :------------------------------------------------- |
| **Scheme / Protocol** | `https`           | Scheme used to access the resource                 |
| **Hostname**          | `www.example.com` | Hostname identifying the destination               |
| **Path**              | `/products`       | Path identifying the resource                      |
| **Query string**      | `?id=10`          | Query parameter passed with the request            |
| **Fragment**          | `#details`        | Fragment identifying a section within the resource |

- **Port numbers:** A URL can also contain a port number, e.g. `https://example.com:8443/products`.
- **URL vs. DNS:** DNS resolves the **hostname** (`www.example.com`) to an IP address—not the entire URL.
- **URL vs. URI:** **URI (Uniform Resource Identifier)** is the broader concept for identifying a resource; a **URL** is a type of URI specifying location and access mechanism.

---

## 6. Difference Between the Internet and the World Wide Web

| Internet                                                     | World Wide Web                                                 |
| :----------------------------------------------------------- | :------------------------------------------------------------- |
| Global network of interconnected networks                    | Information system operating over the Internet                 |
| Provides network connectivity                                | Provides access to linked resources                            |
| Uses the Internet Protocol Suite (TCP/IP)                    | Commonly uses HTTP/HTTPS, URLs, HTML, and related technologies |
| Supports many services                                       | Is one of those services                                       |
| Includes infrastructure (routers, links, network interfaces) | Includes websites, web applications, browsers, and web servers |

Other services supported by the Internet besides the Web:

- **Email:** SMTP, IMAP, POP3
- **File transfer:** FTP and SFTP
- **Remote access:** SSH
- **Domain name resolution:** DNS
- **Web browsing:** HTTP and HTTPS
- **Real-time communication:** WebRTC and other protocols

---

## 7. How Do Web Browsers and Websites Communicate?

When entering `https://www.example.com/products` in a browser:

1. **Enter URL:** Browser identifies scheme (`https`), hostname (`www.example.com`), and path (`/products`).
2. **Resolve DNS:** Browser and OS use DNS resolution mechanisms (or cached entries) to find an IP address for `www.example.com`.
3. **Establish Connection:** Browser connects to the destination IP (typically TCP and TLS handshake for HTTPS over HTTP/1.1 or HTTP/2; QUIC over UDP for HTTP/3).
4. **Send HTTP Request:** Browser sends a request (such as `GET /products`) with request headers.
5. **Process on Server:** Web server or backend application handles the request (reading from a database, applying business logic, or retrieving a resource).
6. **Send HTTP Response:** Server returns status code, headers, and a body (HTML, JSON, image, or another resource).
7. **Render in Browser:** Browser parses HTML to build page structure, requests additional sub-resources (CSS, JavaScript, images, fonts), and renders the page.

```text
User
  |
  | Enters [https://www.example.com/products](https://www.example.com/products)
  v
Web Browser
  |
  | DNS lookup
  v
DNS Resolver
  |
  | Returns an IP address
  v
Web Browser
  |
  | Establishes connection
  | Sends HTTPS request
  v
Web Server / Node.js Backend
  |
  | Processes request
  | May query a database
  v
HTTP Response
  |
  v
Web Browser
  |
  | Parses HTML
  | Loads CSS, JavaScript, images
  | Renders the page
  v
User sees the website
```

- **Web browser (Client):** Parses URLs, initiates network requests, communicates via HTTP/HTTPS, processes HTML and CSS, executes JavaScript, displays media/resources, and manages browser storage, cookies, and caching.
- **Web server (e.g., Nginx, Apache HTTP Server, Node.js):** Receives HTTP requests and sends HTTP responses; can serve static files or forward/run application logic (authenticate users, validate data, query MongoDB, apply business logic, return JSON).

---

## 8. Practical Example: Build a Tiny HTTP Server with Node.js

Create `server.js` using Node.js without Express:

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
  });

  res.end(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>My Node.js Server</title>
      </head>
      <body>
        <h1>Hello from Node.js!</h1>
        <p>This page was sent by an HTTP server.</p>
      </body>
    </html>
  `);
});

server.listen(3000, "localhost", () => {
  console.log("Server running at http://localhost:3000");
});
```

Run it:

```bash
node server.js
```

Open `http://localhost:3000` in your browser over the **loopback** interface (`localhost`)—no public IP address or public DNS record is required.

### Inspect in Chrome DevTools

1. Open `http://localhost:3000`.
2. Press `F12`.
3. Select the **Network** tab.
4. Reload the page.
5. Select the document request.
6. Inspect **Headers** and **Response** tabs to view HTTP status, request headers, response headers, and HTML response body.

---

## 9. How This Lesson Connects to Modern Web Development

| Technology      | Developer Usage                                     |
| :-------------- | :-------------------------------------------------- |
| **HTML**        | Build accessible page structure                     |
| **CSS**         | Style and lay out interfaces                        |
| **JavaScript**  | Add frontend behavior and application logic         |
| **HTTP**        | Communicate between frontend and backend            |
| **URLs**        | Identify pages, API endpoints, and resources        |
| **DNS**         | Resolve application domains to network destinations |
| **Web servers** | Serve applications and handle incoming requests     |

```text
React Frontend
      |
      | HTTPS request
      | GET /api/products
      v
Node.js + Express Backend
      |
      | Database query
      v
MongoDB
      |
      | Product data
      v
Node.js Backend
      |
      | JSON response
      v
React Frontend
      |
      v
Displays products
```
