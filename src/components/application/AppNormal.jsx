import { useContext, useEffect, useState } from "react";
import "./appNormal.css";
import { ui } from "../../assets/js/ui";
import { applyConference } from "../../services/conference";
import PayInfo from "./PayInfo";
import ManagerRegion from "./ManagerRegion";
import { ConferenceContext } from "../../context/ConferenceProvider";
import AskNTwoText from "./AskNTwoText";
import AddTextQuestion from "./AddTextQuestion";
import TwoRadio from "./TwoRadio";
import ListTypeQuestion from "./ListTypeQuestion";
import TableTypeQuestion from "./TableTypeQuestion";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";

// 신청하기 submit
const ApplySubmit = () => {
  const {
    conferenceInfo,
    conference_addListCheck,
    get_addJson,
    listTypeQuestion_json
  } = useContext(ConferenceContext);
  const {
    appInfo,
    managerRegionObj,
    twoRadio,
    payInfoObj,
    askNTwoText,
    addTextQuestion,
    listTypeQuestionObj,
    listTypeQuestionEtc,
    tableTypeQuestionList
  } = useContext(ApplyInfoContext);

  // 신청하기
  const applyConference_before = () => {
    const fEle = document.messageForm;
    const scrAndFocus = (target, ment) => {
      alert(ment);
      window.scrollTo({
        top: ui.scrollTop(target),
        behavior: "instant"
      });
      ui.checkAndFocus(target);
    };
    // 입력값 검사
    const form_check = (key, ment, reg, obj = appInfo) => {
      const target = fEle[key];
      if (!target) return true;
      if (!obj[key] || (reg && !reg.test(obj[key]))) {
        scrAndFocus(target, ment);
        return false;
      } else return true;
    };
    /* 기본입력값 */
    if (!form_check("c2gi_company", "'회사명'을 입력해주세요.")) return;
    if (!form_check("c2gi_address", "'회사주소'을 입력해주세요.")) return;
    if (!form_check("c2gi_address_detail", "'상세주소'을 입력해주세요."))
      return;
    if (!form_check("c2pi_name1", "'이름'을 입력해주세요.")) return;
    if (!form_check("c2pi_team1", "'부서명'을 입력해주세요.")) return;
    if (!form_check("c2pi_position1", "'직급'을 입력해주세요.")) return;
    if (!form_check("c2pi_cellphone1", "'연락처'을 입력해주세요.")) return;
    if (
      !form_check(
        "c2pi_cellphone1",
        "'연락처' 형식에 맞지 않습니다.",
        /^01([0|1|6|7|8|9])-?([0-9]{3,4})-?([0-9]{4})$/
      )
    )
      return;
    if (!form_check("c2pi_email1", "'이메일'을 입력해주세요.")) return;
    if (
      !form_check(
        "c2pi_email1",
        "'이메일' 형식에 맞지 않습니다.",
        /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*.[a-zA-Z]{2,3}$/i
      )
    )
      return;
    /*  */
    if (conference_addListCheck("managerRegion")) {
      if (!managerRegionObj.sido) {
        scrAndFocus(fEle["sido"], "'지역 시, 도'를 선택해주세요.");
        return;
      }
      if (
        conferenceInfo.sigu_area_info.some(
          (v) => v.parent_code == managerRegionObj.sido
        )
      ) {
        if (!managerRegionObj.sigungu) {
          scrAndFocus(fEle["sigungu"], "'지역 시, 구'를 선택해주세요.");
          return;
        }
      }
    }
    //
    if (conference_addListCheck("payInfo")) {
      if (
        !form_check(
          "c2pi_paymethod1",
          "'결제방법'을 입력해주세요.",
          undefined,
          payInfoObj
        )
      )
        return;
      if (payInfoObj.c2pi_paymethod1 == 1) {
        if (
          !form_check(
            "c2pi_payname1",
            "'입금자명'을 입력해주세요.",
            undefined,
            payInfoObj
          )
        )
          return;
        if (
          !form_check(
            "c2pi_paydate1",
            "'입금예정일'을 입력해주세요.",
            undefined,
            payInfoObj
          )
        )
          return;
        if (
          !form_check(
            "c2pi_proof1",
            "'증빙선택'을 입력해주세요.",
            undefined,
            payInfoObj
          )
        )
          return;
        if (payInfoObj.c2pi_proof1 == 2) {
          if (
            !form_check(
              "c2pi_cashphone1",
              "'휴대폰번호(개인)'을 입력해주세요.",
              undefined,
              payInfoObj
            )
          )
            return;
          if (
            !form_check(
              "c2pi_cashphone1",
              "'휴대폰번호(개인)' 형식에 맞지 않습니다.",
              /^01([0|1|6|7|8|9])-?([0-9]{3,4})-?([0-9]{4})$/,
              payInfoObj
            )
          )
            return;
        } else if (payInfoObj.c2pi_proof1 == 3) {
          if (
            !form_check(
              "c2pi_sauplicense1",
              "'사업자 등록증'을 등록해주세요.",
              undefined,
              payInfoObj
            )
          )
            return;
        }
      } else if (payInfoObj.c2pi_paymethod1 == 2) {
        if (
          !form_check(
            "c2pi_proof2",
            "'증빙선택'을 입력해주세요.",
            undefined,
            payInfoObj
          )
        )
          return;
      }
    }
    //
    if (conference_addListCheck("twoRadio")) {
      if (!twoRadio) {
        scrAndFocus(
          fEle["twoRadio"],
          `'${get_addJson("twoRadio")[0]}'를(을) 선택해주세요.`
        );
        return;
      }
    }
    //
    if (conference_addListCheck("askNTwoText")) {
      if (!askNTwoText) {
        scrAndFocus(
          fEle["askNTwoText"],
          `'${get_addJson("askNTwoText")[0]}'를(을) 선택해주세요.`
        );
        return;
      }
    }
    //
    if (conference_addListCheck("addTextQuestion")) {
      if (!addTextQuestion) {
        scrAndFocus(
          fEle["addTextQuestion"],
          `'${get_addJson("addTextQuestion")[0]}'를(을) 입력해주세요.`
        );
        return;
      }
    }
    //
    if (conference_addListCheck("listTypeQuestion")) {
      for (let idx in listTypeQuestion_json) {
        const info = listTypeQuestion_json[idx];
        if (info.required) {
          if (info.type == 1) {
            if (!listTypeQuestionEtc[idx]) {
              scrAndFocus(fEle["listTypeEtc_" + idx], info.alert);
              return;
            }
          } else if (info.type == 2) {
            if (!listTypeQuestionObj[idx]) {
              scrAndFocus(fEle["listTypeOpt_" + idx], info.alert);
              return;
            }
          }
        }
      }
    }
    //
    if (conference_addListCheck("tableTypeQuestion")) {
      if (tableTypeQuestionList.length === 0) {
        alert("'궁금하신 내용'을 한 개 이상 선택헤주세요.");
        return;
      }
    }
    /*  */
    if (!form_check("privacy_check", " 개인정보 수집, 이용 동의'를 해주세요."))
      return;

    // 성공 시 파라미터값 세팅
    let submitObj = {
      ...appInfo
    };
    const options = []; // 테마로 들어갈 내용들
    const etcs = []; // 기타 내용들
    if (conference_addListCheck("managerRegion")) {
      submitObj = {
        ...submitObj,
        sido: managerRegionObj.sido,
        sigungu: managerRegionObj.sigungu || null
      };
    }
    if (conference_addListCheck("twoRadio")) {
      options.push(twoRadio);
    }
    if (conference_addListCheck("payInfo")) {
      submitObj = {
        ...submitObj,
        ...payInfoObj
      };
    }
    if (conference_addListCheck("askNTwoText")) {
      options.push(askNTwoText);
    }
    if (conference_addListCheck("addTextQuestion")) {
      etcs.push(addTextQuestion);
    }
    if (conference_addListCheck("listTypeQuestion")) {
      options.push(...Object.values(listTypeQuestionObj));
      const filter = Object.values(listTypeQuestionEtc).filter((v) => v !== "");
      if (filter.length > 0) etcs.push(...filter);
    }
    if (conference_addListCheck("tableTypeQuestion")) {
      etcs.push(...tableTypeQuestionList);
    }
    if (options.length > 0) submitObj.options = options;
    if (etcs.length > 0) submitObj.etcs = etcs;
    // 파일 없을 시 보내지않기
    if (!submitObj.c2pi_sauplicense1) delete submitObj.c2pi_sauplicense1;
    const confirmCheck = confirm("신청완료 하시겠습니까??");
    if (confirmCheck) {
      // console.log(submitObj);
      applyConference(submitObj)
        .then(({ data }) => {
          alert("신청 완료되었습니다.\n감사합니다.");
          location.reload();
        })
        .catch((res) => {
          if (res.data.msg) {
            alert(res.data.msg + `\n하단 문의처에 문의해주세요.`);
          }
        });
    }
  };

  return (
    <input
      type="button"
      value="신청하기"
      className="btn_confirm"
      onClick={applyConference_before}
    />
  );
};

