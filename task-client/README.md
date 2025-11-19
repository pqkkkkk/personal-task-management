# Personal Task Manager - React TypeScript# React + TypeScript + Vite



Ứng dụng quản lý task cá nhân được xây dựng với React, TypeScript, Vite và Tailwind CSS.This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



## Tính năngCurrently, two official plugins are available:



- ✅ Thêm task mới- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh

- ✏️ Sửa task- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

- 🗑️ Xóa task

- ✔️ Đánh dấu hoàn thành/chưa hoàn thành## React Compiler

- 🔍 Lọc task theo trạng thái (Tất cả / Đang làm / Hoàn thành)

- 💾 Lưu trữ dữ liệu qua .NET Web API với MySQLThe React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).



## Công nghệ sử dụng## Expanding the ESLint configuration



- **Frontend Framework**: React 19If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

- **Language**: TypeScript

- **Build Tool**: Vite```js

- **Styling**: Tailwind CSSexport default defineConfig([

- **HTTP Client**: Axios  globalIgnores(['dist']),

- **Routing**: React Router DOM  {

    files: ['**/*.{ts,tsx}'],

## Cài đặt    extends: [

      // Other configs...

1. Clone repository và di chuyển vào thư mục project:

```bash      // Remove tseslint.configs.recommended and replace with this

cd task-client      tseslint.configs.recommendedTypeChecked,

```      // Alternatively, use this for stricter rules

      tseslint.configs.strictTypeChecked,

2. Cài đặt dependencies:      // Optionally, add this for stylistic rules

```bash      tseslint.configs.stylisticTypeChecked,

npm install

```      // Other configs...

    ],

3. Cấu hình API endpoint:    languageOptions: {

- Sao chép file `.env.example` thành `.env`      parserOptions: {

- Cập nhật `VITE_API_BASE_URL` với URL của API backend của bạn        project: ['./tsconfig.node.json', './tsconfig.app.json'],

        tsconfigRootDir: import.meta.dirname,

```bash      },

VITE_API_BASE_URL=https://localhost:7001/api      // other options...

```    },

  },

## Chạy ứng dụng])

```

### Development mode

```bashYou can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

npm run dev

``````js

// eslint.config.js

Ứng dụng sẽ chạy tại: http://localhost:5173import reactX from 'eslint-plugin-react-x'

import reactDom from 'eslint-plugin-react-dom'

### Build cho production

```bashexport default defineConfig([

npm run build  globalIgnores(['dist']),

```  {

    files: ['**/*.{ts,tsx}'],

### Preview production build    extends: [

```bash      // Other configs...

npm run preview      // Enable lint rules for React

```      reactX.configs['recommended-typescript'],

      // Enable lint rules for React DOM

## Cấu trúc thư mục      reactDom.configs.recommended,

    ],

```    languageOptions: {

src/      parserOptions: {

├── components/          # React components        project: ['./tsconfig.node.json', './tsconfig.app.json'],

│   ├── TaskForm.tsx    # Form thêm task mới        tsconfigRootDir: import.meta.dirname,

│   ├── TaskItem.tsx    # Component hiển thị từng task      },

│   ├── TaskList.tsx    # Danh sách tasks      // other options...

│   └── TaskFilter.tsx  # Bộ lọc tasks    },

├── services/           # API services  },

│   ├── api.ts          # Axios configuration])

│   └── taskService.ts  # Task API methods```

├── types/              # TypeScript type definitions
│   └── Task.ts         # Task interfaces
├── App.tsx             # Main App component
└── main.tsx            # Entry point
```

## API Endpoints

Ứng dụng này cần một .NET Web API với các endpoints sau:

- `GET /api/tasks` - Lấy tất cả tasks
- `GET /api/tasks/{id}` - Lấy task theo ID
- `POST /api/tasks` - Tạo task mới
- `PUT /api/tasks/{id}` - Cập nhật task
- `DELETE /api/tasks/{id}` - Xóa task
- `GET /api/tasks?isCompleted={true|false}` - Lọc tasks theo trạng thái

## Task Model

```typescript
interface Task {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt?: string;
  updatedAt?: string;
}
```

## Lưu ý

- Đảm bảo backend API đã chạy trước khi khởi động frontend
- Kiểm tra CORS settings trên backend để cho phép requests từ frontend
- Cập nhật URL API trong file `.env` nếu backend chạy ở địa chỉ khác

## Scripts

- `npm run dev` - Chạy development server
- `npm run build` - Build cho production
- `npm run preview` - Preview production build
- `npm run lint` - Chạy ESLint

## License

MIT
