import { useContext } from "react";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import { ConferenceContext } from "../../context/ConferenceProvider";

export default function ManagerRegion() {
	const { conferenceInfo } = useContext(ConferenceContext);
	const { managerRegionObj, set_managerRegionObj } = useContext(ApplyInfoContext);

	return (
		<tr id="location_area">
			<th>지역</th>
			<td colSpan="5">
				<div className="sido-name">
					<span>
						지역 선택{" "}
						<span style={{ color: "#f00", marginLeft: "10px" }}>* 담당자 지정을 위해 필요</span>
					</span>
				</div>
				<div style={{ display: "flex" }}>
					<select
						name="sido"
						id="slt_sido_code"
						value={managerRegionObj.sido}
						onChange={(e) =>
							set_managerRegionObj({
								...managerRegionObj,
								sido: e.target.value,
								sigungu: "",
							})
						}
						placeholder="지역"
					>
						<option value="">--- 시,도 선택 ---</option>
						{conferenceInfo.sido_area_info &&
							conferenceInfo.sido_area_info.map((v) => {
								return (
									<option key={"sido_area_info" + v.code} value={v.code}>
										{v.name}
									</option>
								);
							})}
						{/* <option value="<%=arrSidoCode(0,g)%>"<%if arrSidoCode(0,g)=me_sido_code then%> selected<%end if%>><%=arrSidoCode(1,g)%></option> */}
					</select>
					{conferenceInfo.sigu_area_info.some((v) => v.parent_code == managerRegionObj.sido) && (
						<>
							<span className="gap"></span>
							<select
								name="sigungu"
								id="slt_sigu_code"
								value={managerRegionObj.sigungu}
								onChange={(e) =>
									set_managerRegionObj({
										...managerRegionObj,
										sigungu: e.target.value,
									})
								}
								style={{ display: "block" }}
								placeholder="지역의 시, 구"
							>
								<option value="">--- 시,구 선택 ---</option>
								{conferenceInfo.sigu_area_info &&
									conferenceInfo.sigu_area_info.map((v) => {
										if (v.parent_code == managerRegionObj.sido)
											return (
												<option key={"sigu_area_info" + v.code} value={v.code}>
													{v.name}
												</option>
											);
									})}
							</select>
						</>
					)}
				</div>
			</td>
		</tr>
	);
}
