FROM node:20-bullseye AS builder
WORKDIR /app
COPY backend/package*.json ./backend/
RUN cd backend && npm install --omit=dev

FROM node:20-bullseye-slim AS runner
WORKDIR /app

RUN mkdir -p /data

COPY --from=builder /app/backend/node_modules ./backend/node_modules
COPY backend/server.js backend/parser.js backend/db.js ./backend/
COPY public/ ./public/
COPY practice-exam/ ./practice-exam/

ENV DB_PATH=/data/quiz.db
ENV NODE_ENV=production

EXPOSE 3000
VOLUME ["/data"]

CMD ["node", "backend/server.js"]
