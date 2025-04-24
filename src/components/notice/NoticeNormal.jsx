// import image1 from `https://conference.exc.co.kr/images/${(props) => props.cName}/main_img_01.png`;
import { useEffect, useState } from "react";
import "./noticeNormal.css";

// const test = () => {
// 	return `${(props) => props.cName}아하하하하`;
// };

export default function NoticeNormal({ cName }) {
	const [after_two_second, set_after_two_second] = useState(false);
	const [img_not_loding, set_img_not_loding] = useState(false);
	const imgLoding = (e) => {
		set_img_not_loding(true);
		e.target.style.display = "block";
	};

	useEffect(() => {
		setTimeout(() => {
			set_after_two_second(true);
		}, 1000);
	}, []);

	return (
		<div id="noticeNormal">
			{!img_not_loding && after_two_second && 
			<p className="img-not-loding">
				사진이 등록되지않았습니다.<br />
				'{`conference.exc.co.kr/images/${cName}`}' 폴더(없으면 생성)에 사진을 등록해주세요.<br />
				사진이름은 다른 폴더와 동일하게 해야합니다.<br /><br />
				* 해당 디렉토리 다른 폴더 복사/붙여넣기하여 바꿔주면 편리합니다.
			</p>}
			<p>
				<img
					src={`https://conference.exc.co.kr/images/${cName}/main_img_01.png?v=${new Date().getTime()}`}
					width="100%"
					onLoad={imgLoding}
				/>
			</p>
			<p>
				<img
					src={`https://conference.exc.co.kr/images/${cName}/main_img_02.png?v=${new Date().getTime()}`}
					width="100%"
					onLoad={imgLoding}
				/>
			</p>
			<p>
				<img
					src={`https://conference.exc.co.kr/images/${cName}/main_img_03.png?v=${new Date().getTime()}`}
					width="100%"
					onLoad={imgLoding}
				/>
			</p>
		</div>
	);
}
