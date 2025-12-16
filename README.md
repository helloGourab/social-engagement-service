# Run postgres container

```bash
docker run -d \
--name postgres-engagement-service \
-e POSTGRES_USER=myuser \
-e POSTGRES_PASSWORD=mypassword \
-e POSTGRES_DB=social_engagement \
-p 5433:5432 \
-v /home/gourab/postgres_data:/var/lib/postgresql/data \
postgres:13-trixie


docker start my-postgres


psql "postgresql://myuser:mypassword@localhost:5432/social_engagement"

```

## endpoints

### like endpoints

| Method     | Path                 | Description                                          | Required Params                                |
| ---------- | -------------------- | ---------------------------------------------------- | ---------------------------------------------- |
| **POST**   | `/api/likes`         | Like a post. Creates a `postId + userId` like entry. | **Body:** `{ userId: string, postId: string }` |
| **DELETE** | `/api/likes`         | Remove a like from a post.                           | **Body:** `{ userId: string, postId: string }` |
| **GET**    | `/api/likes/check`   | Check if user already liked a specific post.         | **Query:** `?userId=...&postId=...`            |
| **GET**    | `/api/likes/:postId` | Get total number of likes for a post.                | **Params:** `postId`                           |

### cmt endpoints

| Method     | Path                               | Description                            | Pagination Supported |
| ---------- | ---------------------------------- | -------------------------------------- | -------------------- |
| **POST**   | `/api/comments`                    | Create a comment (top-level or nested) | No                   |
| **GET**    | `/api/comments/:postId`            | Fetch top-level comments for post      | Yes                  |
| **GET**    | `/api/comments/replies/:commentId` | Fetch replies of a comment             | Yes                  |
| **PATCH**  | `/api/comments/:commentId`         | Edit a comment                         | No                   |
| **DELETE** | `/api/comments/:commentId`         | Delete a comment                       | No                   |
