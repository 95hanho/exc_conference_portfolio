import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AxiosInterceptor } from "./hooks/AxiosInterceptor.jsx";
import AllLoding from "./components/AllLoding.jsx";
import Conference from "./containers/Conference.jsx";
import NotPage from "./components/NotPage.jsx";

const Change_router = () => {
	const location = useLocation();
	useEffect(() => {}, [location.pathname]);
};

function App() {
	return (
		<>
			<div className="wrapper">
				<BrowserRouter>
					<AxiosInterceptor>
						<Change_router />
						<Routes>
							<Route path="/notPage" element={<NotPage />} />
							<Route path="/:cName" element={<Conference />} />
							<Route path="/*" element={<NotPage />} />
						</Routes>
					</AxiosInterceptor>
				</BrowserRouter>
				<AllLoding />
			</div>
		</>
	);
}

export default App;
