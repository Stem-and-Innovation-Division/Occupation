pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 59;
pubcoder.page.title = pubcoder.page.title || "2";
pubcoder.page.number = pubcoder.page.number || 2;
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
var obj67_onTap_activeActionGroupIndex = -1;
var obj67_onTap_runningActionsCount = 0;
var obj67_onTap_loopCount = 0;
var obj70_onTap_activeActionGroupIndex = -1;
var obj70_onTap_runningActionsCount = 0;
var obj70_onTap_loopCount = 0;
var obj114_onTap_activeActionGroupIndex = -1;
var obj114_onTap_runningActionsCount = 0;
var obj114_onTap_loopCount = 0;
var obj82_onTap_activeActionGroupIndex = -1;
var obj82_onTap_runningActionsCount = 0;
var obj82_onTap_loopCount = 0;
var obj91_onTap_activeActionGroupIndex = -1;
var obj91_onTap_runningActionsCount = 0;
var obj91_onTap_loopCount = 0;
var obj94_onTap_activeActionGroupIndex = -1;
var obj94_onTap_runningActionsCount = 0;
var obj94_onTap_loopCount = 0;
var obj121_onTap_activeActionGroupIndex = -1;
var obj121_onTap_runningActionsCount = 0;
var obj121_onTap_loopCount = 0;
var obj88_onTap_activeActionGroupIndex = -1;
var obj88_onTap_runningActionsCount = 0;
var obj88_onTap_loopCount = 0;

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
		
