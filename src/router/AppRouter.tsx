import { Suspense } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route, Navigate,
} from "react-router-dom";
import Layout from "@/app/shared/layout/Layout.tsx";
import {TableList} from "@/app/Tables/TableList.tsx";


export default function AppRouter() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/tables" replace />} />
              <Route path="/tables"  element={<TableList/>}/>
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}
