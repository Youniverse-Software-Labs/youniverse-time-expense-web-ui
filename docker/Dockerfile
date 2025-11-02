FROM node:18-alpine AS build
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build -- --base-href=/time/

FROM nginx:stable
COPY --from=build /app/dist/timeexpenseclient/ /usr/share/nginx/html
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
