import $ from "jquery";

export const ui = {
	scrollTop(target) {
		if ($(target).css("display") == "none") target = $(target).parent();
		return $(target).offset().top - window.innerHeight / 2;
	},
	checkAndFocus(target) {
		if ($(target).css("display") != "none" && !$(target).is(":radio")) $(target).trigger("focus");
	},
};
