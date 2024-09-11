// import image1 from `https://conference.exc.co.kr/images/${(props) => props.cName}/main_img_01.png`;
import "./noticeNormal.css";

// const test = () => {
// 	return `${(props) => props.cName}아하하하하`;
// };

export default function NoticeNormal({ cName }) {
	const imgLoding = (e) => {
		console.log("imgLoding");
		e.target.style.display = "block";
		document.getElementById("noticeNormal").classList.remove("imageOff");
	};

	const imgError = (e) => {
		console.log("imgError");
	};

	return (
		<div id="noticeNormal" className="imageOff">
			<p>
				<img
					src={`https://conference.exc.co.kr/images/${cName}/main_img_01.png?v=${new Date().getTime()}`}
					width="100%"
					onLoad={imgLoding}
					onError={imgError}
				/>
			</p>
			<p>
				<img
					src={`https://conference.exc.co.kr/images/${cName}/main_img_02.png?v=${new Date().getTime()}`}
					width="100%"
					onLoad={imgLoding}
					onError={imgError}
				/>
			</p>
			<p>
				<img
					src={`https://conference.exc.co.kr/images/${cName}/main_img_03.png?v=${new Date().getTime()}`}
					width="100%"
					onLoad={imgLoding}
					onError={imgError}
				/>
			</p>
		</div>
	);
}
