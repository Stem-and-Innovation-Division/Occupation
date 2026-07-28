pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 1079;
pubcoder.page.title = pubcoder.page.title || "16";
pubcoder.page.number = pubcoder.page.number || 16;
pubcoder.page.alias = pubcoder.page.alias || "";


var ua = navigator.userAgent.toLowerCase();
var touchDownEvent;
var touchUpEvent;
var isMobile;
var aigX = 0, aigY = 0;
var askAudioPermission = false;



/*
 * 
 * Init Action Lists
 *
 * 
 */
var obj1099_onTap_activeActionGroupIndex = -1;
var obj1099_onTap_runningActionsCount = 0;
var obj1099_onTap_loopCount = 0;
var obj1322_onTap_activeActionGroupIndex = -1;
var obj1322_onTap_runningActionsCount = 0;
var obj1322_onTap_loopCount = 0;
var obj1088_onTap_activeActionGroupIndex = -1;
var obj1088_onTap_runningActionsCount = 0;
var obj1088_onTap_loopCount = 0;
var obj1110_onTap_activeActionGroupIndex = -1;
var obj1110_onTap_runningActionsCount = 0;
var obj1110_onTap_loopCount = 0;
var obj1094_onTap_activeActionGroupIndex = -1;
var obj1094_onTap_runningActionsCount = 0;
var obj1094_onTap_loopCount = 0;
var obj1104_onTap_activeActionGroupIndex = -1;
var obj1104_onTap_runningActionsCount = 0;
var obj1104_onTap_loopCount = 0;

