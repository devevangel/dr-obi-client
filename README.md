# Dr. Obi Therapy Practice Frontend

A modern, wireframe-style React frontend for Dr. Obi's therapy practice website. Built with React 18, Vite, TailwindCSS, Redux Toolkit, and React Router DOM.

## 🎯 Project Overview

This is a minimal, wireframe-style frontend that focuses on functionality and data flow. The design uses a black-and-white aesthetic with simple borders to create a pencil-drawn, wireframe look. The application is built to consume an existing backend API and provides both client-facing and admin interfaces.

## ✨ Features

### Client-Facing Features

- **Home Page**: Hero section, services overview, testimonials, and call-to-action
- **About Page**: Dr. Obi's qualifications, therapy philosophy, and specializations
- **Services Page**: Detailed service offerings, process information, and pricing
- **Booking Page**: Interactive appointment scheduling with form validation
- **Blog**: Article listing with search/filter and individual post pages
- **Contact Page**: Contact form and office information

### Admin Features (PIN Protected)

- **Dashboard**: Practice overview with statistics and quick actions
- **Content Management**: Edit homepage and about page content
- **Blog Management**: Create, edit, and manage blog posts
- **Booking Management**: View and manage client appointments
- **Availability Settings**: Configure time slots and exceptions
- **Client Management**: Manage client information and records
- **Site Settings**: Configure site-wide settings and preferences

### Technical Features

- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Form Validation**: React Hook Form with comprehensive validation
- **State Management**: Redux Toolkit for global state
- **API Integration**: Axios with interceptors and error handling
- **Protected Routes**: PIN-based admin access
- **Loading States**: Comprehensive loading and error handling
- **Toast Notifications**: User feedback with react-hot-toast

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
src/
├── components/
│   ├── common/           # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── Toast.jsx
│   ├── forms/            # Form components with validation
│   │   ├── ContactForm.jsx
│   │   ├── BookingForm.jsx
│   │   └── NewsletterForm.jsx
│   └── layout/           # Layout components
│       ├── Header.jsx
│       ├── Footer.jsx
│       ├── Layout.jsx
│       ├── AdminLayout.jsx
│       └── ProtectedRoute.jsx
├── pages/
│   ├── client/           # Client-facing pages
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Booking.jsx
│   │   ├── Blog.jsx
│   │   ├── BlogPost.jsx
│   │   └── Contact.jsx
│   └── admin/            # Admin pages
│       ├── AdminDashboard.jsx
│       ├── ContentManagement.jsx
│       ├── BlogManagement.jsx
│       ├── BookingManagement.jsx
│       ├── AvailabilitySettings.jsx
│       ├── ClientManagement.jsx
│       └── SiteSettings.jsx
├── store/
│   ├── index.js          # Redux store configuration
│   └── slices/           # Redux slices
│       ├── authSlice.js
│       ├── contentSlice.js
│       ├── blogSlice.js
│       ├── bookingSlice.js
│       ├── clientSlice.js
│       └── uiSlice.js
├── services/
│   └── api.js            # API configuration and endpoints
├── hooks/
│   └── redux.js          # Redux hooks
├── utils/
│   └── constants.js      # Application constants
└── App.jsx               # Main application component
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dr-obi-client
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🔐 Admin Access

The admin panel is protected by a PIN-based authentication system:

- **Admin URL**: `/sudo/1234/dashboard`
- **Default PIN**: `1234`

Once authenticated, you can access all admin features through the sidebar navigation.

## 🎨 Design System

### Wireframe Aesthetic

- **Colors**: Black and white only
- **Borders**: 2px solid black borders throughout
- **Typography**: Clean, readable fonts
- **Layout**: Simple, structured layouts
- **Components**: Minimal, functional design

### TailwindCSS Classes

The project uses a consistent set of TailwindCSS classes:

- `border-2 border-black` for wireframe borders
- `bg-white` and `text-black` for color scheme
- `hover:bg-black hover:text-white` for interactive elements
- Responsive grid and flexbox layouts

## 📱 Responsive Design

The application is fully responsive with:

- Mobile-first approach
- Breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Collapsible navigation on mobile
- Optimized layouts for all screen sizes

## 🔧 Configuration

### API Configuration

Update the API base URL in `src/utils/constants.js`:

```javascript
export const API_BASE_URL = "https://your-api-url.com";
```

### Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VITE_API_BASE_URL=https://your-api-url.com
VITE_APP_NAME=Dr. Obi Therapy Practice
```

## 🧪 Testing

The application includes comprehensive form validation and error handling:

- **Form Validation**: React Hook Form with custom validation rules
- **Error Boundaries**: Graceful error handling
- **Loading States**: User feedback during API calls
- **Toast Notifications**: Success and error messages

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions, please contact the development team or create an issue in the repository.

---

**Note**: This is a frontend-only application. Make sure to configure the backend API endpoints and authentication as needed for your specific use case.
