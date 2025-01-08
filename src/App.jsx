import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { AxiosInterceptor } from "./hooks/AxiosInterceptor.jsx";
import AllLoding from "./components/AllLoding.jsx";
import Conference from "./containers/Conference.jsx";
import NotPage from "./components/NotPage.jsx";
import { ConferenceProvider } from "./context/ConferenceProvider.jsx";
import { ApplyInfoProvider } from "./context/ApplyInfoProvider.jsx";

const Change_router = () => {
	const location = useLocation();
	useEffect(() => {}, [location.pathname]);
};

const GO_PORTFOLIO = () => {
	console.log('GO_PORTFOLIO');
	const navigate = useNavigate();
	useEffect(() => {
		navigate(`/CCF-CBH92024100710300094PV`, { replace: true });
	  }, []);
}

function App() {
	return (
		<>
			<div className="wrapper">
				<BrowserRouter basename="/conference">
					<AxiosInterceptor>
						<Change_router />
						<Routes>
							<Route path="/" element={<GO_PORTFOLIO />} />
							<Route path="/notPage" element={<NotPage />} />
							<Route
								path="/:cName"
								element={
									<ConferenceProvider>
										<ApplyInfoProvider>
											<Conference />
										</ApplyInfoProvider>
									</ConferenceProvider>
								}
							/>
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
