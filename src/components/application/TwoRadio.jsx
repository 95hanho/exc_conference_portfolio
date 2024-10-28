import { useContext, useEffect } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";

export default function TwoRadio() {
	const { get_addJson } = useContext(ConferenceContext);
	const { set_twoRadio } = useContext(ApplyInfoContext);

	const jsonData = get_addJson("twoRadio") || [];

	return (
		<tr>
			<td colSpan="4">
				<label style={{ fontSize: "18px", fontWeight: "700" }}>
					<input
						type="radio"
						id="twoRadio"
						name="twoRadio"
						value="기업용"
						onChange={(e) => {
							set_twoRadio(e.target.value);
						}}
					/>{" "}
					{jsonData[1]}
				</label>
				<img src="" style={{ width: "60px", height: "1px" }} />
				<label style={{ fontSize: "18px", fontWeight: "700" }}>
					<input
						type="radio"
						id="twoRadio2"
						name="twoRadio"
						value="공공조직용"
						onChange={(e) => {
							set_twoRadio(e.target.value);
						}}
					/>{" "}
					{jsonData[2]}
				</label>
			</td>
		</tr>
	);
}
