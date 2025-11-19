# Stage 1: Build
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

# Copy solution file
COPY task-api.sln .

# Copy project file
COPY task-api/task-api.csproj task-api/

# Restore dependencies
RUN dotnet restore task-api/task-api.csproj

# Copy all source code
COPY . .

# Build the application
WORKDIR /src/task-api
RUN dotnet build task-api.csproj -c Release -o /app/build

# Stage 2: Publish
FROM build AS publish
RUN dotnet publish task-api.csproj -c Release -o /app/publish /p:UseAppHost=false

# Stage 3: Runtime
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app

# Install curl for healthcheck
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

# Copy published application
COPY --from=publish /app/publish .

# Expose port
EXPOSE 5291

# Set environment variables (can be overridden by docker-compose)
ENV ASPNETCORE_URLS=http://+:5291
ENV ASPNETCORE_ENVIRONMENT=Production

# Run the application
ENTRYPOINT ["dotnet", "task-api.dll"]
