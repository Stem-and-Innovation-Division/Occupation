pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 476;
pubcoder.page.title = pubcoder.page.title || "9";
pubcoder.page.number = pubcoder.page.number || 9;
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
var obj1301_onTap_activeActionGroupIndex = -1;
var obj1301_onTap_runningActionsCount = 0;
var obj1301_onTap_loopCount = 0;
var obj487_onTap_activeActionGroupIndex = -1;
var obj487_onTap_runningActionsCount = 0;
var obj487_onTap_loopCount = 0;
var obj493_onTap_activeActionGroupIndex = -1;
var obj493_onTap_runningActionsCount = 0;
var obj493_onTap_loopCount = 0;
var obj519_onTap_activeActionGroupIndex = -1;
var obj519_onTap_runningActionsCount = 0;
var obj519_onTap_loopCount = 0;
var obj499_onTap_activeActionGroupIndex = -1;
var obj499_onTap_runningActionsCount = 0;
var obj499_onTap_loopCount = 0;
var obj502_onTap_activeActionGroupIndex = -1;
var obj502_onTap_runningActionsCount = 0;
var obj502_onTap_loopCount = 0;
var obj505_onTap_activeActionGroupIndex = -1;
var obj505_onTap_runningActionsCount = 0;
var obj505_onTap_loopCount = 0;
var obj513_onTap_activeActionGroupIndex = -1;
var obj513_onTap_runningActionsCount = 0;
var obj513_onTap_loopCount = 0;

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
		
