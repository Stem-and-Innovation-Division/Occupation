pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 132;
pubcoder.page.title = pubcoder.page.title || "3";
pubcoder.page.number = pubcoder.page.number || 3;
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
var obj140_onTap_activeActionGroupIndex = -1;
var obj140_onTap_runningActionsCount = 0;
var obj140_onTap_loopCount = 0;
var obj143_onTap_activeActionGroupIndex = -1;
var obj143_onTap_runningActionsCount = 0;
var obj143_onTap_loopCount = 0;
var obj149_onTap_activeActionGroupIndex = -1;
var obj149_onTap_runningActionsCount = 0;
var obj149_onTap_loopCount = 0;
var obj175_onTap_activeActionGroupIndex = -1;
var obj175_onTap_runningActionsCount = 0;
var obj175_onTap_loopCount = 0;
var obj155_onTap_activeActionGroupIndex = -1;
var obj155_onTap_runningActionsCount = 0;
var obj155_onTap_loopCount = 0;
var obj158_onTap_activeActionGroupIndex = -1;
var obj158_onTap_runningActionsCount = 0;
var obj158_onTap_loopCount = 0;
var obj161_onTap_activeActionGroupIndex = -1;
var obj161_onTap_runningActionsCount = 0;
var obj161_onTap_loopCount = 0;
var obj169_onTap_activeActionGroupIndex = -1;
var obj169_onTap_runningActionsCount = 0;
var obj169_onTap_loopCount = 0;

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
		