export default function AppNormal() {
  const [formOpen, set_formOpen] = useState(0);
  const { conferenceInfo, conference_addListCheck, adminOn } =
    useContext(ConferenceContext);
  const {
    appInfo,
    set_appInfo,
    change_appInfo,
    privacyView,
    set_privacyView,
    daumPostCode,
    phoneFormat
  } = useContext(ApplyInfoContext);

  useEffect(() => {
    if (
      conferenceInfo.conference_recv_startdate &&
      conferenceInfo.conference_recv_enddate
    ) {
      const now = new Date();
      const start = new Date(
        conferenceInfo.conference_recv_startdate + " 00:00:00"
      );
      const end = new Date(
        conferenceInfo.conference_recv_enddate + " 23:59:59"
      );
      if (now < start) {
        set_formOpen(1);
      } else if (end < now) set_formOpen(2);
      else set_formOpen(3);
    }
  }, [conferenceInfo]);

  return (
    <div id="appMain" className="application-area">
      <h3 className="mdl_01_h3">{conferenceInfo.conference_addition_title}</h3>
      {!adminOn && formOpen == 1 && (
        <div className="close_content">
          <div className="no_contents">
            <h3 className="no_contents_tit">컨퍼런스 기간이 아닙니다</h3>
            <p className="no_contents_info long">기대해주세요.</p>
          </div>
        </div>
      )}
      {!adminOn && formOpen == 2 && (
        <div className="close_content">
          <div className="no_contents">
            <h3 className="no_contents_tit">신청이 모두 마감되었습니다.</h3>
            <p className="no_contents_info long">
              보여주신 뜨거운 관심에 감사드립니다.
            </p>
          </div>
        </div>
      )}
      {(adminOn || formOpen == 3) && (
        <>
          <h2 className="mdl_01_h2">*지금 바로 신청하세요.</h2>
          <form name="messageForm" method="post">
            <div className="inquiry_con">
              <table
                width="100%"
                className="form_table form_table_company"
                style={{ marginBottom: "30px" }}
              >
                <tbody>
                  <tr>
                    <th>회사명</th>
                    <td>
                      <input
                        type="text"
                        id="c2gi_company"
                        name="c2gi_company"
                        className="input"
                        size="30"
                        title="text"
                        placeholder="회사명"
                        maxLength="50"
                        value={appInfo.c2gi_company}
                        onChange={change_appInfo}
                      />
                    </td>
                    <th>회사주소</th>
                    <td colSpan="3">
                      <table width="100%" className="company_add">
                        <tbody>
                          <tr>
                            <td width="80px">
                              <input
                                type="button"
                                id="postSearch"
                                name="postSearch"
                                value="우편번호찾기"
                                className="btn_post"
                                onClick={daumPostCode}
                              />
                              <input
                                type="hidden"
                                name="c2gi_post"
                                id="c2gi_post"
                                className="input"
                                title="text"
                                placeholder="회사우편번호"
                                defaultValue={appInfo.c2gi_post}
                              />
                            </td>
                            <td>
                              <input
                                type="text"
                                name="c2gi_address"
                                id="c2gi_address"
                                className="input"
                                title="text"
                                placeholder="회사주소"
                                readOnly
                                onClick={daumPostCode}
                                defaultValue={appInfo.c2gi_address}
                              />
                            </td>
                            <td>
                              <input
                                type="text"
                                name="c2gi_address_detail"
                                id="c2gi_address_detail"
                                className="input"
                                title="text"
                                placeholder="상세주소"
                                maxLength="50"
                                value={appInfo.c2gi_address_detail}
                                onChange={change_appInfo}
                              />
                              <input type="hidden" name="chk_system_type" />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  {conference_addListCheck("managerRegion") && (
                    <ManagerRegion />
                  )}
                </tbody>
              </table>
              <table width="100%" className="form_table">
                <caption>신청자</caption>
                <tbody>
                  <tr>
                    <th>이름</th>
                    <td>
                      <input
                        type="text"
                        id="c2pi_name1"
                        name="c2pi_name1"
                        className="input"
                        title="text"
                        placeholder="이름"
                        maxLength="50"
                        value={appInfo.c2pi_name1}
                        onChange={change_appInfo}
                      />
                    </td>
                    <th>부서명</th>
                    <td>
                      <input
                        type="text"
                        id="c2pi_team1"
                        name="c2pi_team1"
                        className="input"
                        title="text"
                        placeholder="부서명"
                        maxLength="50"
                        value={appInfo.c2pi_team1}
                        onChange={change_appInfo}
                      />
                    </td>
                    <th>직급</th>
                    <td>
                      <input
                        type="text"
                        id="c2pi_position1"
                        name="c2pi_position1"
                        className="input"
                        title="text"
                        placeholder="직급"
                        maxLength="50"
                        value={appInfo.c2pi_position1}
                        onChange={change_appInfo}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>연락처 *</th>
                    <td>
                      {/* <!-- 모바일 이슈 keyup event만 있으면, 모바일에서 복/붙 또는 자동완성 시 함수 작동 안함 onChange 추가 --> */}
                      <input
                        type="tel"
                        id="c2pi_cellphone1"
                        name="c2pi_cellphone1"
                        onKeyUp={(e) => phoneFormat(e, change_appInfo)}
                        onChange={(e) => phoneFormat(e, change_appInfo)}
                        value={appInfo.c2pi_cellphone1}
                        maxLength="13"
                        className="input"
                        title="text"
                        placeholder="연락처"
                      />
                    </td>
                    <th>이메일 *</th>
                    <td colSpan="3">
                      <input
                        type="email"
                        id="c2pi_email1"
                        name="c2pi_email1"
                        className="input"
                        title="주소입력"
                        placeholder="이메일 주소입력"
                        maxLength="50"
                        value={appInfo.c2pi_email1}
                        onChange={change_appInfo}
                      />
                    </td>
                  </tr>
                  {conference_addListCheck("twoRadio") && <TwoRadio />}
                  {conference_addListCheck("askNTwoText") && <AskNTwoText />}
                  {conference_addListCheck("addTextQuestion") && (
                    <AddTextQuestion />
                  )}
                  {conference_addListCheck("listTypeQuestion") && (
                    <ListTypeQuestion />
                  )}
                  {conference_addListCheck("tableTypeQuestion") && (
                    <TableTypeQuestion />
                  )}
                </tbody>
              </table>
              <br />
              {conference_addListCheck("payInfo") && <PayInfo />}

              {/* 개인정보 수집, 이용 동의 */}
              <div
                className="privacy-item toggle-item toggle-open"
                style={{ clear: "both" }}
              >
                <div className="privacy_head agree">
                  <div
                    style={{
                      display: "inline-block",
                      width: "180px",
                      position: "relative"
                    }}
                  >
                    <div className="application_checkbox_area2">
                      <input
                        type="checkbox"
                        id="privacyCheck"
                        name="privacy_check"
                        value="Y"
                        checked={appInfo.privacy_check}
                        onChange={(e) => {
                          set_appInfo({
                            ...appInfo,
                            privacy_check: e.target.checked
                          });
                        }}
                      />
                      <label htmlFor="privacyCheck">
                        <span style={{ fontSize: "0.8em" }}>
                          개인정보 수집,이용 동의
                        </span>
                      </label>
                    </div>
                  </div>
                  <span
                    className="option"
                    onClick={() => set_privacyView(!privacyView)}
                    style={{
                      lineHeight: "19px",
                      verticalAlign: "top",
                      cursor: "pointer"
                    }}
                  >
                    [내용보기]
                  </span>
                </div>
                {privacyView && (
                  <div className="privacy_agree">
                    <textarea
                      name="textarea"
                      rows="10"
                      className="textarea"
                      readOnly
                      defaultValue={
                        "■ 개인정보 수집목적 및 이용목적\n 교육 세미나 접수에 따른 신청 및 취소에 관한 확인 및 관리, 정보 및 콘텐츠 제공을 위한 이메일 및 우편물 발송\n\n" +
                        "■ 수집하는 개인정보 항목\n 직장명, 주소, 성명, 부서명, 직위, 연락처, 이메일\n\n" +
                        "■ 개인정보의 보유 및 이용기간\n 신청자의 개인정보는 추후 이력관리 및 원활한 서비스 지원을 위해 계속 보유합니다. 다만 이용자가 메일/전화 등을 통해 정보삭제를 요청한 경우 수집된 개인정보는 재생할 수 없는 방법에 의하여 하드디스크에서 완전히 삭제되며 어떠한 용도로도 열람 또는 이용할 수 없도록 처리됩니다."
                      }
                    />
                  </div>
                )}
              </div>
              <ApplySubmit />
            </div>
          </form>
        </>
      )}
    </div>
  );
}
