import { useEffect, useState } from "react";
import { setConferenceAdmin } from "../services/conference";

export default function Admin({ code, formAddObj, set_formAddObj, change_formAddObj, conferenceInfo }) {
	const [adminObj, set_adminObj] = useState({
		conference_code: code,
		conference_inner_title: "",
		conference_addition: [],
	});
	const change_conference_addition = (e) => {
		let list = [...adminObj.conference_addition];
		if (e.target.checked) list.push(e.target.value);
		else list = list.filter((v) => v !== e.target.value);

		set_adminObj({
			...adminObj,
			conference_addition: list,
		});
	};
	const setConferenceAdmin_before = () => {
		console.log(adminObj);
		setConferenceAdmin(adminObj).then(({ data }) => {
			console.log(data);
		});
	};

	useEffect(() => {
		const obj = { ...adminObj };
		if (conferenceInfo.conference_addition_title) {
			obj.conference_inner_title = conferenceInfo.conference_addition_title;
		}
		if (conferenceInfo.conference_addition_input_info.length > 0) {
			obj.conference_addition = conferenceInfo.conference_addition_input_info;
			const obj2 = {};
			conferenceInfo.conference_addition_input_info.map((v) => {
				obj2[v] = true;
			});
			set_formAddObj({
				...formAddObj,
				...obj2,
			});
		}
		set_adminObj(obj);
	}, [conferenceInfo]);

	return (
		<div className="admin-set">
			<h2>관리자 설정(허가된 IP로만 저장가능)</h2>
			{/* <div>
						<label>신청 기본폼</label>
						<select id="adminFormSet" value={formType} onChange={(e) => set_formType(e.target.value)}>
							<option value="1">기본폼</option>
							<option value="2">2025_프로그램설명회</option>
						</select>
					</div> */}
			<h4>- 기본설정</h4>
			<div>
				<label>신청제목 : </label>
				<input
					type="text"
					style={{ width: "500px" }}
					placeholder="신청 폼의 제목을 입력해주세요."
					value={adminObj.conference_inner_title}
					onChange={(e) => {
						set_adminObj({
							...adminObj,
							conference_inner_title: e.target.value,
						});
					}}
				/>
			</div>
			<h4>- 추가입력</h4>
			<div>
				{conferenceInfo.conference_person_reserve_count > 0 ? (
					<>
						<h4 className="c_red">* 신청자가 존재합니다.(추가입력 수정불가)</h4>
					</>
				) : (
					<>
						<h5>○ 2024년도</h5>
						<div>
							<label htmlFor="admin_managerRegion">담당자 지역 선택</label>{" "}
							<input
								id="admin_managerRegion"
								type="checkbox"
								checked={formAddObj.managerRegion}
								value={"managerRegion"}
								onChange={(e) => {
									change_formAddObj("managerRegion", e.target.checked);
									change_conference_addition(e);
								}}
							/>
							<span className="gap">|</span>
							<label htmlFor="admin_usePlace">활용 용도</label>{" "}
							<input
								id="admin_usePlace"
								type="checkbox"
								checked={formAddObj.usePlace}
								value={"usePlace"}
								onChange={(e) => {
									change_formAddObj("usePlace", e.target.checked);
									change_conference_addition(e);
								}}
							/>
							<span className="gap">|</span>
							<label htmlFor="admin_payInfo">결제 정보</label>{" "}
							<input
								id="admin_payInfo"
								type="checkbox"
								checked={formAddObj.payInfo}
								value={"payInfo"}
								onChange={(e) => {
									change_formAddObj("payInfo", e.target.checked);
									change_conference_addition(e);
								}}
							/>
							<span className="gap">|</span>
							<label htmlFor="admin_nosaExperience">노사 경험</label>{" "}
							<input
								id="admin_nosaExperience"
								type="checkbox"
								checked={formAddObj.nosaExperience}
								value={"nosaExperience"}
								onChange={(e) => {
									change_formAddObj("nosaExperience", e.target.checked);
									change_conference_addition(e);
								}}
							/>
							<span className="gap">|</span>
							<label htmlFor="admin_advanceQuestion">추가질문</label>{" "}
							<input
								id="admin_advanceQuestion"
								type="checkbox"
								checked={formAddObj.advanceQuestion}
								value={"advanceQuestion"}
								onChange={(e) => {
									change_formAddObj("advanceQuestion", e.target.checked);
									change_conference_addition(e);
								}}
							/>
							<span className="gap">|</span>
							<label htmlFor="admin_hrmQuestion">공정채용질문</label>{" "}
							<input
								id="admin_hrmQuestion"
								type="checkbox"
								checked={formAddObj.hrmQuestion}
								value={"hrmQuestion"}
								onChange={(e) => {
									change_formAddObj("hrmQuestion", e.target.checked);
									change_conference_addition(e);
								}}
							/>
							<span className="gap">|</span>
							<label htmlFor="admin_scheduleField">계획분야</label>{" "}
							<input
								id="admin_scheduleField"
								type="checkbox"
								checked={formAddObj.scheduleField}
								value={"scheduleField"}
								onChange={(e) => {
									change_formAddObj("scheduleField", e.target.checked);
									change_conference_addition(e);
								}}
							/>
						</div>
					</>
				)}
			</div>

			{/* <div>
						<label>신청 추가 정보</label>
						<select value={formAdd} onChange={(e) => set_formAdd(e.target.value)}>
							<option value="">없음</option>
							<option value="1">기업용|공공조직용</option>
							<option value="2">결제정보</option>
							<option value="3">2025_프로그램설명회</option>
						</select>
					</div> */}
			<div>
				<button className="btn btn-success" onClick={setConferenceAdmin_before}>
					저장하기
				</button>
			</div>
		</div>
	);
}
