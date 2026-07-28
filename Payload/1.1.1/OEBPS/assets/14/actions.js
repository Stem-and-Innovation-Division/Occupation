pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 847;
pubcoder.page.title = pubcoder.page.title || "14";
pubcoder.page.number = pubcoder.page.number || 14;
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
var obj980_onTap_activeActionGroupIndex = -1;
var obj980_onTap_runningActionsCount = 0;
var obj980_onTap_loopCount = 0;
var obj1316_onTap_activeActionGroupIndex = -1;
var obj1316_onTap_runningActionsCount = 0;
var obj1316_onTap_loopCount = 0;
var obj1173_onTap_activeActionGroupIndex = -1;
var obj1173_onTap_runningActionsCount = 0;
var obj1173_onTap_loopCount = 0;
var obj1179_onTap_activeActionGroupIndex = -1;
var obj1179_onTap_runningActionsCount = 0;
var obj1179_onTap_loopCount = 0;
var obj867_onTap_activeActionGroupIndex = -1;
var obj867_onTap_runningActionsCount = 0;
var obj867_onTap_loopCount = 0;
var obj1192_onTap_activeActionGroupIndex = -1;
var obj1192_onTap_runningActionsCount = 0;
var obj1192_onTap_loopCount = 0;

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
		
obj980_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj980_onTap_activeActionGroupIndex = -1;
		$("#obj980").trigger("obj980_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 980) {
				console.warn("de-queueing event obj980." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj980").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj980_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_982();
function goToPage_982() {
	window.obj980_onTap_runningActionsCount = obj980_onTap_runningActionsCount + 1;

	$("#anchor101")[0].click();
	window.obj980_onTap_runningActionsCount = window.obj980_onTap_runningActionsCount - 1;

if (window.obj980_onTap_runningActionsCount < 0) {
	window.obj980_onTap_runningActionsCount = 0;
} else if (window.obj980_onTap_runningActionsCount == 0) {
	obj980_onTap_actionGroup1();
}
}













































};
obj980_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj980_onTap_activeActionGroupIndex = -1;
		$("#obj980").trigger("obj980_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 980) {
				console.warn("de-queueing event obj980." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj980").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj980_onTap_activeActionGroupIndex = 1;
	














































};
obj1316_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1316_onTap_activeActionGroupIndex = -1;
		$("#obj1316").trigger("obj1316_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1316) {
				console.warn("de-queueing event obj1316." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1316").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1316_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1318();
function goToPage_1318() {
	window.obj1316_onTap_runningActionsCount = obj1316_onTap_runningActionsCount + 1;

	$("#anchor102")[0].click();
	window.obj1316_onTap_runningActionsCount = window.obj1316_onTap_runningActionsCount - 1;

if (window.obj1316_onTap_runningActionsCount < 0) {
	window.obj1316_onTap_runningActionsCount = 0;
} else if (window.obj1316_onTap_runningActionsCount == 0) {
	obj1316_onTap_actionGroup1();
}
}













































};
obj1316_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1316_onTap_activeActionGroupIndex = -1;
		$("#obj1316").trigger("obj1316_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1316) {
				console.warn("de-queueing event obj1316." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1316").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1316_onTap_activeActionGroupIndex = 1;
	














































};
obj1173_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1173_onTap_activeActionGroupIndex = -1;
		$("#obj1173").trigger("obj1173_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1173) {
				console.warn("de-queueing event obj1173." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1173").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1173_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1175();
function goToPage_1175() {
	window.obj1173_onTap_runningActionsCount = obj1173_onTap_runningActionsCount + 1;

	$("#anchor103")[0].click();
	window.obj1173_onTap_runningActionsCount = window.obj1173_onTap_runningActionsCount - 1;

if (window.obj1173_onTap_runningActionsCount < 0) {
	window.obj1173_onTap_runningActionsCount = 0;
} else if (window.obj1173_onTap_runningActionsCount == 0) {
	obj1173_onTap_actionGroup1();
}
}













































};
obj1173_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1173_onTap_activeActionGroupIndex = -1;
		$("#obj1173").trigger("obj1173_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1173) {
				console.warn("de-queueing event obj1173." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1173").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1173_onTap_activeActionGroupIndex = 1;
	














































};
obj1179_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1179_onTap_activeActionGroupIndex = -1;
		$("#obj1179").trigger("obj1179_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1179) {
				console.warn("de-queueing event obj1179." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1179").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1179_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1171 
hide_1182();
function hide_1182() {
	var selector = "#obj1171";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1179_onTap_runningActionsCount = obj1179_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1179_onTap_runningActionsCount = window.obj1179_onTap_runningActionsCount - 1;

if (window.obj1179_onTap_runningActionsCount < 0) {
	window.obj1179_onTap_runningActionsCount = 0;
} else if (window.obj1179_onTap_runningActionsCount == 0) {
	obj1179_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1182(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1179_onTap_runningActionsCount = window.obj1179_onTap_runningActionsCount - 1;

if (window.obj1179_onTap_runningActionsCount < 0) {
	window.obj1179_onTap_runningActionsCount = 0;
} else if (window.obj1179_onTap_runningActionsCount == 0) {
	obj1179_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj1179 
hide_1183();
function hide_1183() {
	var selector = "#obj1179";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1179_onTap_runningActionsCount = obj1179_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1179_onTap_runningActionsCount = window.obj1179_onTap_runningActionsCount - 1;

if (window.obj1179_onTap_runningActionsCount < 0) {
	window.obj1179_onTap_runningActionsCount = 0;
} else if (window.obj1179_onTap_runningActionsCount == 0) {
	obj1179_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1183(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1179_onTap_runningActionsCount = window.obj1179_onTap_runningActionsCount - 1;

if (window.obj1179_onTap_runningActionsCount < 0) {
	window.obj1179_onTap_runningActionsCount = 0;
} else if (window.obj1179_onTap_runningActionsCount == 0) {
	obj1179_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj1192
(function(){
	window.obj1179_onTap_runningActionsCount = obj1179_onTap_runningActionsCount + 1;


	var selector = "#obj1192";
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
					window.obj1179_onTap_runningActionsCount = window.obj1179_onTap_runningActionsCount - 1;

if (window.obj1179_onTap_runningActionsCount < 0) {
	window.obj1179_onTap_runningActionsCount = 0;
} else if (window.obj1179_onTap_runningActionsCount == 0) {
	obj1179_onTap_actionGroup1();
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
				window.obj1179_onTap_runningActionsCount = window.obj1179_onTap_runningActionsCount - 1;

if (window.obj1179_onTap_runningActionsCount < 0) {
	window.obj1179_onTap_runningActionsCount = 0;
} else if (window.obj1179_onTap_runningActionsCount == 0) {
	obj1179_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj1171 
stopMovie_1181();
function stopMovie_1181() {
	window.obj1179_onTap_runningActionsCount = obj1179_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1171")[0];
	myVideo.pause();
	window.obj1179_onTap_runningActionsCount = window.obj1179_onTap_runningActionsCount - 1;

if (window.obj1179_onTap_runningActionsCount < 0) {
	window.obj1179_onTap_runningActionsCount = 0;
} else if (window.obj1179_onTap_runningActionsCount == 0) {
	obj1179_onTap_actionGroup1();
}
}




































};
obj1179_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1179_onTap_activeActionGroupIndex = -1;
		$("#obj1179").trigger("obj1179_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1179) {
				console.warn("de-queueing event obj1179." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1179").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1179_onTap_activeActionGroupIndex = 1;
	














































};
obj867_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj867_onTap_activeActionGroupIndex = -1;
		$("#obj867").trigger("obj867_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 867) {
				console.warn("de-queueing event obj867." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj867").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj867_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_869();
function goToPage_869() {
	window.obj867_onTap_runningActionsCount = obj867_onTap_runningActionsCount + 1;

	$("#anchor104")[0].click();
	window.obj867_onTap_runningActionsCount = window.obj867_onTap_runningActionsCount - 1;

if (window.obj867_onTap_runningActionsCount < 0) {
	window.obj867_onTap_runningActionsCount = 0;
} else if (window.obj867_onTap_runningActionsCount == 0) {
	obj867_onTap_actionGroup1();
}
}













































};
obj867_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj867_onTap_activeActionGroupIndex = -1;
		$("#obj867").trigger("obj867_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 867) {
				console.warn("de-queueing event obj867." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj867").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj867_onTap_activeActionGroupIndex = 1;
	














































};
obj1192_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1192_onTap_activeActionGroupIndex = -1;
		$("#obj1192").trigger("obj1192_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1192) {
				console.warn("de-queueing event obj1192." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1192").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1192_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj1171
(function(){
	window.obj1192_onTap_runningActionsCount = obj1192_onTap_runningActionsCount + 1;


	var selector = "#obj1171";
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
					window.obj1192_onTap_runningActionsCount = window.obj1192_onTap_runningActionsCount - 1;

if (window.obj1192_onTap_runningActionsCount < 0) {
	window.obj1192_onTap_runningActionsCount = 0;
} else if (window.obj1192_onTap_runningActionsCount == 0) {
	obj1192_onTap_actionGroup1();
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
				window.obj1192_onTap_runningActionsCount = window.obj1192_onTap_runningActionsCount - 1;

if (window.obj1192_onTap_runningActionsCount < 0) {
	window.obj1192_onTap_runningActionsCount = 0;
} else if (window.obj1192_onTap_runningActionsCount == 0) {
	obj1192_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1192_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1192_onTap_activeActionGroupIndex = -1;
		$("#obj1192").trigger("obj1192_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1192) {
				console.warn("de-queueing event obj1192." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1192").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1192_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj1171 
playMovie_1195();
function playMovie_1195() {
	window.obj1192_onTap_runningActionsCount = obj1192_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1171")[0];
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
		    window.obj1192_onTap_runningActionsCount = window.obj1192_onTap_runningActionsCount - 1;

if (window.obj1192_onTap_runningActionsCount < 0) {
	window.obj1192_onTap_runningActionsCount = 0;
} else if (window.obj1192_onTap_runningActionsCount == 0) {
	obj1192_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1192_onTap_runningActionsCount = window.obj1192_onTap_runningActionsCount - 1;

if (window.obj1192_onTap_runningActionsCount < 0) {
	window.obj1192_onTap_runningActionsCount = 0;
} else if (window.obj1192_onTap_runningActionsCount == 0) {
	obj1192_onTap_actionGroup2();
}
	}
}






































};
obj1192_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1192_onTap_activeActionGroupIndex = -1;
		$("#obj1192").trigger("obj1192_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1192) {
				console.warn("de-queueing event obj1192." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1192").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1192_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1192 
hide_1196();
function hide_1196() {
	var selector = "#obj1192";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1192_onTap_runningActionsCount = obj1192_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1192_onTap_runningActionsCount = window.obj1192_onTap_runningActionsCount - 1;

if (window.obj1192_onTap_runningActionsCount < 0) {
	window.obj1192_onTap_runningActionsCount = 0;
} else if (window.obj1192_onTap_runningActionsCount == 0) {
	obj1192_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1196(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1192_onTap_runningActionsCount = window.obj1192_onTap_runningActionsCount - 1;

if (window.obj1192_onTap_runningActionsCount < 0) {
	window.obj1192_onTap_runningActionsCount = 0;
} else if (window.obj1192_onTap_runningActionsCount == 0) {
	obj1192_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1192_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1192_onTap_activeActionGroupIndex = -1;
		$("#obj1192").trigger("obj1192_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1192) {
				console.warn("de-queueing event obj1192." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1192").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1192_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj1179
(function(){
	window.obj1192_onTap_runningActionsCount = obj1192_onTap_runningActionsCount + 1;


	var selector = "#obj1179";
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
					window.obj1192_onTap_runningActionsCount = window.obj1192_onTap_runningActionsCount - 1;

if (window.obj1192_onTap_runningActionsCount < 0) {
	window.obj1192_onTap_runningActionsCount = 0;
} else if (window.obj1192_onTap_runningActionsCount == 0) {
	obj1192_onTap_actionGroup4();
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
				window.obj1192_onTap_runningActionsCount = window.obj1192_onTap_runningActionsCount - 1;

if (window.obj1192_onTap_runningActionsCount < 0) {
	window.obj1192_onTap_runningActionsCount = 0;
} else if (window.obj1192_onTap_runningActionsCount == 0) {
	obj1192_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1192_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1192_onTap_activeActionGroupIndex = -1;
		$("#obj1192").trigger("obj1192_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1192) {
				console.warn("de-queueing event obj1192." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1192").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1192_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

















































































/*
 *
 *   obj980: Event Touch Down
 *
 */

$("#obj980").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj980_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj980_onTap is still running");
	return;
}
var obj980_onTap_runningActionsCount = 0;
var obj980_onTap_loopCount = 0;
obj980_onTap_actionGroup0();
});





































/*
 *
 *   obj1316: Event Touch Down
 *
 */

$("#obj1316").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1316_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1316_onTap is still running");
	return;
}
var obj1316_onTap_runningActionsCount = 0;
var obj1316_onTap_loopCount = 0;
obj1316_onTap_actionGroup0();
});


















/*
 *
 *   obj1173: Event Touch Down
 *
 */

$("#obj1173").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1173_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1173_onTap is still running");
	return;
}
var obj1173_onTap_runningActionsCount = 0;
var obj1173_onTap_loopCount = 0;
obj1173_onTap_actionGroup0();
});





































/*
 *
 *   obj1179: Event Touch Down
 *
 */

$("#obj1179").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1179_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1179_onTap is still running");
	return;
}
var obj1179_onTap_runningActionsCount = 0;
var obj1179_onTap_loopCount = 0;
obj1179_onTap_actionGroup0();
});


















/*
 *
 *   obj867: Event Touch Down
 *
 */

$("#obj867").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj867_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj867_onTap is still running");
	return;
}
var obj867_onTap_runningActionsCount = 0;
var obj867_onTap_loopCount = 0;
obj867_onTap_actionGroup0();
});


















/*
 *
 *   obj1192: Event Touch Down
 *
 */

$("#obj1192").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1192_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1192_onTap is still running");
	return;
}
var obj1192_onTap_runningActionsCount = 0;
var obj1192_onTap_loopCount = 0;
obj1192_onTap_actionGroup0();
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
	
$("#obj1355").trigger('SCEventShow');
$("#obj870").trigger('SCEventShow');
$("#obj851").trigger('SCEventShow');
$("#obj980").trigger('SCEventShow');
$("#obj853").trigger('SCEventShow');
$("#obj1316").trigger('SCEventShow');
$("#obj1173").trigger('SCEventShow');
$("#obj1176").trigger('SCEventShow');
$("#obj867").trigger('SCEventShow');
$("#obj1192").trigger('SCEventShow');
	

});