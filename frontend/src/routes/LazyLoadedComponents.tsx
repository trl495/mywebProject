// LazyLoadedComponents.js

import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../features/dashboard/Dashboard";
import CreateUser from "../features/users/CreateUser";
import Roles from "../features/roles/Roles";
import Layout from "../components/Layout";
import UserView from "../features/users/UserView";
import UserDelete from "../features/users/UserDelete";
import UserEdit from "../features/users/UserEdit";
import RoleEdit from "../features/roles/RoleEdit";
import RoleView from "../features/roles/RoleView";
import ItemCreate from "../features/items/ItemCreate";
import ViewItem from "../features/items/ItemView";
import ItemDelete from "../features/items/ItemDelete";
import UpdateItem from "../features/items/UpdateItem";
import CreateCustomer from "../features/customers/CreateCustomer";
import ViewCustomer from "../features/customers/ViewCustomer";
import UpdatedCustomer from "../features/customers/UpdateCustomer";
import DeleteCustomer from "../features/customers/DeleteCustomer";
import CreateSale from "../features/sales/CreateSale";
import SaleList from "../features/sales/SaleList";
import CategoryBasedReport from "../features/categoryBasedReport/CategoryBasedReport";
import MyProject from "../features/myProject/MyProject";
import LoginHandle from "../features/auth/LoginHandle";
import TotalSales from "../features/totalSales/TotalSales";

const LazyLoadedComponents = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/roles" element={<Roles />} />
        <Route path="/create-user" element={<CreateUser />} />
        <Route path="/userView" element={<UserView />} />
        <Route path="/userEdit" element={<UserEdit />} />
        <Route path="/userDelete" element={<UserDelete />} />
        <Route path="/editeRole" element={<RoleEdit />} />
        <Route path="/viewRole" element={<RoleView />} />
        <Route path="/itemCreation" element={<ItemCreate />} />
        <Route path="/ViewItem" element={<ViewItem />} />
        <Route path="/itemDelete" element={<ItemDelete />} />
        <Route path="/itemUpdated" element={<UpdateItem />} />
        <Route path="/createCustomer" element={<CreateCustomer />} />
        <Route path="/ViewCustomer" element={<ViewCustomer />} />
        <Route path="/updatedCustomer" element={<UpdatedCustomer />} />
        <Route path="/deleteCustomer" element={<DeleteCustomer />} />
        <Route path="/createSale" element={<CreateSale />} />
        <Route path="/saleList" element={<SaleList />} />
        <Route path="/myProject" element={<MyProject />} />
        <Route path="/loginHandler" element={<LoginHandle />} />
        <Route path="/totalSale" element={<TotalSales />} />

        {/* Reports */}
        {[
          "Mobile",
          "Pendrive",
          "Laptop",
          "Earphone",
          "Tab",
          "Printer",
          "SysGadget",
          "Modem",
        ].map((category) => (
          <Route
            key={category}
            path={`/${category.toLowerCase()}Report`}
            element={<CategoryBasedReport categoryName={category} />}
          />
        ))}

        {/* Redirect any other path to /dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Layout>
  );
};

export default LazyLoadedComponents;
