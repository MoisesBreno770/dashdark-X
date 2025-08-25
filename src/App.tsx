import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { DashboardReportsOverview } from "./pages/DashboardReportsOverview";
import { ProductsList } from "./pages/ProductsList";
import { DashboardAnalytics } from "./pages/DashboardAnalytics";
import { FeaturesWrapper } from "./pages/FeaturesWrapper";
import { FeaturesBoard } from "./pages/FeaturesBoard";
import { UsersOverview } from "./pages/UsersOverview";
import { UsersRegister } from "./pages/UsersRegister";
import { UsersCalendar } from "./pages/UsersCalendar";

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardReportsOverview />}></Route>
        <Route path="/dashboard-analytics/products-list" element={<ProductsList />}></Route>
        <Route path="/dashboard-analytics" element={<DashboardAnalytics />}></Route>
        <Route path="/features" element={<FeaturesWrapper />}></Route>
        <Route path="/features/board" element={<FeaturesBoard />}></Route>
        <Route path="/users" element={<UsersOverview />}></Route>
        <Route path="/users/register" element={<UsersRegister />}></Route>
        <Route path="/users/calendar" element={<UsersCalendar />}></Route>
      </Routes>
    </Router>
  )
}

export default App;