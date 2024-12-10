import { get_normal, post_formData, post_urlFormData } from "./apiDOC";
// 컨퍼런스 정보 가져오기
export const getConference = (code) =>
  get_normal(`/api/custom-conference/application/${code}`);
// 컨퍼런스 관리자 설정
export const setConferenceAdmin = (obj) =>
  post_urlFormData(`/api/custom-conference/extention`, obj);
// 컨퍼런스 신청
export const applyConference = (obj) =>
  post_formData(`/api/custom-conference/application`, obj);