/*
 * 
 * Init SCCounter
 *
 * 
 */
 

 $(window).on(PubCoder.Events.PageLoad, function(){
	window.eventObj = {};
	/*
	 * 
	 * Init SCAnimation
	 * 
	 * 
	 */
	

	/*
	 *
	 *   Init Shake
	 *
	 */
	window.addEventListener('shake', function () {
		
	}, false);
	
	/*
	 *
	 *   Init Masked Images
	 *
	 */
	 

 	/*
	 * 
	 * Init SCPhotogallery
	 * 
	 * 
	 */
	

 	/*
	 * 
	 * Init SCQuizMulti
	 * 
	 * 
	 */
	

 	/*
	 * 
	 * Init SCDrawer
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWPanZoom
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWMemoryGame
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCCrosswords
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCFillInTheGaps
	 * 
	 * 
	 */
	

	/*
	 * 
	 * Init SCTrueFalse
	 * 
	 * 
	 */
	
	
	/*
	 *
	 * Init SCMatchWordWithPicture
	 *
	 *
	 */
	

	/*
	 *
	 * Init SCEditableText
	 *
	 *
	 */
	



	if(! navigator.userAgent.match(/PubCoderHelper/i)) {
		/*
		 *
	 	 *   Action Groups
	 	 *
	 	 */
		
obj1099_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1099_onTap_activeActionGroupIndex = -1;
		$("#obj1099").trigger("obj1099_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1099) {
				console.warn("de-queueing event obj1099." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1099").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1099_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1101();
function goToPage_1101() {
	window.obj1099_onTap_runningActionsCount = obj1099_onTap_runningActionsCount + 1;

	$("#anchor115")[0].click();
	window.obj1099_onTap_runningActionsCount = window.obj1099_onTap_runningActionsCount - 1;

if (window.obj1099_onTap_runningActionsCount < 0) {
	window.obj1099_onTap_runningActionsCount = 0;
} else if (window.obj1099_onTap_runningActionsCount == 0) {
	obj1099_onTap_actionGroup1();
}
}













































};
obj1099_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1099_onTap_activeActionGroupIndex = -1;
		$("#obj1099").trigger("obj1099_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1099) {
				console.warn("de-queueing event obj1099." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1099").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1099_onTap_activeActionGroupIndex = 1;
	














































};
obj1322_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1322_onTap_activeActionGroupIndex = -1;
		$("#obj1322").trigger("obj1322_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1322) {
				console.warn("de-queueing event obj1322." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1322").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1322_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1324();
function goToPage_1324() {
	window.obj1322_onTap_runningActionsCount = obj1322_onTap_runningActionsCount + 1;

	$("#anchor116")[0].click();
	window.obj1322_onTap_runningActionsCount = window.obj1322_onTap_runningActionsCount - 1;

if (window.obj1322_onTap_runningActionsCount < 0) {
	window.obj1322_onTap_runningActionsCount = 0;
} else if (window.obj1322_onTap_runningActionsCount == 0) {
	obj1322_onTap_actionGroup1();
}
}













































};
obj1322_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1322_onTap_activeActionGroupIndex = -1;
		$("#obj1322").trigger("obj1322_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1322) {
				console.warn("de-queueing event obj1322." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1322").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1322_onTap_activeActionGroupIndex = 1;
	














































};
obj1088_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1088_onTap_activeActionGroupIndex = -1;
		$("#obj1088").trigger("obj1088_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1088) {
				console.warn("de-queueing event obj1088." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1088").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1088_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1090();
function goToPage_1090() {
	window.obj1088_onTap_runningActionsCount = obj1088_onTap_runningActionsCount + 1;

	$("#anchor117")[0].click();
	window.obj1088_onTap_runningActionsCount = window.obj1088_onTap_runningActionsCount - 1;

if (window.obj1088_onTap_runningActionsCount < 0) {
	window.obj1088_onTap_runningActionsCount = 0;
} else if (window.obj1088_onTap_runningActionsCount == 0) {
	obj1088_onTap_actionGroup1();
}
}













































};
obj1088_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1088_onTap_activeActionGroupIndex = -1;
		$("#obj1088").trigger("obj1088_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1088) {
				console.warn("de-queueing event obj1088." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1088").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1088_onTap_activeActionGroupIndex = 1;
	














































};
obj1110_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1110_onTap_activeActionGroupIndex = -1;
		$("#obj1110").trigger("obj1110_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1110) {
				console.warn("de-queueing event obj1110." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1110").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1110_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1117 
hide_1113();
function hide_1113() {
	var selector = "#obj1117";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1110_onTap_runningActionsCount = obj1110_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1110_onTap_runningActionsCount = window.obj1110_onTap_runningActionsCount - 1;

if (window.obj1110_onTap_runningActionsCount < 0) {
	window.obj1110_onTap_runningActionsCount = 0;
} else if (window.obj1110_onTap_runningActionsCount == 0) {
	obj1110_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1113(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1110_onTap_runningActionsCount = window.obj1110_onTap_runningActionsCount - 1;

if (window.obj1110_onTap_runningActionsCount < 0) {
	window.obj1110_onTap_runningActionsCount = 0;
} else if (window.obj1110_onTap_runningActionsCount == 0) {
	obj1110_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj1110 
hide_1114();
function hide_1114() {
	var selector = "#obj1110";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1110_onTap_runningActionsCount = obj1110_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1110_onTap_runningActionsCount = window.obj1110_onTap_runningActionsCount - 1;

if (window.obj1110_onTap_runningActionsCount < 0) {
	window.obj1110_onTap_runningActionsCount = 0;
} else if (window.obj1110_onTap_runningActionsCount == 0) {
	obj1110_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1114(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1110_onTap_runningActionsCount = window.obj1110_onTap_runningActionsCount - 1;

if (window.obj1110_onTap_runningActionsCount < 0) {
	window.obj1110_onTap_runningActionsCount = 0;
} else if (window.obj1110_onTap_runningActionsCount == 0) {
	obj1110_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj1104
(function(){
	window.obj1110_onTap_runningActionsCount = obj1110_onTap_runningActionsCount + 1;


	var selector = "#obj1104";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj1110_onTap_runningActionsCount = window.obj1110_onTap_runningActionsCount - 1;

if (window.obj1110_onTap_runningActionsCount < 0) {
	window.obj1110_onTap_runningActionsCount = 0;
} else if (window.obj1110_onTap_runningActionsCount == 0) {
	obj1110_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj1110_onTap_runningActionsCount = window.obj1110_onTap_runningActionsCount - 1;

if (window.obj1110_onTap_runningActionsCount < 0) {
	window.obj1110_onTap_runningActionsCount = 0;
} else if (window.obj1110_onTap_runningActionsCount == 0) {
	obj1110_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj1117 
stopMovie_1112();
function stopMovie_1112() {
	window.obj1110_onTap_runningActionsCount = obj1110_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1117")[0];
	myVideo.pause();
	window.obj1110_onTap_runningActionsCount = window.obj1110_onTap_runningActionsCount - 1;

if (window.obj1110_onTap_runningActionsCount < 0) {
	window.obj1110_onTap_runningActionsCount = 0;
} else if (window.obj1110_onTap_runningActionsCount == 0) {
	obj1110_onTap_actionGroup1();
}
}




































};
obj1110_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1110_onTap_activeActionGroupIndex = -1;
		$("#obj1110").trigger("obj1110_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1110) {
				console.warn("de-queueing event obj1110." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1110").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1110_onTap_activeActionGroupIndex = 1;
	














































};
obj1094_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1094_onTap_activeActionGroupIndex = -1;
		$("#obj1094").trigger("obj1094_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1094) {
				console.warn("de-queueing event obj1094." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1094").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1094_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1096();
function goToPage_1096() {
	window.obj1094_onTap_runningActionsCount = obj1094_onTap_runningActionsCount + 1;

	$("#anchor118")[0].click();
	window.obj1094_onTap_runningActionsCount = window.obj1094_onTap_runningActionsCount - 1;

if (window.obj1094_onTap_runningActionsCount < 0) {
	window.obj1094_onTap_runningActionsCount = 0;
} else if (window.obj1094_onTap_runningActionsCount == 0) {
	obj1094_onTap_actionGroup1();
}
}













































};
obj1094_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1094_onTap_activeActionGroupIndex = -1;
		$("#obj1094").trigger("obj1094_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1094) {
				console.warn("de-queueing event obj1094." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1094").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1094_onTap_activeActionGroupIndex = 1;
	














































};
obj1104_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1104_onTap_activeActionGroupIndex = -1;
		$("#obj1104").trigger("obj1104_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1104) {
				console.warn("de-queueing event obj1104." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1104").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1104_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj1117
(function(){
	window.obj1104_onTap_runningActionsCount = obj1104_onTap_runningActionsCount + 1;


	var selector = "#obj1117";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj1104_onTap_runningActionsCount = window.obj1104_onTap_runningActionsCount - 1;

if (window.obj1104_onTap_runningActionsCount < 0) {
	window.obj1104_onTap_runningActionsCount = 0;
} else if (window.obj1104_onTap_runningActionsCount == 0) {
	obj1104_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj1104_onTap_runningActionsCount = window.obj1104_onTap_runningActionsCount - 1;

if (window.obj1104_onTap_runningActionsCount < 0) {
	window.obj1104_onTap_runningActionsCount = 0;
} else if (window.obj1104_onTap_runningActionsCount == 0) {
	obj1104_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1104_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1104_onTap_activeActionGroupIndex = -1;
		$("#obj1104").trigger("obj1104_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1104) {
				console.warn("de-queueing event obj1104." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1104").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1104_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj1117 
playMovie_1107();
function playMovie_1107() {
	window.obj1104_onTap_runningActionsCount = obj1104_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1117")[0];
	var playFromBeginning = true;
	var waitForCompletion = false;
	var doFullscreen = false;
	if (playFromBeginning) myVideo.currentTime = 0;
	myVideo.play();
	try {
		if (doFullscreen) {
			function scheduleFullscreen(msec, tries) {
				if (typeof(tries) === "undefined") {
					tries = 1;
				} else if (tries > 5) return;

				var fn;
				if (myVideo.requestFullscreen) {
					console.warn("requestFullscreen;");
					fn = myVideo.requestFullscreen;
				} else if (myVideo.mozRequestFullScreen) {
					console.warn("mozRequestFullScreen;");
					fn = myVideo.mozRequestFullScreen;
				} else if (myVideo.webkitRequestFullscreen) {
					console.warn("webkitRequestFullscreen;");
					fn = myVideo.webkitRequestFullscreen;
				} else if (myVideo.msRequestFullscreen) {
					console.warn("msRequestFullscreen;");
					fn = myVideo.msRequestFullscreen;
				} else if (myVideo.webkitEnterFullscreen) {
					console.warn("webkitEnterFullscreen");
					fn = myVideo.webkitEnterFullscreen
				} else {
					console.warn("no fullscreen support");
					return;
				}
				if (fn == myVideo.webkitEnterFullscreen) {
					try {
						fn.call(myVideo);
					} catch (error) {
						scheduleFullscreen(1000, tries++);
					}
				} else {
					fn.call(myVideo).catch(function (err) { scheduleFullscreen(1000, tries++); });
				}
			}
			scheduleFullscreen(0);
		}
	} catch (error) {
		// do nothing, just don't go fullscreen
	}
	if (waitForCompletion) {
		var actionEnded = function() {
			this.removeEventListener('pause',arguments.callee,false);
			this.removeEventListener('ended',arguments.callee,false);
		    window.obj1104_onTap_runningActionsCount = window.obj1104_onTap_runningActionsCount - 1;

if (window.obj1104_onTap_runningActionsCount < 0) {
	window.obj1104_onTap_runningActionsCount = 0;
} else if (window.obj1104_onTap_runningActionsCount == 0) {
	obj1104_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1104_onTap_runningActionsCount = window.obj1104_onTap_runningActionsCount - 1;

if (window.obj1104_onTap_runningActionsCount < 0) {
	window.obj1104_onTap_runningActionsCount = 0;
} else if (window.obj1104_onTap_runningActionsCount == 0) {
	obj1104_onTap_actionGroup2();
}
	}
}






































};
obj1104_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1104_onTap_activeActionGroupIndex = -1;
		$("#obj1104").trigger("obj1104_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1104) {
				console.warn("de-queueing event obj1104." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1104").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1104_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1104 
hide_1108();
function hide_1108() {
	var selector = "#obj1104";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1104_onTap_runningActionsCount = obj1104_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1104_onTap_runningActionsCount = window.obj1104_onTap_runningActionsCount - 1;

if (window.obj1104_onTap_runningActionsCount < 0) {
	window.obj1104_onTap_runningActionsCount = 0;
} else if (window.obj1104_onTap_runningActionsCount == 0) {
	obj1104_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1108(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1104_onTap_runningActionsCount = window.obj1104_onTap_runningActionsCount - 1;

if (window.obj1104_onTap_runningActionsCount < 0) {
	window.obj1104_onTap_runningActionsCount = 0;
} else if (window.obj1104_onTap_runningActionsCount == 0) {
	obj1104_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1104_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1104_onTap_activeActionGroupIndex = -1;
		$("#obj1104").trigger("obj1104_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1104) {
				console.warn("de-queueing event obj1104." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1104").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1104_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj1110
(function(){
	window.obj1104_onTap_runningActionsCount = obj1104_onTap_runningActionsCount + 1;


	var selector = "#obj1110";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj1104_onTap_runningActionsCount = window.obj1104_onTap_runningActionsCount - 1;

if (window.obj1104_onTap_runningActionsCount < 0) {
	window.obj1104_onTap_runningActionsCount = 0;
} else if (window.obj1104_onTap_runningActionsCount == 0) {
	obj1104_onTap_actionGroup4();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj1104_onTap_runningActionsCount = window.obj1104_onTap_runningActionsCount - 1;

if (window.obj1104_onTap_runningActionsCount < 0) {
	window.obj1104_onTap_runningActionsCount = 0;
} else if (window.obj1104_onTap_runningActionsCount == 0) {
	obj1104_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1104_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1104_onTap_activeActionGroupIndex = -1;
		$("#obj1104").trigger("obj1104_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1104) {
				console.warn("de-queueing event obj1104." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1104").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1104_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

















































































/*
 *
 *   obj1099: Event Touch Down
 *
 */

$("#obj1099").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1099_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1099_onTap is still running");
	return;
}
var obj1099_onTap_runningActionsCount = 0;
var obj1099_onTap_loopCount = 0;
obj1099_onTap_actionGroup0();
});





































/*
 *
 *   obj1322: Event Touch Down
 *
 */

$("#obj1322").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1322_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1322_onTap is still running");
	return;
}
var obj1322_onTap_runningActionsCount = 0;
var obj1322_onTap_loopCount = 0;
obj1322_onTap_actionGroup0();
});


















/*
 *
 *   obj1088: Event Touch Down
 *
 */

$("#obj1088").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1088_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1088_onTap is still running");
	return;
}
var obj1088_onTap_runningActionsCount = 0;
var obj1088_onTap_loopCount = 0;
obj1088_onTap_actionGroup0();
});


















/*
 *
 *   obj1110: Event Touch Down
 *
 */

$("#obj1110").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1110_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1110_onTap is still running");
	return;
}
var obj1110_onTap_runningActionsCount = 0;
var obj1110_onTap_loopCount = 0;
obj1110_onTap_actionGroup0();
});





































/*
 *
 *   obj1094: Event Touch Down
 *
 */

$("#obj1094").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1094_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1094_onTap is still running");
	return;
}
var obj1094_onTap_runningActionsCount = 0;
var obj1094_onTap_loopCount = 0;
obj1094_onTap_actionGroup0();
});


















/*
 *
 *   obj1104: Event Touch Down
 *
 */

$("#obj1104").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1104_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1104_onTap is still running");
	return;
}
var obj1104_onTap_runningActionsCount = 0;
var obj1104_onTap_loopCount = 0;
obj1104_onTap_actionGroup0();
});














		
		
		/*
		 *
	 	 *  Page is ready to be played
	 	 *
	 	 */
		XPUB.ready();
	 }
});

$(window).on(pubcoder.events.pagePlay, function() {
	$(window).trigger(pubcoder.events.pageReady);
	if (pubcoder.isInteractionObserverSupported) {
		var ob = new IntersectionObserver(function(entries) {
			$(entries).each(function (index, entry) {
				if (entry.isIntersecting) {
					$(entry.target).trigger(pubcoder.events.appear);
				} else {
					$(entry.target).trigger(pubcoder.events.disappear);
				}
			});
		}, {
			root: null,
			rootMargin: "0px",
			threshold: 0
		});
		$(".SCView").each(function (i, el) {
			ob.observe(el);
		});	
	}
	
$("#obj1359").trigger('SCEventShow');
$("#obj1097").trigger('SCEventShow');
$("#obj1119").trigger('SCEventShow');
$("#obj1099").trigger('SCEventShow');
$("#obj1083").trigger('SCEventShow');
$("#obj1322").trigger('SCEventShow');
$("#obj1088").trigger('SCEventShow');
$("#obj1091").trigger('SCEventShow');
$("#obj1094").trigger('SCEventShow');
$("#obj1104").trigger('SCEventShow');
	

});