import { useContext } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";
import styled from "@emotion/styled";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";

const ButtonRadioWrap = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: calc(10% / 3);
	justify-content: center;
	margin: 25px auto 50px auto;
	width: 100%;
	max-width: 1080px;
	.item {
		width: 30%;
		label {
			display: block;
		}
		.box {
			background-color: #45444b;
			border: 1px solid #6a6975;
			color: #fff;
			font-size: 18px;
			padding: 20px 0;
			border-radius: 10px;
			height: calc(100% - 40px);
			line-height: 27px;
			align-content: center;
		}
		.radio-wrap {
			padding: 10px 0;
			input[type="radio"] {
				width: 20px;
				height: 20px;
			}
		}
		&.on {
			.box {
				background-color: #dec386;
				color: #151515;
				font-weight: bold;
				transform: translate3d(3px, 3px, 0);
			}
		}
	}
`;

export default function ButtonRadio() {
	const { buttonRadio_json } = useContext(ConferenceContext);
	const { buttonRadioResponse, setButtonRadioResponse } = useContext(ApplyInfoContext);

	return (
		<ButtonRadioWrap id="buttonRadio">
			{buttonRadio_json &&
				buttonRadio_json.contents instanceof Array &&
				buttonRadio_json.contents.map((content, contentIdx) => {
					const checked = content === buttonRadioResponse;

					return (
						<div key={"buttonRadioResponse" + contentIdx} className={`item ${checked ? " on" : ""} `}>
							{/* <label
								htmlFor={"buttonRadioResponse" + contentIdx}
								className="box"
								dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, "<br />") }}
							/> */}
							<label htmlFor={"buttonRadioResponse" + contentIdx} className="box">
								{content}
							</label>
							<label htmlFor={"buttonRadioResponse" + contentIdx} className="radio-wrap">
								<input
									id={"buttonRadioResponse" + contentIdx}
									type="radio"
									value={content}
									checked={content === buttonRadioResponse}
									onChange={(e) => {
										setButtonRadioResponse(e.target.value);
									}}
								/>
							</label>
						</div>
					);
				})}
		</ButtonRadioWrap>
	);
}