obj1301_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1301_onTap_activeActionGroupIndex = -1;
		$("#obj1301").trigger("obj1301_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1301) {
				console.warn("de-queueing event obj1301." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1301").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1301_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1303();
function goToPage_1303() {
	window.obj1301_onTap_runningActionsCount = obj1301_onTap_runningActionsCount + 1;

	$("#anchor69")[0].click();
	window.obj1301_onTap_runningActionsCount = window.obj1301_onTap_runningActionsCount - 1;

if (window.obj1301_onTap_runningActionsCount < 0) {
	window.obj1301_onTap_runningActionsCount = 0;
} else if (window.obj1301_onTap_runningActionsCount == 0) {
	obj1301_onTap_actionGroup1();
}
}













































};
obj1301_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1301_onTap_activeActionGroupIndex = -1;
		$("#obj1301").trigger("obj1301_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1301) {
				console.warn("de-queueing event obj1301." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1301").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1301_onTap_activeActionGroupIndex = 1;
	














































};
obj487_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj487_onTap_activeActionGroupIndex = -1;
		$("#obj487").trigger("obj487_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 487) {
				console.warn("de-queueing event obj487." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj487").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj487_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_489();
function goToPage_489() {
	window.obj487_onTap_runningActionsCount = obj487_onTap_runningActionsCount + 1;

	$("#anchor70")[0].click();
	window.obj487_onTap_runningActionsCount = window.obj487_onTap_runningActionsCount - 1;

if (window.obj487_onTap_runningActionsCount < 0) {
	window.obj487_onTap_runningActionsCount = 0;
} else if (window.obj487_onTap_runningActionsCount == 0) {
	obj487_onTap_actionGroup1();
}
}













































};
obj487_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj487_onTap_activeActionGroupIndex = -1;
		$("#obj487").trigger("obj487_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 487) {
				console.warn("de-queueing event obj487." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj487").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj487_onTap_activeActionGroupIndex = 1;
	














































};
obj493_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj493_onTap_activeActionGroupIndex = -1;
		$("#obj493").trigger("obj493_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 493) {
				console.warn("de-queueing event obj493." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj493").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj493_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj511 
hide_495();
function hide_495() {
	var selector = "#obj511";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj493_onTap_runningActionsCount = obj493_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj493_onTap_runningActionsCount = window.obj493_onTap_runningActionsCount - 1;

if (window.obj493_onTap_runningActionsCount < 0) {
	window.obj493_onTap_runningActionsCount = 0;
} else if (window.obj493_onTap_runningActionsCount == 0) {
	obj493_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_495(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj493_onTap_runningActionsCount = window.obj493_onTap_runningActionsCount - 1;

if (window.obj493_onTap_runningActionsCount < 0) {
	window.obj493_onTap_runningActionsCount = 0;
} else if (window.obj493_onTap_runningActionsCount == 0) {
	obj493_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj493_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj493_onTap_activeActionGroupIndex = -1;
		$("#obj493").trigger("obj493_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 493) {
				console.warn("de-queueing event obj493." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj493").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj493_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj528
(function(){
	window.obj493_onTap_runningActionsCount = obj493_onTap_runningActionsCount + 1;


	var selector = "#obj528";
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
					window.obj493_onTap_runningActionsCount = window.obj493_onTap_runningActionsCount - 1;

if (window.obj493_onTap_runningActionsCount < 0) {
	window.obj493_onTap_runningActionsCount = 0;
} else if (window.obj493_onTap_runningActionsCount == 0) {
	obj493_onTap_actionGroup2();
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
				window.obj493_onTap_runningActionsCount = window.obj493_onTap_runningActionsCount - 1;

if (window.obj493_onTap_runningActionsCount < 0) {
	window.obj493_onTap_runningActionsCount = 0;
} else if (window.obj493_onTap_runningActionsCount == 0) {
	obj493_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj493_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj493_onTap_activeActionGroupIndex = -1;
		$("#obj493").trigger("obj493_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 493) {
				console.warn("de-queueing event obj493." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj493").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj493_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj505
(function(){
	window.obj493_onTap_runningActionsCount = obj493_onTap_runningActionsCount + 1;


	var selector = "#obj505";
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
					window.obj493_onTap_runningActionsCount = window.obj493_onTap_runningActionsCount - 1;

if (window.obj493_onTap_runningActionsCount < 0) {
	window.obj493_onTap_runningActionsCount = 0;
} else if (window.obj493_onTap_runningActionsCount == 0) {
	obj493_onTap_actionGroup3();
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
				window.obj493_onTap_runningActionsCount = window.obj493_onTap_runningActionsCount - 1;

if (window.obj493_onTap_runningActionsCount < 0) {
	window.obj493_onTap_runningActionsCount = 0;
} else if (window.obj493_onTap_runningActionsCount == 0) {
	obj493_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj493_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj493_onTap_activeActionGroupIndex = -1;
		$("#obj493").trigger("obj493_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 493) {
				console.warn("de-queueing event obj493." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj493").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj493_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj493 
hide_498();
function hide_498() {
	var selector = "#obj493";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj493_onTap_runningActionsCount = obj493_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj493_onTap_runningActionsCount = window.obj493_onTap_runningActionsCount - 1;

if (window.obj493_onTap_runningActionsCount < 0) {
	window.obj493_onTap_runningActionsCount = 0;
} else if (window.obj493_onTap_runningActionsCount == 0) {
	obj493_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_498(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj493_onTap_runningActionsCount = window.obj493_onTap_runningActionsCount - 1;

if (window.obj493_onTap_runningActionsCount < 0) {
	window.obj493_onTap_runningActionsCount = 0;
} else if (window.obj493_onTap_runningActionsCount == 0) {
	obj493_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj493_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj493_onTap_activeActionGroupIndex = -1;
		$("#obj493").trigger("obj493_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 493) {
				console.warn("de-queueing event obj493." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj493").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj493_onTap_activeActionGroupIndex = 4;
	














































};
obj519_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj519_onTap_activeActionGroupIndex = -1;
		$("#obj519").trigger("obj519_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 519) {
				console.warn("de-queueing event obj519." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj519").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj519_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj526 
hide_522();
function hide_522() {
	var selector = "#obj526";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj519_onTap_runningActionsCount = obj519_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj519_onTap_runningActionsCount = window.obj519_onTap_runningActionsCount - 1;

if (window.obj519_onTap_runningActionsCount < 0) {
	window.obj519_onTap_runningActionsCount = 0;
} else if (window.obj519_onTap_runningActionsCount == 0) {
	obj519_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_522(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj519_onTap_runningActionsCount = window.obj519_onTap_runningActionsCount - 1;

if (window.obj519_onTap_runningActionsCount < 0) {
	window.obj519_onTap_runningActionsCount = 0;
} else if (window.obj519_onTap_runningActionsCount == 0) {
	obj519_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj519 
hide_523();
function hide_523() {
	var selector = "#obj519";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj519_onTap_runningActionsCount = obj519_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj519_onTap_runningActionsCount = window.obj519_onTap_runningActionsCount - 1;

if (window.obj519_onTap_runningActionsCount < 0) {
	window.obj519_onTap_runningActionsCount = 0;
} else if (window.obj519_onTap_runningActionsCount == 0) {
	obj519_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_523(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj519_onTap_runningActionsCount = window.obj519_onTap_runningActionsCount - 1;

if (window.obj519_onTap_runningActionsCount < 0) {
	window.obj519_onTap_runningActionsCount = 0;
} else if (window.obj519_onTap_runningActionsCount == 0) {
	obj519_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj513
(function(){
	window.obj519_onTap_runningActionsCount = obj519_onTap_runningActionsCount + 1;


	var selector = "#obj513";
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
					window.obj519_onTap_runningActionsCount = window.obj519_onTap_runningActionsCount - 1;

if (window.obj519_onTap_runningActionsCount < 0) {
	window.obj519_onTap_runningActionsCount = 0;
} else if (window.obj519_onTap_runningActionsCount == 0) {
	obj519_onTap_actionGroup1();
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
				window.obj519_onTap_runningActionsCount = window.obj519_onTap_runningActionsCount - 1;

if (window.obj519_onTap_runningActionsCount < 0) {
	window.obj519_onTap_runningActionsCount = 0;
} else if (window.obj519_onTap_runningActionsCount == 0) {
	obj519_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj526 
stopMovie_521();
function stopMovie_521() {
	window.obj519_onTap_runningActionsCount = obj519_onTap_runningActionsCount + 1;

	var myVideo = $("#obj526")[0];
	myVideo.pause();
	window.obj519_onTap_runningActionsCount = window.obj519_onTap_runningActionsCount - 1;

if (window.obj519_onTap_runningActionsCount < 0) {
	window.obj519_onTap_runningActionsCount = 0;
} else if (window.obj519_onTap_runningActionsCount == 0) {
	obj519_onTap_actionGroup1();
}
}




































};
obj519_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj519_onTap_activeActionGroupIndex = -1;
		$("#obj519").trigger("obj519_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 519) {
				console.warn("de-queueing event obj519." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj519").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj519_onTap_activeActionGroupIndex = 1;
	














































};
obj499_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj499_onTap_activeActionGroupIndex = -1;
		$("#obj499").trigger("obj499_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 499) {
				console.warn("de-queueing event obj499." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj499").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj499_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_501();
function goToPage_501() {
	window.obj499_onTap_runningActionsCount = obj499_onTap_runningActionsCount + 1;

	$("#anchor71")[0].click();
	window.obj499_onTap_runningActionsCount = window.obj499_onTap_runningActionsCount - 1;

if (window.obj499_onTap_runningActionsCount < 0) {
	window.obj499_onTap_runningActionsCount = 0;
} else if (window.obj499_onTap_runningActionsCount == 0) {
	obj499_onTap_actionGroup1();
}
}













































};
obj499_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj499_onTap_activeActionGroupIndex = -1;
		$("#obj499").trigger("obj499_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 499) {
				console.warn("de-queueing event obj499." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj499").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj499_onTap_activeActionGroupIndex = 1;
	














































};
obj502_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj502_onTap_activeActionGroupIndex = -1;
		$("#obj502").trigger("obj502_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 502) {
				console.warn("de-queueing event obj502." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj502").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj502_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_504();
function goToPage_504() {
	window.obj502_onTap_runningActionsCount = obj502_onTap_runningActionsCount + 1;

	$("#anchor72")[0].click();
	window.obj502_onTap_runningActionsCount = window.obj502_onTap_runningActionsCount - 1;

if (window.obj502_onTap_runningActionsCount < 0) {
	window.obj502_onTap_runningActionsCount = 0;
} else if (window.obj502_onTap_runningActionsCount == 0) {
	obj502_onTap_actionGroup1();
}
}













































};
obj502_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj502_onTap_activeActionGroupIndex = -1;
		$("#obj502").trigger("obj502_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 502) {
				console.warn("de-queueing event obj502." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj502").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj502_onTap_activeActionGroupIndex = 1;
	














































};
obj505_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj505_onTap_activeActionGroupIndex = -1;
		$("#obj505").trigger("obj505_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 505) {
				console.warn("de-queueing event obj505." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj505").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj505_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj528 
hide_507();
function hide_507() {
	var selector = "#obj528";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj505_onTap_runningActionsCount = obj505_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj505_onTap_runningActionsCount = window.obj505_onTap_runningActionsCount - 1;

if (window.obj505_onTap_runningActionsCount < 0) {
	window.obj505_onTap_runningActionsCount = 0;
} else if (window.obj505_onTap_runningActionsCount == 0) {
	obj505_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_507(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj505_onTap_runningActionsCount = window.obj505_onTap_runningActionsCount - 1;

if (window.obj505_onTap_runningActionsCount < 0) {
	window.obj505_onTap_runningActionsCount = 0;
} else if (window.obj505_onTap_runningActionsCount == 0) {
	obj505_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj505_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj505_onTap_activeActionGroupIndex = -1;
		$("#obj505").trigger("obj505_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 505) {
				console.warn("de-queueing event obj505." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj505").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj505_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj505 
hide_509();
function hide_509() {
	var selector = "#obj505";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj505_onTap_runningActionsCount = obj505_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj505_onTap_runningActionsCount = window.obj505_onTap_runningActionsCount - 1;

if (window.obj505_onTap_runningActionsCount < 0) {
	window.obj505_onTap_runningActionsCount = 0;
} else if (window.obj505_onTap_runningActionsCount == 0) {
	obj505_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_509(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj505_onTap_runningActionsCount = window.obj505_onTap_runningActionsCount - 1;

if (window.obj505_onTap_runningActionsCount < 0) {
	window.obj505_onTap_runningActionsCount = 0;
} else if (window.obj505_onTap_runningActionsCount == 0) {
	obj505_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj511
(function(){
	window.obj505_onTap_runningActionsCount = obj505_onTap_runningActionsCount + 1;


	var selector = "#obj511";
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
					window.obj505_onTap_runningActionsCount = window.obj505_onTap_runningActionsCount - 1;

if (window.obj505_onTap_runningActionsCount < 0) {
	window.obj505_onTap_runningActionsCount = 0;
} else if (window.obj505_onTap_runningActionsCount == 0) {
	obj505_onTap_actionGroup2();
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
				window.obj505_onTap_runningActionsCount = window.obj505_onTap_runningActionsCount - 1;

if (window.obj505_onTap_runningActionsCount < 0) {
	window.obj505_onTap_runningActionsCount = 0;
} else if (window.obj505_onTap_runningActionsCount == 0) {
	obj505_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj505_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj505_onTap_activeActionGroupIndex = -1;
		$("#obj505").trigger("obj505_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 505) {
				console.warn("de-queueing event obj505." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj505").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj505_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj493
(function(){
	window.obj505_onTap_runningActionsCount = obj505_onTap_runningActionsCount + 1;


	var selector = "#obj493";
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
					window.obj505_onTap_runningActionsCount = window.obj505_onTap_runningActionsCount - 1;

if (window.obj505_onTap_runningActionsCount < 0) {
	window.obj505_onTap_runningActionsCount = 0;
} else if (window.obj505_onTap_runningActionsCount == 0) {
	obj505_onTap_actionGroup3();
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
				window.obj505_onTap_runningActionsCount = window.obj505_onTap_runningActionsCount - 1;

if (window.obj505_onTap_runningActionsCount < 0) {
	window.obj505_onTap_runningActionsCount = 0;
} else if (window.obj505_onTap_runningActionsCount == 0) {
	obj505_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj505_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj505_onTap_activeActionGroupIndex = -1;
		$("#obj505").trigger("obj505_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 505) {
				console.warn("de-queueing event obj505." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj505").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj505_onTap_activeActionGroupIndex = 3;
	














































};
obj513_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj513_onTap_activeActionGroupIndex = -1;
		$("#obj513").trigger("obj513_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 513) {
				console.warn("de-queueing event obj513." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj513").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj513_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj526
(function(){
	window.obj513_onTap_runningActionsCount = obj513_onTap_runningActionsCount + 1;


	var selector = "#obj526";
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
					window.obj513_onTap_runningActionsCount = window.obj513_onTap_runningActionsCount - 1;

if (window.obj513_onTap_runningActionsCount < 0) {
	window.obj513_onTap_runningActionsCount = 0;
} else if (window.obj513_onTap_runningActionsCount == 0) {
	obj513_onTap_actionGroup1();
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
				window.obj513_onTap_runningActionsCount = window.obj513_onTap_runningActionsCount - 1;

if (window.obj513_onTap_runningActionsCount < 0) {
	window.obj513_onTap_runningActionsCount = 0;
} else if (window.obj513_onTap_runningActionsCount == 0) {
	obj513_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj513_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj513_onTap_activeActionGroupIndex = -1;
		$("#obj513").trigger("obj513_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 513) {
				console.warn("de-queueing event obj513." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj513").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj513_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj526 
playMovie_516();
function playMovie_516() {
	window.obj513_onTap_runningActionsCount = obj513_onTap_runningActionsCount + 1;

	var myVideo = $("#obj526")[0];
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
		    window.obj513_onTap_runningActionsCount = window.obj513_onTap_runningActionsCount - 1;

if (window.obj513_onTap_runningActionsCount < 0) {
	window.obj513_onTap_runningActionsCount = 0;
} else if (window.obj513_onTap_runningActionsCount == 0) {
	obj513_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj513_onTap_runningActionsCount = window.obj513_onTap_runningActionsCount - 1;

if (window.obj513_onTap_runningActionsCount < 0) {
	window.obj513_onTap_runningActionsCount = 0;
} else if (window.obj513_onTap_runningActionsCount == 0) {
	obj513_onTap_actionGroup2();
}
	}
}






































};
obj513_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj513_onTap_activeActionGroupIndex = -1;
		$("#obj513").trigger("obj513_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 513) {
				console.warn("de-queueing event obj513." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj513").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj513_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj513 
hide_517();
function hide_517() {
	var selector = "#obj513";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj513_onTap_runningActionsCount = obj513_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj513_onTap_runningActionsCount = window.obj513_onTap_runningActionsCount - 1;

if (window.obj513_onTap_runningActionsCount < 0) {
	window.obj513_onTap_runningActionsCount = 0;
} else if (window.obj513_onTap_runningActionsCount == 0) {
	obj513_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_517(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj513_onTap_runningActionsCount = window.obj513_onTap_runningActionsCount - 1;

if (window.obj513_onTap_runningActionsCount < 0) {
	window.obj513_onTap_runningActionsCount = 0;
} else if (window.obj513_onTap_runningActionsCount == 0) {
	obj513_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj513_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj513_onTap_activeActionGroupIndex = -1;
		$("#obj513").trigger("obj513_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 513) {
				console.warn("de-queueing event obj513." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj513").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj513_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj519
(function(){
	window.obj513_onTap_runningActionsCount = obj513_onTap_runningActionsCount + 1;


	var selector = "#obj519";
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
					window.obj513_onTap_runningActionsCount = window.obj513_onTap_runningActionsCount - 1;

if (window.obj513_onTap_runningActionsCount < 0) {
	window.obj513_onTap_runningActionsCount = 0;
} else if (window.obj513_onTap_runningActionsCount == 0) {
	obj513_onTap_actionGroup4();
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
				window.obj513_onTap_runningActionsCount = window.obj513_onTap_runningActionsCount - 1;

if (window.obj513_onTap_runningActionsCount < 0) {
	window.obj513_onTap_runningActionsCount = 0;
} else if (window.obj513_onTap_runningActionsCount == 0) {
	obj513_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj513_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj513_onTap_activeActionGroupIndex = -1;
		$("#obj513").trigger("obj513_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 513) {
				console.warn("de-queueing event obj513." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj513").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj513_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		




































































































/*
 *
 *   obj1301: Event Touch Down
 *
 */

$("#obj1301").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1301_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1301_onTap is still running");
	return;
}
var obj1301_onTap_runningActionsCount = 0;
var obj1301_onTap_loopCount = 0;
obj1301_onTap_actionGroup0();
});


















/*
 *
 *   obj487: Event Touch Down
 *
 */

$("#obj487").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj487_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj487_onTap is still running");
	return;
}
var obj487_onTap_runningActionsCount = 0;
var obj487_onTap_loopCount = 0;
obj487_onTap_actionGroup0();
});


















/*
 *
 *   obj493: Event Touch Down
 *
 */

$("#obj493").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj493_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj493_onTap is still running");
	return;
}
var obj493_onTap_runningActionsCount = 0;
var obj493_onTap_loopCount = 0;
obj493_onTap_actionGroup0();
});





































/*
 *
 *   obj519: Event Touch Down
 *
 */

$("#obj519").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj519_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj519_onTap is still running");
	return;
}
var obj519_onTap_runningActionsCount = 0;
var obj519_onTap_loopCount = 0;
obj519_onTap_actionGroup0();
});


















/*
 *
 *   obj499: Event Touch Down
 *
 */

$("#obj499").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj499_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj499_onTap is still running");
	return;
}
var obj499_onTap_runningActionsCount = 0;
var obj499_onTap_loopCount = 0;
obj499_onTap_actionGroup0();
});


















/*
 *
 *   obj502: Event Touch Down
 *
 */

$("#obj502").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj502_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj502_onTap is still running");
	return;
}
var obj502_onTap_runningActionsCount = 0;
var obj502_onTap_loopCount = 0;
obj502_onTap_actionGroup0();
});


















/*
 *
 *   obj505: Event Touch Down
 *
 */

$("#obj505").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj505_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj505_onTap is still running");
	return;
}
var obj505_onTap_runningActionsCount = 0;
var obj505_onTap_loopCount = 0;
obj505_onTap_actionGroup0();
});


















/*
 *
 *   obj513: Event Touch Down
 *
 */

$("#obj513").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj513_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj513_onTap is still running");
	return;
}
var obj513_onTap_runningActionsCount = 0;
var obj513_onTap_loopCount = 0;
obj513_onTap_actionGroup0();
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
	
$("#obj1349").trigger('SCEventShow');
$("#obj511").trigger('SCEventShow');
$("#obj482").trigger('SCEventShow');
$("#obj1301").trigger('SCEventShow');
$("#obj487").trigger('SCEventShow');
$("#obj493").trigger('SCEventShow');
$("#obj490").trigger('SCEventShow');
$("#obj499").trigger('SCEventShow');
$("#obj502").trigger('SCEventShow');
$("#obj513").trigger('SCEventShow');
	

});