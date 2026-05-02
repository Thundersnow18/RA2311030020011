# Notification System Design

## 1. Priority Notification Logic
* **Scoring Algorithm:** We calculate a priority score using a weighted combination of weight, severity, and recency to sort and filter the most critical alerts for the user.
* **Formula:** $\text{Score} = (w_{\text{weight}} \times \text{weight}) + (w_{\text{recency}} \times \text{timeWeight})$ where $\text{timeWeight} = \frac{1}{\text{elapsed time}}$
* **Handling High Volumes:** The items are passed through a priority queue mechanism so that unread and priority alerts can be retrieved and rendered on the screen without bottlenecks.

## 2. Scalability & Performance Approach
* **Pagination & Virtualization:** Applying cursor-based loading prevents rendering bottlenecks and reduces DOM memory usage.
* **State Management:** Using sets to track viewed notifications prevents component re-render loops and ensures that read/unread state changes are highly responsive on mobile and desktop viewports.
* **Network Throttling:** Real-time incoming alerts are batched to ensure that the application UI and logging service do not experience performance degradation.

## 3. Custom Logging Middleware
* The application routes logging payloads (including `INFO` and `ERROR` levels) to an external server via HTTP `POST` requests rather than using standard browser traces. This ensures system actions can be audited asynchronously in production environments.