obj67_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj67_onTap_activeActionGroupIndex = -1;
		$("#obj67").trigger("obj67_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 67) {
				console.warn("de-queueing event obj67." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj67").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj67_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_69();
function goToPage_69() {
	window.obj67_onTap_runningActionsCount = obj67_onTap_runningActionsCount + 1;

	$("#anchor20")[0].click();
	window.obj67_onTap_runningActionsCount = window.obj67_onTap_runningActionsCount - 1;

if (window.obj67_onTap_runningActionsCount < 0) {
	window.obj67_onTap_runningActionsCount = 0;
} else if (window.obj67_onTap_runningActionsCount == 0) {
	obj67_onTap_actionGroup1();
}
}













































};
obj67_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj67_onTap_activeActionGroupIndex = -1;
		$("#obj67").trigger("obj67_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 67) {
				console.warn("de-queueing event obj67." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj67").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj67_onTap_activeActionGroupIndex = 1;
	














































};
obj70_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj70_onTap_activeActionGroupIndex = -1;
		$("#obj70").trigger("obj70_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 70) {
				console.warn("de-queueing event obj70." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj70").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj70_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_72();
function goToPage_72() {
	window.obj70_onTap_runningActionsCount = obj70_onTap_runningActionsCount + 1;

	$("#anchor21")[0].click();
	window.obj70_onTap_runningActionsCount = window.obj70_onTap_runningActionsCount - 1;

if (window.obj70_onTap_runningActionsCount < 0) {
	window.obj70_onTap_runningActionsCount = 0;
} else if (window.obj70_onTap_runningActionsCount == 0) {
	obj70_onTap_actionGroup1();
}
}













































};
obj70_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj70_onTap_activeActionGroupIndex = -1;
		$("#obj70").trigger("obj70_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 70) {
				console.warn("de-queueing event obj70." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj70").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj70_onTap_activeActionGroupIndex = 1;
	














































};
obj114_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj114_onTap_activeActionGroupIndex = -1;
		$("#obj114").trigger("obj114_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 114) {
				console.warn("de-queueing event obj114." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj114").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj114_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj127 
hide_117();
function hide_117() {
	var selector = "#obj127";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj114_onTap_runningActionsCount = obj114_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj114_onTap_runningActionsCount = window.obj114_onTap_runningActionsCount - 1;

if (window.obj114_onTap_runningActionsCount < 0) {
	window.obj114_onTap_runningActionsCount = 0;
} else if (window.obj114_onTap_runningActionsCount == 0) {
	obj114_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_117(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj114_onTap_runningActionsCount = window.obj114_onTap_runningActionsCount - 1;

if (window.obj114_onTap_runningActionsCount < 0) {
	window.obj114_onTap_runningActionsCount = 0;
} else if (window.obj114_onTap_runningActionsCount == 0) {
	obj114_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj114 
hide_118();
function hide_118() {
	var selector = "#obj114";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj114_onTap_runningActionsCount = obj114_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj114_onTap_runningActionsCount = window.obj114_onTap_runningActionsCount - 1;

if (window.obj114_onTap_runningActionsCount < 0) {
	window.obj114_onTap_runningActionsCount = 0;
} else if (window.obj114_onTap_runningActionsCount == 0) {
	obj114_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_118(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj114_onTap_runningActionsCount = window.obj114_onTap_runningActionsCount - 1;

if (window.obj114_onTap_runningActionsCount < 0) {
	window.obj114_onTap_runningActionsCount = 0;
} else if (window.obj114_onTap_runningActionsCount == 0) {
	obj114_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj121
(function(){
	window.obj114_onTap_runningActionsCount = obj114_onTap_runningActionsCount + 1;


	var selector = "#obj121";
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
					window.obj114_onTap_runningActionsCount = window.obj114_onTap_runningActionsCount - 1;

if (window.obj114_onTap_runningActionsCount < 0) {
	window.obj114_onTap_runningActionsCount = 0;
} else if (window.obj114_onTap_runningActionsCount == 0) {
	obj114_onTap_actionGroup1();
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
				window.obj114_onTap_runningActionsCount = window.obj114_onTap_runningActionsCount - 1;

if (window.obj114_onTap_runningActionsCount < 0) {
	window.obj114_onTap_runningActionsCount = 0;
} else if (window.obj114_onTap_runningActionsCount == 0) {
	obj114_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj127 
stopMovie_116();
function stopMovie_116() {
	window.obj114_onTap_runningActionsCount = obj114_onTap_runningActionsCount + 1;

	var myVideo = $("#obj127")[0];
	myVideo.pause();
	window.obj114_onTap_runningActionsCount = window.obj114_onTap_runningActionsCount - 1;

if (window.obj114_onTap_runningActionsCount < 0) {
	window.obj114_onTap_runningActionsCount = 0;
} else if (window.obj114_onTap_runningActionsCount == 0) {
	obj114_onTap_actionGroup1();
}
}




































};
obj114_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj114_onTap_activeActionGroupIndex = -1;
		$("#obj114").trigger("obj114_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 114) {
				console.warn("de-queueing event obj114." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj114").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj114_onTap_activeActionGroupIndex = 1;
	














































};
obj82_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj82_onTap_activeActionGroupIndex = -1;
		$("#obj82").trigger("obj82_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 82) {
				console.warn("de-queueing event obj82." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj82").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj82_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj107 
hide_84();
function hide_84() {
	var selector = "#obj107";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj82_onTap_runningActionsCount = obj82_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj82_onTap_runningActionsCount = window.obj82_onTap_runningActionsCount - 1;

if (window.obj82_onTap_runningActionsCount < 0) {
	window.obj82_onTap_runningActionsCount = 0;
} else if (window.obj82_onTap_runningActionsCount == 0) {
	obj82_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_84(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj82_onTap_runningActionsCount = window.obj82_onTap_runningActionsCount - 1;

if (window.obj82_onTap_runningActionsCount < 0) {
	window.obj82_onTap_runningActionsCount = 0;
} else if (window.obj82_onTap_runningActionsCount == 0) {
	obj82_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj82_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj82_onTap_activeActionGroupIndex = -1;
		$("#obj82").trigger("obj82_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 82) {
				console.warn("de-queueing event obj82." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj82").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj82_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj130
(function(){
	window.obj82_onTap_runningActionsCount = obj82_onTap_runningActionsCount + 1;


	var selector = "#obj130";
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
					window.obj82_onTap_runningActionsCount = window.obj82_onTap_runningActionsCount - 1;

if (window.obj82_onTap_runningActionsCount < 0) {
	window.obj82_onTap_runningActionsCount = 0;
} else if (window.obj82_onTap_runningActionsCount == 0) {
	obj82_onTap_actionGroup2();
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
				window.obj82_onTap_runningActionsCount = window.obj82_onTap_runningActionsCount - 1;

if (window.obj82_onTap_runningActionsCount < 0) {
	window.obj82_onTap_runningActionsCount = 0;
} else if (window.obj82_onTap_runningActionsCount == 0) {
	obj82_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj82_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj82_onTap_activeActionGroupIndex = -1;
		$("#obj82").trigger("obj82_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 82) {
				console.warn("de-queueing event obj82." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj82").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj82_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj94
(function(){
	window.obj82_onTap_runningActionsCount = obj82_onTap_runningActionsCount + 1;


	var selector = "#obj94";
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
					window.obj82_onTap_runningActionsCount = window.obj82_onTap_runningActionsCount - 1;

if (window.obj82_onTap_runningActionsCount < 0) {
	window.obj82_onTap_runningActionsCount = 0;
} else if (window.obj82_onTap_runningActionsCount == 0) {
	obj82_onTap_actionGroup3();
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
				window.obj82_onTap_runningActionsCount = window.obj82_onTap_runningActionsCount - 1;

if (window.obj82_onTap_runningActionsCount < 0) {
	window.obj82_onTap_runningActionsCount = 0;
} else if (window.obj82_onTap_runningActionsCount == 0) {
	obj82_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj82_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj82_onTap_activeActionGroupIndex = -1;
		$("#obj82").trigger("obj82_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 82) {
				console.warn("de-queueing event obj82." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj82").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj82_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj82 
hide_87();
function hide_87() {
	var selector = "#obj82";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj82_onTap_runningActionsCount = obj82_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj82_onTap_runningActionsCount = window.obj82_onTap_runningActionsCount - 1;

if (window.obj82_onTap_runningActionsCount < 0) {
	window.obj82_onTap_runningActionsCount = 0;
} else if (window.obj82_onTap_runningActionsCount == 0) {
	obj82_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_87(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj82_onTap_runningActionsCount = window.obj82_onTap_runningActionsCount - 1;

if (window.obj82_onTap_runningActionsCount < 0) {
	window.obj82_onTap_runningActionsCount = 0;
} else if (window.obj82_onTap_runningActionsCount == 0) {
	obj82_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj82_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj82_onTap_activeActionGroupIndex = -1;
		$("#obj82").trigger("obj82_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 82) {
				console.warn("de-queueing event obj82." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj82").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj82_onTap_activeActionGroupIndex = 4;
	














































};
obj91_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj91_onTap_activeActionGroupIndex = -1;
		$("#obj91").trigger("obj91_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 91) {
				console.warn("de-queueing event obj91." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj91").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj91_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_93();
function goToPage_93() {
	window.obj91_onTap_runningActionsCount = obj91_onTap_runningActionsCount + 1;

	$("#anchor22")[0].click();
	window.obj91_onTap_runningActionsCount = window.obj91_onTap_runningActionsCount - 1;

if (window.obj91_onTap_runningActionsCount < 0) {
	window.obj91_onTap_runningActionsCount = 0;
} else if (window.obj91_onTap_runningActionsCount == 0) {
	obj91_onTap_actionGroup1();
}
}













































};
obj91_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj91_onTap_activeActionGroupIndex = -1;
		$("#obj91").trigger("obj91_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 91) {
				console.warn("de-queueing event obj91." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj91").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj91_onTap_activeActionGroupIndex = 1;
	














































};
obj94_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj94_onTap_activeActionGroupIndex = -1;
		$("#obj94").trigger("obj94_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 94) {
				console.warn("de-queueing event obj94." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj94").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj94_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj130 
hide_96();
function hide_96() {
	var selector = "#obj130";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj94_onTap_runningActionsCount = obj94_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj94_onTap_runningActionsCount = window.obj94_onTap_runningActionsCount - 1;

if (window.obj94_onTap_runningActionsCount < 0) {
	window.obj94_onTap_runningActionsCount = 0;
} else if (window.obj94_onTap_runningActionsCount == 0) {
	obj94_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_96(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj94_onTap_runningActionsCount = window.obj94_onTap_runningActionsCount - 1;

if (window.obj94_onTap_runningActionsCount < 0) {
	window.obj94_onTap_runningActionsCount = 0;
} else if (window.obj94_onTap_runningActionsCount == 0) {
	obj94_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj94_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj94_onTap_activeActionGroupIndex = -1;
		$("#obj94").trigger("obj94_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 94) {
				console.warn("de-queueing event obj94." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj94").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj94_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj94 
hide_98();
function hide_98() {
	var selector = "#obj94";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj94_onTap_runningActionsCount = obj94_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj94_onTap_runningActionsCount = window.obj94_onTap_runningActionsCount - 1;

if (window.obj94_onTap_runningActionsCount < 0) {
	window.obj94_onTap_runningActionsCount = 0;
} else if (window.obj94_onTap_runningActionsCount == 0) {
	obj94_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_98(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj94_onTap_runningActionsCount = window.obj94_onTap_runningActionsCount - 1;

if (window.obj94_onTap_runningActionsCount < 0) {
	window.obj94_onTap_runningActionsCount = 0;
} else if (window.obj94_onTap_runningActionsCount == 0) {
	obj94_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj107
(function(){
	window.obj94_onTap_runningActionsCount = obj94_onTap_runningActionsCount + 1;


	var selector = "#obj107";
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
					window.obj94_onTap_runningActionsCount = window.obj94_onTap_runningActionsCount - 1;

if (window.obj94_onTap_runningActionsCount < 0) {
	window.obj94_onTap_runningActionsCount = 0;
} else if (window.obj94_onTap_runningActionsCount == 0) {
	obj94_onTap_actionGroup2();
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
				window.obj94_onTap_runningActionsCount = window.obj94_onTap_runningActionsCount - 1;

if (window.obj94_onTap_runningActionsCount < 0) {
	window.obj94_onTap_runningActionsCount = 0;
} else if (window.obj94_onTap_runningActionsCount == 0) {
	obj94_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj94_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj94_onTap_activeActionGroupIndex = -1;
		$("#obj94").trigger("obj94_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 94) {
				console.warn("de-queueing event obj94." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj94").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj94_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj82
(function(){
	window.obj94_onTap_runningActionsCount = obj94_onTap_runningActionsCount + 1;


	var selector = "#obj82";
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
					window.obj94_onTap_runningActionsCount = window.obj94_onTap_runningActionsCount - 1;

if (window.obj94_onTap_runningActionsCount < 0) {
	window.obj94_onTap_runningActionsCount = 0;
} else if (window.obj94_onTap_runningActionsCount == 0) {
	obj94_onTap_actionGroup3();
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
				window.obj94_onTap_runningActionsCount = window.obj94_onTap_runningActionsCount - 1;

if (window.obj94_onTap_runningActionsCount < 0) {
	window.obj94_onTap_runningActionsCount = 0;
} else if (window.obj94_onTap_runningActionsCount == 0) {
	obj94_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj94_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj94_onTap_activeActionGroupIndex = -1;
		$("#obj94").trigger("obj94_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 94) {
				console.warn("de-queueing event obj94." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj94").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj94_onTap_activeActionGroupIndex = 3;
	














































};
obj121_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj121_onTap_activeActionGroupIndex = -1;
		$("#obj121").trigger("obj121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 121) {
				console.warn("de-queueing event obj121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj121_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj127
(function(){
	window.obj121_onTap_runningActionsCount = obj121_onTap_runningActionsCount + 1;


	var selector = "#obj127";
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
					window.obj121_onTap_runningActionsCount = window.obj121_onTap_runningActionsCount - 1;

if (window.obj121_onTap_runningActionsCount < 0) {
	window.obj121_onTap_runningActionsCount = 0;
} else if (window.obj121_onTap_runningActionsCount == 0) {
	obj121_onTap_actionGroup1();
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
				window.obj121_onTap_runningActionsCount = window.obj121_onTap_runningActionsCount - 1;

if (window.obj121_onTap_runningActionsCount < 0) {
	window.obj121_onTap_runningActionsCount = 0;
} else if (window.obj121_onTap_runningActionsCount == 0) {
	obj121_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj121_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj121_onTap_activeActionGroupIndex = -1;
		$("#obj121").trigger("obj121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 121) {
				console.warn("de-queueing event obj121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj121_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj127 
playMovie_124();
function playMovie_124() {
	window.obj121_onTap_runningActionsCount = obj121_onTap_runningActionsCount + 1;

	var myVideo = $("#obj127")[0];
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
		    window.obj121_onTap_runningActionsCount = window.obj121_onTap_runningActionsCount - 1;

if (window.obj121_onTap_runningActionsCount < 0) {
	window.obj121_onTap_runningActionsCount = 0;
} else if (window.obj121_onTap_runningActionsCount == 0) {
	obj121_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj121_onTap_runningActionsCount = window.obj121_onTap_runningActionsCount - 1;

if (window.obj121_onTap_runningActionsCount < 0) {
	window.obj121_onTap_runningActionsCount = 0;
} else if (window.obj121_onTap_runningActionsCount == 0) {
	obj121_onTap_actionGroup2();
}
	}
}






































};
obj121_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj121_onTap_activeActionGroupIndex = -1;
		$("#obj121").trigger("obj121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 121) {
				console.warn("de-queueing event obj121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj121_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj121 
hide_125();
function hide_125() {
	var selector = "#obj121";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj121_onTap_runningActionsCount = obj121_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj121_onTap_runningActionsCount = window.obj121_onTap_runningActionsCount - 1;

if (window.obj121_onTap_runningActionsCount < 0) {
	window.obj121_onTap_runningActionsCount = 0;
} else if (window.obj121_onTap_runningActionsCount == 0) {
	obj121_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_125(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj121_onTap_runningActionsCount = window.obj121_onTap_runningActionsCount - 1;

if (window.obj121_onTap_runningActionsCount < 0) {
	window.obj121_onTap_runningActionsCount = 0;
} else if (window.obj121_onTap_runningActionsCount == 0) {
	obj121_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj121_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj121_onTap_activeActionGroupIndex = -1;
		$("#obj121").trigger("obj121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 121) {
				console.warn("de-queueing event obj121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj121_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj114
(function(){
	window.obj121_onTap_runningActionsCount = obj121_onTap_runningActionsCount + 1;


	var selector = "#obj114";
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
					window.obj121_onTap_runningActionsCount = window.obj121_onTap_runningActionsCount - 1;

if (window.obj121_onTap_runningActionsCount < 0) {
	window.obj121_onTap_runningActionsCount = 0;
} else if (window.obj121_onTap_runningActionsCount == 0) {
	obj121_onTap_actionGroup4();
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
				window.obj121_onTap_runningActionsCount = window.obj121_onTap_runningActionsCount - 1;

if (window.obj121_onTap_runningActionsCount < 0) {
	window.obj121_onTap_runningActionsCount = 0;
} else if (window.obj121_onTap_runningActionsCount == 0) {
	obj121_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj121_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj121_onTap_activeActionGroupIndex = -1;
		$("#obj121").trigger("obj121_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 121) {
				console.warn("de-queueing event obj121." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj121").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj121_onTap_activeActionGroupIndex = 4;
	














































};
obj88_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj88_onTap_activeActionGroupIndex = -1;
		$("#obj88").trigger("obj88_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 88) {
				console.warn("de-queueing event obj88." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj88").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj88_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_90();
function goToPage_90() {
	window.obj88_onTap_runningActionsCount = obj88_onTap_runningActionsCount + 1;

	$("#anchor23")[0].click();
	window.obj88_onTap_runningActionsCount = window.obj88_onTap_runningActionsCount - 1;

if (window.obj88_onTap_runningActionsCount < 0) {
	window.obj88_onTap_runningActionsCount = 0;
} else if (window.obj88_onTap_runningActionsCount == 0) {
	obj88_onTap_actionGroup1();
}
}













































};
obj88_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj88_onTap_activeActionGroupIndex = -1;
		$("#obj88").trigger("obj88_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 88) {
				console.warn("de-queueing event obj88." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj88").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj88_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		




































































































/*
 *
 *   obj67: Event Touch Down
 *
 */

$("#obj67").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj67_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj67_onTap is still running");
	return;
}
var obj67_onTap_runningActionsCount = 0;
var obj67_onTap_loopCount = 0;
obj67_onTap_actionGroup0();
});


















/*
 *
 *   obj70: Event Touch Down
 *
 */

$("#obj70").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj70_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj70_onTap is still running");
	return;
}
var obj70_onTap_runningActionsCount = 0;
var obj70_onTap_loopCount = 0;
obj70_onTap_actionGroup0();
});





































/*
 *
 *   obj114: Event Touch Down
 *
 */

$("#obj114").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj114_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj114_onTap is still running");
	return;
}
var obj114_onTap_runningActionsCount = 0;
var obj114_onTap_loopCount = 0;
obj114_onTap_actionGroup0();
});


















/*
 *
 *   obj82: Event Touch Down
 *
 */

$("#obj82").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj82_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj82_onTap is still running");
	return;
}
var obj82_onTap_runningActionsCount = 0;
var obj82_onTap_loopCount = 0;
obj82_onTap_actionGroup0();
});


















/*
 *
 *   obj91: Event Touch Down
 *
 */

$("#obj91").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj91_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj91_onTap is still running");
	return;
}
var obj91_onTap_runningActionsCount = 0;
var obj91_onTap_loopCount = 0;
obj91_onTap_actionGroup0();
});


















/*
 *
 *   obj94: Event Touch Down
 *
 */

$("#obj94").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj94_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj94_onTap is still running");
	return;
}
var obj94_onTap_runningActionsCount = 0;
var obj94_onTap_loopCount = 0;
obj94_onTap_actionGroup0();
});


















/*
 *
 *   obj121: Event Touch Down
 *
 */

$("#obj121").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj121_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj121_onTap is still running");
	return;
}
var obj121_onTap_runningActionsCount = 0;
var obj121_onTap_loopCount = 0;
obj121_onTap_actionGroup0();
});


















/*
 *
 *   obj88: Event Touch Down
 *
 */

$("#obj88").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj88_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj88_onTap is still running");
	return;
}
var obj88_onTap_runningActionsCount = 0;
var obj88_onTap_loopCount = 0;
obj88_onTap_actionGroup0();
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
	
$("#obj63").trigger('SCEventShow');
$("#obj107").trigger('SCEventShow');
$("#obj65").trigger('SCEventShow');
$("#obj67").trigger('SCEventShow');
$("#obj70").trigger('SCEventShow');
$("#obj73").trigger('SCEventShow');
$("#obj82").trigger('SCEventShow');
$("#obj91").trigger('SCEventShow');
$("#obj121").trigger('SCEventShow');
$("#obj88").trigger('SCEventShow');
	

});