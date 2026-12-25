# 1. The React site
FROM node:24-slim AS frontend
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-fund --no-audit
COPY frontend/ ./
RUN npm run build

# 2. The Spring Boot jar, with the site inside
FROM maven:3.9-eclipse-temurin-21 AS backend
WORKDIR /app/backend
COPY backend/pom.xml ./
COPY backend/.mvn/docker-settings.xml ./
COPY backend/src ./src
COPY --from=frontend /app/frontend/dist /app/frontend/dist
COPY --from=frontend /app/frontend/src/config /app/frontend/src/config
# Google's copy of Maven Central first, then Maven Central itself
RUN build="mvn -B -q package -DskipTests -Dskip.installnodenpm -Dskip.npm"; \
    $build -s docker-settings.xml || (sleep 20 && $build)

# 3. Only what is needed to run it
FROM eclipse-temurin:21-jre
RUN useradd --system bugzero
USER bugzero
WORKDIR /app
COPY --from=backend /app/backend/target/bugzero-site.jar app.jar
# sized for a small server with 512 MB
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=50 -XX:+UseSerialGC"
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
