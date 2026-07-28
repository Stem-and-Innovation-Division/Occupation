pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 1032;
pubcoder.page.title = pubcoder.page.title || "15";
pubcoder.page.number = pubcoder.page.number || 15;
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
var obj1054_onTap_activeActionGroupIndex = -1;
var obj1054_onTap_runningActionsCount = 0;
var obj1054_onTap_loopCount = 0;
var obj1319_onTap_activeActionGroupIndex = -1;
var obj1319_onTap_runningActionsCount = 0;
var obj1319_onTap_loopCount = 0;
var obj1043_onTap_activeActionGroupIndex = -1;
var obj1043_onTap_runningActionsCount = 0;
var obj1043_onTap_loopCount = 0;
var obj1065_onTap_activeActionGroupIndex = -1;
var obj1065_onTap_runningActionsCount = 0;
var obj1065_onTap_loopCount = 0;
var obj1049_onTap_activeActionGroupIndex = -1;
var obj1049_onTap_runningActionsCount = 0;
var obj1049_onTap_loopCount = 0;
var obj1059_onTap_activeActionGroupIndex = -1;
var obj1059_onTap_runningActionsCount = 0;
var obj1059_onTap_loopCount = 0;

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
		
obj1054_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1054_onTap_activeActionGroupIndex = -1;
		$("#obj1054").trigger("obj1054_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1054) {
				console.warn("de-queueing event obj1054." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1054").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1054_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1056();
function goToPage_1056() {
	window.obj1054_onTap_runningActionsCount = obj1054_onTap_runningActionsCount + 1;

	$("#anchor108")[0].click();
	window.obj1054_onTap_runningActionsCount = window.obj1054_onTap_runningActionsCount - 1;

if (window.obj1054_onTap_runningActionsCount < 0) {
	window.obj1054_onTap_runningActionsCount = 0;
} else if (window.obj1054_onTap_runningActionsCount == 0) {
	obj1054_onTap_actionGroup1();
}
}













































};
obj1054_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1054_onTap_activeActionGroupIndex = -1;
		$("#obj1054").trigger("obj1054_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1054) {
				console.warn("de-queueing event obj1054." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1054").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1054_onTap_activeActionGroupIndex = 1;
	














































};
obj1319_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1319_onTap_activeActionGroupIndex = -1;
		$("#obj1319").trigger("obj1319_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1319) {
				console.warn("de-queueing event obj1319." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1319").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1319_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1321();
function goToPage_1321() {
	window.obj1319_onTap_runningActionsCount = obj1319_onTap_runningActionsCount + 1;

	$("#anchor109")[0].click();
	window.obj1319_onTap_runningActionsCount = window.obj1319_onTap_runningActionsCount - 1;

if (window.obj1319_onTap_runningActionsCount < 0) {
	window.obj1319_onTap_runningActionsCount = 0;
} else if (window.obj1319_onTap_runningActionsCount == 0) {
	obj1319_onTap_actionGroup1();
}
}













































};
obj1319_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1319_onTap_activeActionGroupIndex = -1;
		$("#obj1319").trigger("obj1319_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1319) {
				console.warn("de-queueing event obj1319." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1319").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1319_onTap_activeActionGroupIndex = 1;
	














































};
obj1043_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1043_onTap_activeActionGroupIndex = -1;
		$("#obj1043").trigger("obj1043_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1043) {
				console.warn("de-queueing event obj1043." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1043").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1043_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1045();
function goToPage_1045() {
	window.obj1043_onTap_runningActionsCount = obj1043_onTap_runningActionsCount + 1;

	$("#anchor110")[0].click();
	window.obj1043_onTap_runningActionsCount = window.obj1043_onTap_runningActionsCount - 1;

if (window.obj1043_onTap_runningActionsCount < 0) {
	window.obj1043_onTap_runningActionsCount = 0;
} else if (window.obj1043_onTap_runningActionsCount == 0) {
	obj1043_onTap_actionGroup1();
}
}













































};
obj1043_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1043_onTap_activeActionGroupIndex = -1;
		$("#obj1043").trigger("obj1043_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1043) {
				console.warn("de-queueing event obj1043." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1043").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1043_onTap_activeActionGroupIndex = 1;
	














































};
obj1065_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1065_onTap_activeActionGroupIndex = -1;
		$("#obj1065").trigger("obj1065_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1065) {
				console.warn("de-queueing event obj1065." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1065").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1065_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1072 
hide_1068();
function hide_1068() {
	var selector = "#obj1072";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1065_onTap_runningActionsCount = obj1065_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1065_onTap_runningActionsCount = window.obj1065_onTap_runningActionsCount - 1;

if (window.obj1065_onTap_runningActionsCount < 0) {
	window.obj1065_onTap_runningActionsCount = 0;
} else if (window.obj1065_onTap_runningActionsCount == 0) {
	obj1065_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1068(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1065_onTap_runningActionsCount = window.obj1065_onTap_runningActionsCount - 1;

if (window.obj1065_onTap_runningActionsCount < 0) {
	window.obj1065_onTap_runningActionsCount = 0;
} else if (window.obj1065_onTap_runningActionsCount == 0) {
	obj1065_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj1065 
hide_1069();
function hide_1069() {
	var selector = "#obj1065";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1065_onTap_runningActionsCount = obj1065_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1065_onTap_runningActionsCount = window.obj1065_onTap_runningActionsCount - 1;

if (window.obj1065_onTap_runningActionsCount < 0) {
	window.obj1065_onTap_runningActionsCount = 0;
} else if (window.obj1065_onTap_runningActionsCount == 0) {
	obj1065_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1069(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1065_onTap_runningActionsCount = window.obj1065_onTap_runningActionsCount - 1;

if (window.obj1065_onTap_runningActionsCount < 0) {
	window.obj1065_onTap_runningActionsCount = 0;
} else if (window.obj1065_onTap_runningActionsCount == 0) {
	obj1065_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj1059
(function(){
	window.obj1065_onTap_runningActionsCount = obj1065_onTap_runningActionsCount + 1;


	var selector = "#obj1059";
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
					window.obj1065_onTap_runningActionsCount = window.obj1065_onTap_runningActionsCount - 1;

if (window.obj1065_onTap_runningActionsCount < 0) {
	window.obj1065_onTap_runningActionsCount = 0;
} else if (window.obj1065_onTap_runningActionsCount == 0) {
	obj1065_onTap_actionGroup1();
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
				window.obj1065_onTap_runningActionsCount = window.obj1065_onTap_runningActionsCount - 1;

if (window.obj1065_onTap_runningActionsCount < 0) {
	window.obj1065_onTap_runningActionsCount = 0;
} else if (window.obj1065_onTap_runningActionsCount == 0) {
	obj1065_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj1072 
stopMovie_1067();
function stopMovie_1067() {
	window.obj1065_onTap_runningActionsCount = obj1065_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1072")[0];
	myVideo.pause();
	window.obj1065_onTap_runningActionsCount = window.obj1065_onTap_runningActionsCount - 1;

if (window.obj1065_onTap_runningActionsCount < 0) {
	window.obj1065_onTap_runningActionsCount = 0;
} else if (window.obj1065_onTap_runningActionsCount == 0) {
	obj1065_onTap_actionGroup1();
}
}




































};
obj1065_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1065_onTap_activeActionGroupIndex = -1;
		$("#obj1065").trigger("obj1065_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1065) {
				console.warn("de-queueing event obj1065." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1065").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1065_onTap_activeActionGroupIndex = 1;
	














































};
obj1049_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1049_onTap_activeActionGroupIndex = -1;
		$("#obj1049").trigger("obj1049_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1049) {
				console.warn("de-queueing event obj1049." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1049").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1049_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1051();
function goToPage_1051() {
	window.obj1049_onTap_runningActionsCount = obj1049_onTap_runningActionsCount + 1;

	$("#anchor111")[0].click();
	window.obj1049_onTap_runningActionsCount = window.obj1049_onTap_runningActionsCount - 1;

if (window.obj1049_onTap_runningActionsCount < 0) {
	window.obj1049_onTap_runningActionsCount = 0;
} else if (window.obj1049_onTap_runningActionsCount == 0) {
	obj1049_onTap_actionGroup1();
}
}













































};
obj1049_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1049_onTap_activeActionGroupIndex = -1;
		$("#obj1049").trigger("obj1049_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1049) {
				console.warn("de-queueing event obj1049." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1049").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1049_onTap_activeActionGroupIndex = 1;
	














































};
obj1059_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1059_onTap_activeActionGroupIndex = -1;
		$("#obj1059").trigger("obj1059_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1059) {
				console.warn("de-queueing event obj1059." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1059").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1059_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj1072
(function(){
	window.obj1059_onTap_runningActionsCount = obj1059_onTap_runningActionsCount + 1;


	var selector = "#obj1072";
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
					window.obj1059_onTap_runningActionsCount = window.obj1059_onTap_runningActionsCount - 1;

if (window.obj1059_onTap_runningActionsCount < 0) {
	window.obj1059_onTap_runningActionsCount = 0;
} else if (window.obj1059_onTap_runningActionsCount == 0) {
	obj1059_onTap_actionGroup1();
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
				window.obj1059_onTap_runningActionsCount = window.obj1059_onTap_runningActionsCount - 1;

if (window.obj1059_onTap_runningActionsCount < 0) {
	window.obj1059_onTap_runningActionsCount = 0;
} else if (window.obj1059_onTap_runningActionsCount == 0) {
	obj1059_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1059_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1059_onTap_activeActionGroupIndex = -1;
		$("#obj1059").trigger("obj1059_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1059) {
				console.warn("de-queueing event obj1059." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1059").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1059_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj1072 
playMovie_1062();
function playMovie_1062() {
	window.obj1059_onTap_runningActionsCount = obj1059_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1072")[0];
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
		    window.obj1059_onTap_runningActionsCount = window.obj1059_onTap_runningActionsCount - 1;

if (window.obj1059_onTap_runningActionsCount < 0) {
	window.obj1059_onTap_runningActionsCount = 0;
} else if (window.obj1059_onTap_runningActionsCount == 0) {
	obj1059_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1059_onTap_runningActionsCount = window.obj1059_onTap_runningActionsCount - 1;

if (window.obj1059_onTap_runningActionsCount < 0) {
	window.obj1059_onTap_runningActionsCount = 0;
} else if (window.obj1059_onTap_runningActionsCount == 0) {
	obj1059_onTap_actionGroup2();
}
	}
}






































};
obj1059_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1059_onTap_activeActionGroupIndex = -1;
		$("#obj1059").trigger("obj1059_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1059) {
				console.warn("de-queueing event obj1059." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1059").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1059_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1059 
hide_1063();
function hide_1063() {
	var selector = "#obj1059";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1059_onTap_runningActionsCount = obj1059_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1059_onTap_runningActionsCount = window.obj1059_onTap_runningActionsCount - 1;

if (window.obj1059_onTap_runningActionsCount < 0) {
	window.obj1059_onTap_runningActionsCount = 0;
} else if (window.obj1059_onTap_runningActionsCount == 0) {
	obj1059_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1063(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1059_onTap_runningActionsCount = window.obj1059_onTap_runningActionsCount - 1;

if (window.obj1059_onTap_runningActionsCount < 0) {
	window.obj1059_onTap_runningActionsCount = 0;
} else if (window.obj1059_onTap_runningActionsCount == 0) {
	obj1059_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1059_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1059_onTap_activeActionGroupIndex = -1;
		$("#obj1059").trigger("obj1059_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1059) {
				console.warn("de-queueing event obj1059." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1059").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1059_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj1065
(function(){
	window.obj1059_onTap_runningActionsCount = obj1059_onTap_runningActionsCount + 1;


	var selector = "#obj1065";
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
					window.obj1059_onTap_runningActionsCount = window.obj1059_onTap_runningActionsCount - 1;

if (window.obj1059_onTap_runningActionsCount < 0) {
	window.obj1059_onTap_runningActionsCount = 0;
} else if (window.obj1059_onTap_runningActionsCount == 0) {
	obj1059_onTap_actionGroup4();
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
				window.obj1059_onTap_runningActionsCount = window.obj1059_onTap_runningActionsCount - 1;

if (window.obj1059_onTap_runningActionsCount < 0) {
	window.obj1059_onTap_runningActionsCount = 0;
} else if (window.obj1059_onTap_runningActionsCount == 0) {
	obj1059_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1059_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1059_onTap_activeActionGroupIndex = -1;
		$("#obj1059").trigger("obj1059_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1059) {
				console.warn("de-queueing event obj1059." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1059").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1059_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

















































































/*
 *
 *   obj1054: Event Touch Down
 *
 */

$("#obj1054").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1054_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1054_onTap is still running");
	return;
}
var obj1054_onTap_runningActionsCount = 0;
var obj1054_onTap_loopCount = 0;
obj1054_onTap_actionGroup0();
});





































/*
 *
 *   obj1319: Event Touch Down
 *
 */

$("#obj1319").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1319_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1319_onTap is still running");
	return;
}
var obj1319_onTap_runningActionsCount = 0;
var obj1319_onTap_loopCount = 0;
obj1319_onTap_actionGroup0();
});


















/*
 *
 *   obj1043: Event Touch Down
 *
 */

$("#obj1043").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1043_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1043_onTap is still running");
	return;
}
var obj1043_onTap_runningActionsCount = 0;
var obj1043_onTap_loopCount = 0;
obj1043_onTap_actionGroup0();
});





































/*
 *
 *   obj1065: Event Touch Down
 *
 */

$("#obj1065").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1065_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1065_onTap is still running");
	return;
}
var obj1065_onTap_runningActionsCount = 0;
var obj1065_onTap_loopCount = 0;
obj1065_onTap_actionGroup0();
});


















/*
 *
 *   obj1049: Event Touch Down
 *
 */

$("#obj1049").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1049_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1049_onTap is still running");
	return;
}
var obj1049_onTap_runningActionsCount = 0;
var obj1049_onTap_loopCount = 0;
obj1049_onTap_actionGroup0();
});


















/*
 *
 *   obj1059: Event Touch Down
 *
 */

$("#obj1059").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1059_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1059_onTap is still running");
	return;
}
var obj1059_onTap_runningActionsCount = 0;
var obj1059_onTap_loopCount = 0;
obj1059_onTap_actionGroup0();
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
	
$("#obj1357").trigger('SCEventShow');
$("#obj1052").trigger('SCEventShow');
$("#obj1121").trigger('SCEventShow');
$("#obj1054").trigger('SCEventShow');
$("#obj1038").trigger('SCEventShow');
$("#obj1319").trigger('SCEventShow');
$("#obj1043").trigger('SCEventShow');
$("#obj1046").trigger('SCEventShow');
$("#obj1049").trigger('SCEventShow');
$("#obj1059").trigger('SCEventShow');
	

});