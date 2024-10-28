import { useContext } from "react";
import "./footer.css";
import { ConferenceContext } from "../context/ConferenceProvider";

export default function Footer() {
	const { conferenceInfo } = useContext(ConferenceContext);

	return (
		<footer id="footer">
			<article>
				<h2>
					<img src="https://conference.exc.co.kr/2024_programbook/img/logo_expert.png" alt="엑스퍼트컨설팅" />
				</h2>
				<div>
					<dl>
						<dt></dt>
						<dd>서울시 송파구 중대로 121 롯데캐슬파인힐 2층 엑스퍼트컨설팅</dd>
					</dl>
					<span className="link">
						<span>신청문의</span> {conferenceInfo?.conference_inquiry}
					</span>
					<p>Copyrightⓒ EXPERT Consulting All rights reserved.</p>
				</div>
			</article>
		</footer>
	);
}
