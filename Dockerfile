# المرحلة الأولى: بناء المشروع (Build Stage)
# المرحلة الأولى: بناء المشروع (Build Stage)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# لو بتستخدم Vite، الأمر بيبقى npm run build وبيطلع فولدر dist
# لو بتستخدم Create React App، الأمر بيبقى npm run build وبيطلع فولدر build
RUN npm run build

# المرحلة الثانية: التشغيل باستخدام Nginx
FROM nginx:alpine
# لو مشروعك Vite انقل من dist، لو CRA انقل من build
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
