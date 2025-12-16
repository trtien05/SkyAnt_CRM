# Route Pages, Hooks, and Components

This document summarizes the page components, supporting hooks, and notable child components used for each Next.js route in the application. Paths are shown relative to `src/app`.

## Top-Level Routes

### `/` → `page.tsx`
- **Purpose:** Immediately redirects users to the admin dashboard.
- **Key APIs:** Uses `redirect` from `next/navigation` in the default page component.

### `/login` → `login/page.tsx`
- **Purpose:** Client-side login form with optional credential persistence.
- **Hooks:** `useEffect`, `useState` for mount/loader handling and localStorage persistence; `useAuth` for authentication; `useRouter` for navigation.
- **Components:** Ant Design `Form`, `Input`, `Checkbox`, and `Spin`; `loginApi` for authentication calls; `notify` for error messaging.

### `/users` → `users/page.tsx`
- **Purpose:** Demonstrates backend integration for user management with fallback to mock data.
- **Hooks:** None beyond React function component.
- **Components:** Ant Design `Typography`, `Space`, `Alert`; shared `UserList` component for API-backed listing.

## Admin Shell

### `/admin` → `admin/layout.tsx`
- **Purpose:** Secured admin layout with navigation shell.
- **Hooks:** None beyond layout composition.
- **Components:** `ProtectedRoute` guard, `Sidebar`, `MainHeader`, and Ant Design `Layout/Content` wrappers; sets global sidebar width CSS variables.

### `/admin` (dashboard) → `admin/page.tsx`
- **Purpose:** Overview dashboard with KPI cards and multiple analytic widgets.
- **Hooks:** `useState`, `useEffect` for mounting and fetching stats from dashboard APIs.
- **Components:** Ant Design `Card`, `Row`, `Col`, `Statistic`, `Spin`; dashboard widgets `RevenueDashboard`, `NearByOrder`, `TopCTV`, `ServiceOrderDashboard`, and `UserDashBoard` fed by total user/partner/order/revenue API calls.

## Admin Feature Routes

### Customers
- **`/admin/customers` → `customers/page.tsx`:** Customer management shell showing a `CreateUser` modal and `ListUserWithAPI` grid; uses `useState` to control modal visibility.
- **`/admin/customers/[id]` → `customers/[id]/page.tsx`:** Customer detail view toggling orders, transactions, and like/ban lists with `Segmented`; uses `useParams` for lookup, `useRouter` for fallback navigation, mock data for orders/transactions, and `UpdateUser` modal for editing.
- **`/admin/customers/api-demo` → `customers/api-demo/page.tsx`:** API-integration demo wrapping `ListUserWithAPI` with explanatory copy and Ant Design `Alert`/`Card`.

### Partners
- **`/admin/partners` → `partners/page.tsx`:** Partner list with `PartnerList` table and `CreatePeople` modal; uses Ant Design `Form` with `useState` to open/close the modal and stubbed delete/submit handlers.
- **`/admin/partners/[id]` → `partners/[id]/page.tsx`:** Partner detail view mirroring customer detail structure but adding `Reviews`; uses `useParams`, `useRouter`, and `UpdateUser` for edits.
- **`/admin/partners/groups` → `partners/groups/page.tsx`:** Group management page using `GroupPartner` listing and `AddGroupModal`; toggles modal visibility with `useState`.

### Services
- **`/admin/services` → `services/page.tsx`:** Personal services list sourced from `mockServices`, rendered via shared `ServiceList`; `useRouter` drives navigation to the create form.
- **`/admin/services/businessservices` → `services/businessservices/page.tsx`:** Business services list using `mockBusinessServices` with the same `ServiceList` renderer.
- **`/admin/services/create` → `services/create/page.tsx`:** Comprehensive service creation form with nested optional services and equipment; heavy Ant Design form controls, multiple `useState` hooks for managing form segments and image previews.
- **`/admin/services/[id]` → `services/[id]/page.tsx`:** Service detail page that loads from combined mock datasets, renders `ServicePackComponent`, `EquipmentComponent`, and `OptionalServiceComponent`, and opens `AddServicePackModal` to append new packs.

### Orders
- **`/admin/orders` → `orders/page.tsx`:** Order list shell rendering shared `OrderList` component within Ant Design cards.
- **`/admin/orders/[id]` → `orders/[id]/page.tsx`:** Static order detail view built from `mockOrderData`, with Ant Design `Card`, `Table`, and update modals for addresses and assignments.
- **`/admin/orders/create-customer-order` → `orders/create-customer-order/page.tsx`:** Customer order creation wizard using a custom `useCustomerOrderForm` hook defined inline to track selected service, optionals, equipment, pricing, and scheduling.
- **`/admin/orders/create-business-order` → `orders/create-business-order/page.tsx`:** Business order builder managing a list of service items (`useState`) with add/edit/delete controls and payment metadata.

### Account Balances
- **`/admin/wallets` → `wallets/page.tsx`:** Account balance transaction dashboard with filtering (`useState`, `useMemo`), summary statistics, export utilities, and `CreateTransactionModal` for adding entries.
- **`/admin/wallets/other` → `wallets/other/page.tsx`:** Auxiliary income/expense tracker managing payment record rows, filter controls, and CRUD modals with Ant Design forms and `useState`.

### Banners, News, Promotions
- **`/admin/banners` → `banners/page.tsx`:** Banner management cards wrapping the `BannerList` component.
- **`/admin/news` → `news/page.tsx`:** News management shell displaying `NewsFeed` inside styled cards.
- **`/admin/promotions` → `promotions/page.tsx`:** Thin wrapper rendering `PromotionList` component for promotions management.

### Applications
- **`/admin/applications` → `applications/page.tsx`:** Application review console with tabbed filters (`useState`/`useEffect`) over `mockApplications`, Ant Design table layout, and action menus.

### Customer Service
- **`/admin/customer-service` → `customer-service/page.tsx`:** Customer reviews page rendering `Reviews` component with `mockReviews` data.

### Penalties
- **`/admin/penalties` → `penalties/page.tsx`:** Penalty tracking dashboard using `useState`/`useEffect` to filter `mockPenalties`, action dropdowns, and `CreatePenalty` modal for new records.

### Settings
- **`/admin/settings` → `settings/page.tsx`:** Placeholder settings screen with descriptive copy and “in development” banner.
