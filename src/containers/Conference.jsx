import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import NotPage from "../components/NotPage";
import AppNormal from "../components/application/AppNormal";
import NoticeNormal from "../components/notice/NoticeNormal";
import Footer from "../components/Footer";
import Admin from "../components/admin/Admin";
import { ConferenceContext } from "../context/ConferenceProvider";
import { checkFileExists, imagePreload } from "../libs/file";
import styled from "@emotion/styled";

const NoticeImg = styled.div`
	background-color: ${({ bgColor }) => bgColor};
	/* 기본: PC */
	background-image: url(${({ urls }) => urls.pc});
	/* 태블릿 */
	@media (max-width: 1024px) {
		background-image: url(${({ urls }) => urls.tablet});
	}
	/* 모바일 */
	@media (max-width: 768px) {
		background-image: url(${({ urls }) => urls.mobile});
	}
`;

export default function Conference() {
	const { cName } = useParams();
	const { conferenceInfo } = useContext(ConferenceContext);
	const baseUrl = useMemo(() => `https://conference.exc.co.kr/images/${cName}`, [cName]);
	const pc = `${baseUrl}/main_bg.jpg`;
	const mobileCand = `${baseUrl}/main_bg_m.jpg`;
	const tabletCand = `${baseUrl}/main_bg_tablet.jpg`;

	const [urls, setUrls] = useState({ pc, tablet: pc, mobile: pc });
	const [ready, setReady] = useState(false);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			// 존재 여부 확인
			const [hasMobile, hasTablet] = [await checkFileExists(mobileCand), await checkFileExists(tabletCand)];

			const finalUrls = {
				pc,
				mobile: hasMobile ? mobileCand : pc,
				tablet: hasTablet ? tabletCand : pc,
			};

			// 미리 로드(깜빡임 완화)
			Object.values(finalUrls).forEach(imagePreload);

			if (!cancelled) {
				setUrls(finalUrls);
				// 이미지가 어느 정도 디코딩될 시간을 아주 살짝 준 뒤 ready 처리
				requestAnimationFrame(() => setReady(true));
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [cName]);

	return (
		<main className={`conference-main` + (ready ? " ready" : "")}>
			<div>
				{/* 컨퍼런스정보 */}
				<NoticeImg className={"notice-img"} urls={urls} bgColor={conferenceInfo.conference_background_color || "#fff"}>
					<NoticeNormal cName={cName} />
				</NoticeImg>
				{/* 신청세션 */}
				<div>
					<AppNormal />
				</div>
			</div>
			<Footer />
			{conferenceInfo?.remote_status && <Admin />}
		</main>
	);
}