obj140_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj140_onTap_activeActionGroupIndex = -1;
		$("#obj140").trigger("obj140_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 140) {
				console.warn("de-queueing event obj140." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj140").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj140_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_142();
function goToPage_142() {
	window.obj140_onTap_runningActionsCount = obj140_onTap_runningActionsCount + 1;

	$("#anchor27")[0].click();
	window.obj140_onTap_runningActionsCount = window.obj140_onTap_runningActionsCount - 1;

if (window.obj140_onTap_runningActionsCount < 0) {
	window.obj140_onTap_runningActionsCount = 0;
} else if (window.obj140_onTap_runningActionsCount == 0) {
	obj140_onTap_actionGroup1();
}
}













































};
obj140_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj140_onTap_activeActionGroupIndex = -1;
		$("#obj140").trigger("obj140_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 140) {
				console.warn("de-queueing event obj140." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj140").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj140_onTap_activeActionGroupIndex = 1;
	














































};
obj143_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj143_onTap_activeActionGroupIndex = -1;
		$("#obj143").trigger("obj143_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 143) {
				console.warn("de-queueing event obj143." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj143").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj143_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_145();
function goToPage_145() {
	window.obj143_onTap_runningActionsCount = obj143_onTap_runningActionsCount + 1;

	$("#anchor28")[0].click();
	window.obj143_onTap_runningActionsCount = window.obj143_onTap_runningActionsCount - 1;

if (window.obj143_onTap_runningActionsCount < 0) {
	window.obj143_onTap_runningActionsCount = 0;
} else if (window.obj143_onTap_runningActionsCount == 0) {
	obj143_onTap_actionGroup1();
}
}













































};
obj143_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj143_onTap_activeActionGroupIndex = -1;
		$("#obj143").trigger("obj143_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 143) {
				console.warn("de-queueing event obj143." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj143").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj143_onTap_activeActionGroupIndex = 1;
	














































};
obj149_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj149_onTap_activeActionGroupIndex = -1;
		$("#obj149").trigger("obj149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 149) {
				console.warn("de-queueing event obj149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj149_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj167 
hide_151();
function hide_151() {
	var selector = "#obj167";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj149_onTap_runningActionsCount = obj149_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj149_onTap_runningActionsCount = window.obj149_onTap_runningActionsCount - 1;

if (window.obj149_onTap_runningActionsCount < 0) {
	window.obj149_onTap_runningActionsCount = 0;
} else if (window.obj149_onTap_runningActionsCount == 0) {
	obj149_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_151(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj149_onTap_runningActionsCount = window.obj149_onTap_runningActionsCount - 1;

if (window.obj149_onTap_runningActionsCount < 0) {
	window.obj149_onTap_runningActionsCount = 0;
} else if (window.obj149_onTap_runningActionsCount == 0) {
	obj149_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj149_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj149_onTap_activeActionGroupIndex = -1;
		$("#obj149").trigger("obj149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 149) {
				console.warn("de-queueing event obj149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj149_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj184
(function(){
	window.obj149_onTap_runningActionsCount = obj149_onTap_runningActionsCount + 1;


	var selector = "#obj184";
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
					window.obj149_onTap_runningActionsCount = window.obj149_onTap_runningActionsCount - 1;

if (window.obj149_onTap_runningActionsCount < 0) {
	window.obj149_onTap_runningActionsCount = 0;
} else if (window.obj149_onTap_runningActionsCount == 0) {
	obj149_onTap_actionGroup2();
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
				window.obj149_onTap_runningActionsCount = window.obj149_onTap_runningActionsCount - 1;

if (window.obj149_onTap_runningActionsCount < 0) {
	window.obj149_onTap_runningActionsCount = 0;
} else if (window.obj149_onTap_runningActionsCount == 0) {
	obj149_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj149_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj149_onTap_activeActionGroupIndex = -1;
		$("#obj149").trigger("obj149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 149) {
				console.warn("de-queueing event obj149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj149_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj161
(function(){
	window.obj149_onTap_runningActionsCount = obj149_onTap_runningActionsCount + 1;


	var selector = "#obj161";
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
					window.obj149_onTap_runningActionsCount = window.obj149_onTap_runningActionsCount - 1;

if (window.obj149_onTap_runningActionsCount < 0) {
	window.obj149_onTap_runningActionsCount = 0;
} else if (window.obj149_onTap_runningActionsCount == 0) {
	obj149_onTap_actionGroup3();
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
				window.obj149_onTap_runningActionsCount = window.obj149_onTap_runningActionsCount - 1;

if (window.obj149_onTap_runningActionsCount < 0) {
	window.obj149_onTap_runningActionsCount = 0;
} else if (window.obj149_onTap_runningActionsCount == 0) {
	obj149_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj149_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj149_onTap_activeActionGroupIndex = -1;
		$("#obj149").trigger("obj149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 149) {
				console.warn("de-queueing event obj149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj149_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj149 
hide_154();
function hide_154() {
	var selector = "#obj149";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj149_onTap_runningActionsCount = obj149_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj149_onTap_runningActionsCount = window.obj149_onTap_runningActionsCount - 1;

if (window.obj149_onTap_runningActionsCount < 0) {
	window.obj149_onTap_runningActionsCount = 0;
} else if (window.obj149_onTap_runningActionsCount == 0) {
	obj149_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_154(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj149_onTap_runningActionsCount = window.obj149_onTap_runningActionsCount - 1;

if (window.obj149_onTap_runningActionsCount < 0) {
	window.obj149_onTap_runningActionsCount = 0;
} else if (window.obj149_onTap_runningActionsCount == 0) {
	obj149_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj149_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj149_onTap_activeActionGroupIndex = -1;
		$("#obj149").trigger("obj149_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 149) {
				console.warn("de-queueing event obj149." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj149").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj149_onTap_activeActionGroupIndex = 4;
	














































};
obj175_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj175_onTap_activeActionGroupIndex = -1;
		$("#obj175").trigger("obj175_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 175) {
				console.warn("de-queueing event obj175." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj175").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj175_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj182 
hide_178();
function hide_178() {
	var selector = "#obj182";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj175_onTap_runningActionsCount = obj175_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj175_onTap_runningActionsCount = window.obj175_onTap_runningActionsCount - 1;

if (window.obj175_onTap_runningActionsCount < 0) {
	window.obj175_onTap_runningActionsCount = 0;
} else if (window.obj175_onTap_runningActionsCount == 0) {
	obj175_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_178(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj175_onTap_runningActionsCount = window.obj175_onTap_runningActionsCount - 1;

if (window.obj175_onTap_runningActionsCount < 0) {
	window.obj175_onTap_runningActionsCount = 0;
} else if (window.obj175_onTap_runningActionsCount == 0) {
	obj175_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj175 
hide_179();
function hide_179() {
	var selector = "#obj175";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj175_onTap_runningActionsCount = obj175_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj175_onTap_runningActionsCount = window.obj175_onTap_runningActionsCount - 1;

if (window.obj175_onTap_runningActionsCount < 0) {
	window.obj175_onTap_runningActionsCount = 0;
} else if (window.obj175_onTap_runningActionsCount == 0) {
	obj175_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_179(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj175_onTap_runningActionsCount = window.obj175_onTap_runningActionsCount - 1;

if (window.obj175_onTap_runningActionsCount < 0) {
	window.obj175_onTap_runningActionsCount = 0;
} else if (window.obj175_onTap_runningActionsCount == 0) {
	obj175_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj169
(function(){
	window.obj175_onTap_runningActionsCount = obj175_onTap_runningActionsCount + 1;


	var selector = "#obj169";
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
					window.obj175_onTap_runningActionsCount = window.obj175_onTap_runningActionsCount - 1;

if (window.obj175_onTap_runningActionsCount < 0) {
	window.obj175_onTap_runningActionsCount = 0;
} else if (window.obj175_onTap_runningActionsCount == 0) {
	obj175_onTap_actionGroup1();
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
				window.obj175_onTap_runningActionsCount = window.obj175_onTap_runningActionsCount - 1;

if (window.obj175_onTap_runningActionsCount < 0) {
	window.obj175_onTap_runningActionsCount = 0;
} else if (window.obj175_onTap_runningActionsCount == 0) {
	obj175_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj182 
stopMovie_177();
function stopMovie_177() {
	window.obj175_onTap_runningActionsCount = obj175_onTap_runningActionsCount + 1;

	var myVideo = $("#obj182")[0];
	myVideo.pause();
	window.obj175_onTap_runningActionsCount = window.obj175_onTap_runningActionsCount - 1;

if (window.obj175_onTap_runningActionsCount < 0) {
	window.obj175_onTap_runningActionsCount = 0;
} else if (window.obj175_onTap_runningActionsCount == 0) {
	obj175_onTap_actionGroup1();
}
}




































};
obj175_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj175_onTap_activeActionGroupIndex = -1;
		$("#obj175").trigger("obj175_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 175) {
				console.warn("de-queueing event obj175." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj175").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj175_onTap_activeActionGroupIndex = 1;
	














































};
obj155_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj155_onTap_activeActionGroupIndex = -1;
		$("#obj155").trigger("obj155_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 155) {
				console.warn("de-queueing event obj155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj155_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_157();
function goToPage_157() {
	window.obj155_onTap_runningActionsCount = obj155_onTap_runningActionsCount + 1;

	$("#anchor29")[0].click();
	window.obj155_onTap_runningActionsCount = window.obj155_onTap_runningActionsCount - 1;

if (window.obj155_onTap_runningActionsCount < 0) {
	window.obj155_onTap_runningActionsCount = 0;
} else if (window.obj155_onTap_runningActionsCount == 0) {
	obj155_onTap_actionGroup1();
}
}













































};
obj155_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj155_onTap_activeActionGroupIndex = -1;
		$("#obj155").trigger("obj155_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 155) {
				console.warn("de-queueing event obj155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj155_onTap_activeActionGroupIndex = 1;
	














































};
obj158_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj158_onTap_activeActionGroupIndex = -1;
		$("#obj158").trigger("obj158_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 158) {
				console.warn("de-queueing event obj158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj158_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_160();
function goToPage_160() {
	window.obj158_onTap_runningActionsCount = obj158_onTap_runningActionsCount + 1;

	$("#anchor30")[0].click();
	window.obj158_onTap_runningActionsCount = window.obj158_onTap_runningActionsCount - 1;

if (window.obj158_onTap_runningActionsCount < 0) {
	window.obj158_onTap_runningActionsCount = 0;
} else if (window.obj158_onTap_runningActionsCount == 0) {
	obj158_onTap_actionGroup1();
}
}













































};
obj158_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj158_onTap_activeActionGroupIndex = -1;
		$("#obj158").trigger("obj158_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 158) {
				console.warn("de-queueing event obj158." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj158").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj158_onTap_activeActionGroupIndex = 1;
	














































};
obj161_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj161_onTap_activeActionGroupIndex = -1;
		$("#obj161").trigger("obj161_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 161) {
				console.warn("de-queueing event obj161." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj161").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj161_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj184 
hide_163();
function hide_163() {
	var selector = "#obj184";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj161_onTap_runningActionsCount = obj161_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj161_onTap_runningActionsCount = window.obj161_onTap_runningActionsCount - 1;

if (window.obj161_onTap_runningActionsCount < 0) {
	window.obj161_onTap_runningActionsCount = 0;
} else if (window.obj161_onTap_runningActionsCount == 0) {
	obj161_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_163(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj161_onTap_runningActionsCount = window.obj161_onTap_runningActionsCount - 1;

if (window.obj161_onTap_runningActionsCount < 0) {
	window.obj161_onTap_runningActionsCount = 0;
} else if (window.obj161_onTap_runningActionsCount == 0) {
	obj161_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj161_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj161_onTap_activeActionGroupIndex = -1;
		$("#obj161").trigger("obj161_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 161) {
				console.warn("de-queueing event obj161." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj161").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj161_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj161 
hide_165();
function hide_165() {
	var selector = "#obj161";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj161_onTap_runningActionsCount = obj161_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj161_onTap_runningActionsCount = window.obj161_onTap_runningActionsCount - 1;

if (window.obj161_onTap_runningActionsCount < 0) {
	window.obj161_onTap_runningActionsCount = 0;
} else if (window.obj161_onTap_runningActionsCount == 0) {
	obj161_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_165(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj161_onTap_runningActionsCount = window.obj161_onTap_runningActionsCount - 1;

if (window.obj161_onTap_runningActionsCount < 0) {
	window.obj161_onTap_runningActionsCount = 0;
} else if (window.obj161_onTap_runningActionsCount == 0) {
	obj161_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj167
(function(){
	window.obj161_onTap_runningActionsCount = obj161_onTap_runningActionsCount + 1;


	var selector = "#obj167";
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
					window.obj161_onTap_runningActionsCount = window.obj161_onTap_runningActionsCount - 1;

if (window.obj161_onTap_runningActionsCount < 0) {
	window.obj161_onTap_runningActionsCount = 0;
} else if (window.obj161_onTap_runningActionsCount == 0) {
	obj161_onTap_actionGroup2();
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
				window.obj161_onTap_runningActionsCount = window.obj161_onTap_runningActionsCount - 1;

if (window.obj161_onTap_runningActionsCount < 0) {
	window.obj161_onTap_runningActionsCount = 0;
} else if (window.obj161_onTap_runningActionsCount == 0) {
	obj161_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj161_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj161_onTap_activeActionGroupIndex = -1;
		$("#obj161").trigger("obj161_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 161) {
				console.warn("de-queueing event obj161." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj161").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj161_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj149
(function(){
	window.obj161_onTap_runningActionsCount = obj161_onTap_runningActionsCount + 1;


	var selector = "#obj149";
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
					window.obj161_onTap_runningActionsCount = window.obj161_onTap_runningActionsCount - 1;

if (window.obj161_onTap_runningActionsCount < 0) {
	window.obj161_onTap_runningActionsCount = 0;
} else if (window.obj161_onTap_runningActionsCount == 0) {
	obj161_onTap_actionGroup3();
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
				window.obj161_onTap_runningActionsCount = window.obj161_onTap_runningActionsCount - 1;

if (window.obj161_onTap_runningActionsCount < 0) {
	window.obj161_onTap_runningActionsCount = 0;
} else if (window.obj161_onTap_runningActionsCount == 0) {
	obj161_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj161_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj161_onTap_activeActionGroupIndex = -1;
		$("#obj161").trigger("obj161_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 161) {
				console.warn("de-queueing event obj161." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj161").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj161_onTap_activeActionGroupIndex = 3;
	














































};
obj169_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj169_onTap_activeActionGroupIndex = -1;
		$("#obj169").trigger("obj169_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 169) {
				console.warn("de-queueing event obj169." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj169").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj169_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj182
(function(){
	window.obj169_onTap_runningActionsCount = obj169_onTap_runningActionsCount + 1;


	var selector = "#obj182";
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
					window.obj169_onTap_runningActionsCount = window.obj169_onTap_runningActionsCount - 1;

if (window.obj169_onTap_runningActionsCount < 0) {
	window.obj169_onTap_runningActionsCount = 0;
} else if (window.obj169_onTap_runningActionsCount == 0) {
	obj169_onTap_actionGroup1();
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
				window.obj169_onTap_runningActionsCount = window.obj169_onTap_runningActionsCount - 1;

if (window.obj169_onTap_runningActionsCount < 0) {
	window.obj169_onTap_runningActionsCount = 0;
} else if (window.obj169_onTap_runningActionsCount == 0) {
	obj169_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj169_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj169_onTap_activeActionGroupIndex = -1;
		$("#obj169").trigger("obj169_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 169) {
				console.warn("de-queueing event obj169." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj169").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj169_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj182 
playMovie_172();
function playMovie_172() {
	window.obj169_onTap_runningActionsCount = obj169_onTap_runningActionsCount + 1;

	var myVideo = $("#obj182")[0];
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
		    window.obj169_onTap_runningActionsCount = window.obj169_onTap_runningActionsCount - 1;

if (window.obj169_onTap_runningActionsCount < 0) {
	window.obj169_onTap_runningActionsCount = 0;
} else if (window.obj169_onTap_runningActionsCount == 0) {
	obj169_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj169_onTap_runningActionsCount = window.obj169_onTap_runningActionsCount - 1;

if (window.obj169_onTap_runningActionsCount < 0) {
	window.obj169_onTap_runningActionsCount = 0;
} else if (window.obj169_onTap_runningActionsCount == 0) {
	obj169_onTap_actionGroup2();
}
	}
}






































};
obj169_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj169_onTap_activeActionGroupIndex = -1;
		$("#obj169").trigger("obj169_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 169) {
				console.warn("de-queueing event obj169." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj169").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj169_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj169 
hide_173();
function hide_173() {
	var selector = "#obj169";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj169_onTap_runningActionsCount = obj169_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj169_onTap_runningActionsCount = window.obj169_onTap_runningActionsCount - 1;

if (window.obj169_onTap_runningActionsCount < 0) {
	window.obj169_onTap_runningActionsCount = 0;
} else if (window.obj169_onTap_runningActionsCount == 0) {
	obj169_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_173(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj169_onTap_runningActionsCount = window.obj169_onTap_runningActionsCount - 1;

if (window.obj169_onTap_runningActionsCount < 0) {
	window.obj169_onTap_runningActionsCount = 0;
} else if (window.obj169_onTap_runningActionsCount == 0) {
	obj169_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj169_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj169_onTap_activeActionGroupIndex = -1;
		$("#obj169").trigger("obj169_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 169) {
				console.warn("de-queueing event obj169." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj169").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj169_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj175
(function(){
	window.obj169_onTap_runningActionsCount = obj169_onTap_runningActionsCount + 1;


	var selector = "#obj175";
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
					window.obj169_onTap_runningActionsCount = window.obj169_onTap_runningActionsCount - 1;

if (window.obj169_onTap_runningActionsCount < 0) {
	window.obj169_onTap_runningActionsCount = 0;
} else if (window.obj169_onTap_runningActionsCount == 0) {
	obj169_onTap_actionGroup4();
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
				window.obj169_onTap_runningActionsCount = window.obj169_onTap_runningActionsCount - 1;

if (window.obj169_onTap_runningActionsCount < 0) {
	window.obj169_onTap_runningActionsCount = 0;
} else if (window.obj169_onTap_runningActionsCount == 0) {
	obj169_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj169_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj169_onTap_activeActionGroupIndex = -1;
		$("#obj169").trigger("obj169_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 169) {
				console.warn("de-queueing event obj169." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj169").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj169_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		




































































































/*
 *
 *   obj140: Event Touch Down
 *
 */

$("#obj140").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj140_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj140_onTap is still running");
	return;
}
var obj140_onTap_runningActionsCount = 0;
var obj140_onTap_loopCount = 0;
obj140_onTap_actionGroup0();
});


















/*
 *
 *   obj143: Event Touch Down
 *
 */

$("#obj143").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj143_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj143_onTap is still running");
	return;
}
var obj143_onTap_runningActionsCount = 0;
var obj143_onTap_loopCount = 0;
obj143_onTap_actionGroup0();
});


















/*
 *
 *   obj149: Event Touch Down
 *
 */

$("#obj149").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj149_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj149_onTap is still running");
	return;
}
var obj149_onTap_runningActionsCount = 0;
var obj149_onTap_loopCount = 0;
obj149_onTap_actionGroup0();
});





































/*
 *
 *   obj175: Event Touch Down
 *
 */

$("#obj175").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj175_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj175_onTap is still running");
	return;
}
var obj175_onTap_runningActionsCount = 0;
var obj175_onTap_loopCount = 0;
obj175_onTap_actionGroup0();
});


















/*
 *
 *   obj155: Event Touch Down
 *
 */

$("#obj155").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj155_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj155_onTap is still running");
	return;
}
var obj155_onTap_runningActionsCount = 0;
var obj155_onTap_loopCount = 0;
obj155_onTap_actionGroup0();
});


















/*
 *
 *   obj158: Event Touch Down
 *
 */

$("#obj158").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj158_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj158_onTap is still running");
	return;
}
var obj158_onTap_runningActionsCount = 0;
var obj158_onTap_loopCount = 0;
obj158_onTap_actionGroup0();
});


















/*
 *
 *   obj161: Event Touch Down
 *
 */

$("#obj161").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj161_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj161_onTap is still running");
	return;
}
var obj161_onTap_runningActionsCount = 0;
var obj161_onTap_loopCount = 0;
obj161_onTap_actionGroup0();
});


















/*
 *
 *   obj169: Event Touch Down
 *
 */

$("#obj169").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj169_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj169_onTap is still running");
	return;
}
var obj169_onTap_runningActionsCount = 0;
var obj169_onTap_loopCount = 0;
obj169_onTap_actionGroup0();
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
	
$("#obj1337").trigger('SCEventShow');
$("#obj167").trigger('SCEventShow');
$("#obj138").trigger('SCEventShow');
$("#obj140").trigger('SCEventShow');
$("#obj143").trigger('SCEventShow');
$("#obj149").trigger('SCEventShow');
$("#obj146").trigger('SCEventShow');
$("#obj155").trigger('SCEventShow');
$("#obj158").trigger('SCEventShow');
$("#obj169").trigger('SCEventShow');
	

});