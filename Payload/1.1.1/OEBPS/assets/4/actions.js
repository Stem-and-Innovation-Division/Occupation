pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 188;
pubcoder.page.title = pubcoder.page.title || "4";
pubcoder.page.number = pubcoder.page.number || 4;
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
var obj1286_onTap_activeActionGroupIndex = -1;
var obj1286_onTap_runningActionsCount = 0;
var obj1286_onTap_loopCount = 0;
var obj199_onTap_activeActionGroupIndex = -1;
var obj199_onTap_runningActionsCount = 0;
var obj199_onTap_loopCount = 0;
var obj205_onTap_activeActionGroupIndex = -1;
var obj205_onTap_runningActionsCount = 0;
var obj205_onTap_loopCount = 0;
var obj231_onTap_activeActionGroupIndex = -1;
var obj231_onTap_runningActionsCount = 0;
var obj231_onTap_loopCount = 0;
var obj211_onTap_activeActionGroupIndex = -1;
var obj211_onTap_runningActionsCount = 0;
var obj211_onTap_loopCount = 0;
var obj214_onTap_activeActionGroupIndex = -1;
var obj214_onTap_runningActionsCount = 0;
var obj214_onTap_loopCount = 0;
var obj217_onTap_activeActionGroupIndex = -1;
var obj217_onTap_runningActionsCount = 0;
var obj217_onTap_loopCount = 0;
var obj225_onTap_activeActionGroupIndex = -1;
var obj225_onTap_runningActionsCount = 0;
var obj225_onTap_loopCount = 0;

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
		
obj1286_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1286_onTap_activeActionGroupIndex = -1;
		$("#obj1286").trigger("obj1286_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1286) {
				console.warn("de-queueing event obj1286." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1286").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1286_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1288();
function goToPage_1288() {
	window.obj1286_onTap_runningActionsCount = obj1286_onTap_runningActionsCount + 1;

	$("#anchor34")[0].click();
	window.obj1286_onTap_runningActionsCount = window.obj1286_onTap_runningActionsCount - 1;

if (window.obj1286_onTap_runningActionsCount < 0) {
	window.obj1286_onTap_runningActionsCount = 0;
} else if (window.obj1286_onTap_runningActionsCount == 0) {
	obj1286_onTap_actionGroup1();
}
}













































};
obj1286_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1286_onTap_activeActionGroupIndex = -1;
		$("#obj1286").trigger("obj1286_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1286) {
				console.warn("de-queueing event obj1286." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1286").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1286_onTap_activeActionGroupIndex = 1;
	














































};
obj199_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj199_onTap_activeActionGroupIndex = -1;
		$("#obj199").trigger("obj199_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 199) {
				console.warn("de-queueing event obj199." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj199").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj199_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_201();
function goToPage_201() {
	window.obj199_onTap_runningActionsCount = obj199_onTap_runningActionsCount + 1;

	$("#anchor35")[0].click();
	window.obj199_onTap_runningActionsCount = window.obj199_onTap_runningActionsCount - 1;

if (window.obj199_onTap_runningActionsCount < 0) {
	window.obj199_onTap_runningActionsCount = 0;
} else if (window.obj199_onTap_runningActionsCount == 0) {
	obj199_onTap_actionGroup1();
}
}













































};
obj199_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj199_onTap_activeActionGroupIndex = -1;
		$("#obj199").trigger("obj199_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 199) {
				console.warn("de-queueing event obj199." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj199").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj199_onTap_activeActionGroupIndex = 1;
	














































};
obj205_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj205_onTap_activeActionGroupIndex = -1;
		$("#obj205").trigger("obj205_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 205) {
				console.warn("de-queueing event obj205." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj205").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj205_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj223 
hide_207();
function hide_207() {
	var selector = "#obj223";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj205_onTap_runningActionsCount = obj205_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj205_onTap_runningActionsCount = window.obj205_onTap_runningActionsCount - 1;

if (window.obj205_onTap_runningActionsCount < 0) {
	window.obj205_onTap_runningActionsCount = 0;
} else if (window.obj205_onTap_runningActionsCount == 0) {
	obj205_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_207(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj205_onTap_runningActionsCount = window.obj205_onTap_runningActionsCount - 1;

if (window.obj205_onTap_runningActionsCount < 0) {
	window.obj205_onTap_runningActionsCount = 0;
} else if (window.obj205_onTap_runningActionsCount == 0) {
	obj205_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj205_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj205_onTap_activeActionGroupIndex = -1;
		$("#obj205").trigger("obj205_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 205) {
				console.warn("de-queueing event obj205." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj205").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj205_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj240
(function(){
	window.obj205_onTap_runningActionsCount = obj205_onTap_runningActionsCount + 1;


	var selector = "#obj240";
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
					window.obj205_onTap_runningActionsCount = window.obj205_onTap_runningActionsCount - 1;

if (window.obj205_onTap_runningActionsCount < 0) {
	window.obj205_onTap_runningActionsCount = 0;
} else if (window.obj205_onTap_runningActionsCount == 0) {
	obj205_onTap_actionGroup2();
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
				window.obj205_onTap_runningActionsCount = window.obj205_onTap_runningActionsCount - 1;

if (window.obj205_onTap_runningActionsCount < 0) {
	window.obj205_onTap_runningActionsCount = 0;
} else if (window.obj205_onTap_runningActionsCount == 0) {
	obj205_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj205_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj205_onTap_activeActionGroupIndex = -1;
		$("#obj205").trigger("obj205_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 205) {
				console.warn("de-queueing event obj205." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj205").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj205_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj217
(function(){
	window.obj205_onTap_runningActionsCount = obj205_onTap_runningActionsCount + 1;


	var selector = "#obj217";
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
					window.obj205_onTap_runningActionsCount = window.obj205_onTap_runningActionsCount - 1;

if (window.obj205_onTap_runningActionsCount < 0) {
	window.obj205_onTap_runningActionsCount = 0;
} else if (window.obj205_onTap_runningActionsCount == 0) {
	obj205_onTap_actionGroup3();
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
				window.obj205_onTap_runningActionsCount = window.obj205_onTap_runningActionsCount - 1;

if (window.obj205_onTap_runningActionsCount < 0) {
	window.obj205_onTap_runningActionsCount = 0;
} else if (window.obj205_onTap_runningActionsCount == 0) {
	obj205_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj205_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj205_onTap_activeActionGroupIndex = -1;
		$("#obj205").trigger("obj205_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 205) {
				console.warn("de-queueing event obj205." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj205").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj205_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj205 
hide_210();
function hide_210() {
	var selector = "#obj205";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj205_onTap_runningActionsCount = obj205_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj205_onTap_runningActionsCount = window.obj205_onTap_runningActionsCount - 1;

if (window.obj205_onTap_runningActionsCount < 0) {
	window.obj205_onTap_runningActionsCount = 0;
} else if (window.obj205_onTap_runningActionsCount == 0) {
	obj205_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_210(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj205_onTap_runningActionsCount = window.obj205_onTap_runningActionsCount - 1;

if (window.obj205_onTap_runningActionsCount < 0) {
	window.obj205_onTap_runningActionsCount = 0;
} else if (window.obj205_onTap_runningActionsCount == 0) {
	obj205_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj205_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj205_onTap_activeActionGroupIndex = -1;
		$("#obj205").trigger("obj205_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 205) {
				console.warn("de-queueing event obj205." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj205").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj205_onTap_activeActionGroupIndex = 4;
	














































};
obj231_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj231_onTap_activeActionGroupIndex = -1;
		$("#obj231").trigger("obj231_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 231) {
				console.warn("de-queueing event obj231." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj231").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj231_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj238 
hide_234();
function hide_234() {
	var selector = "#obj238";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj231_onTap_runningActionsCount = obj231_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj231_onTap_runningActionsCount = window.obj231_onTap_runningActionsCount - 1;

if (window.obj231_onTap_runningActionsCount < 0) {
	window.obj231_onTap_runningActionsCount = 0;
} else if (window.obj231_onTap_runningActionsCount == 0) {
	obj231_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_234(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj231_onTap_runningActionsCount = window.obj231_onTap_runningActionsCount - 1;

if (window.obj231_onTap_runningActionsCount < 0) {
	window.obj231_onTap_runningActionsCount = 0;
} else if (window.obj231_onTap_runningActionsCount == 0) {
	obj231_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj231 
hide_235();
function hide_235() {
	var selector = "#obj231";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj231_onTap_runningActionsCount = obj231_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj231_onTap_runningActionsCount = window.obj231_onTap_runningActionsCount - 1;

if (window.obj231_onTap_runningActionsCount < 0) {
	window.obj231_onTap_runningActionsCount = 0;
} else if (window.obj231_onTap_runningActionsCount == 0) {
	obj231_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_235(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj231_onTap_runningActionsCount = window.obj231_onTap_runningActionsCount - 1;

if (window.obj231_onTap_runningActionsCount < 0) {
	window.obj231_onTap_runningActionsCount = 0;
} else if (window.obj231_onTap_runningActionsCount == 0) {
	obj231_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj225
(function(){
	window.obj231_onTap_runningActionsCount = obj231_onTap_runningActionsCount + 1;


	var selector = "#obj225";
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
					window.obj231_onTap_runningActionsCount = window.obj231_onTap_runningActionsCount - 1;

if (window.obj231_onTap_runningActionsCount < 0) {
	window.obj231_onTap_runningActionsCount = 0;
} else if (window.obj231_onTap_runningActionsCount == 0) {
	obj231_onTap_actionGroup1();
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
				window.obj231_onTap_runningActionsCount = window.obj231_onTap_runningActionsCount - 1;

if (window.obj231_onTap_runningActionsCount < 0) {
	window.obj231_onTap_runningActionsCount = 0;
} else if (window.obj231_onTap_runningActionsCount == 0) {
	obj231_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj238 
stopMovie_233();
function stopMovie_233() {
	window.obj231_onTap_runningActionsCount = obj231_onTap_runningActionsCount + 1;

	var myVideo = $("#obj238")[0];
	myVideo.pause();
	window.obj231_onTap_runningActionsCount = window.obj231_onTap_runningActionsCount - 1;

if (window.obj231_onTap_runningActionsCount < 0) {
	window.obj231_onTap_runningActionsCount = 0;
} else if (window.obj231_onTap_runningActionsCount == 0) {
	obj231_onTap_actionGroup1();
}
}




































};
obj231_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj231_onTap_activeActionGroupIndex = -1;
		$("#obj231").trigger("obj231_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 231) {
				console.warn("de-queueing event obj231." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj231").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj231_onTap_activeActionGroupIndex = 1;
	














































};
obj211_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj211_onTap_activeActionGroupIndex = -1;
		$("#obj211").trigger("obj211_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 211) {
				console.warn("de-queueing event obj211." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj211").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj211_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_213();
function goToPage_213() {
	window.obj211_onTap_runningActionsCount = obj211_onTap_runningActionsCount + 1;

	$("#anchor36")[0].click();
	window.obj211_onTap_runningActionsCount = window.obj211_onTap_runningActionsCount - 1;

if (window.obj211_onTap_runningActionsCount < 0) {
	window.obj211_onTap_runningActionsCount = 0;
} else if (window.obj211_onTap_runningActionsCount == 0) {
	obj211_onTap_actionGroup1();
}
}













































};
obj211_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj211_onTap_activeActionGroupIndex = -1;
		$("#obj211").trigger("obj211_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 211) {
				console.warn("de-queueing event obj211." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj211").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj211_onTap_activeActionGroupIndex = 1;
	














































};
obj214_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj214_onTap_activeActionGroupIndex = -1;
		$("#obj214").trigger("obj214_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 214) {
				console.warn("de-queueing event obj214." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj214").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj214_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_216();
function goToPage_216() {
	window.obj214_onTap_runningActionsCount = obj214_onTap_runningActionsCount + 1;

	$("#anchor37")[0].click();
	window.obj214_onTap_runningActionsCount = window.obj214_onTap_runningActionsCount - 1;

if (window.obj214_onTap_runningActionsCount < 0) {
	window.obj214_onTap_runningActionsCount = 0;
} else if (window.obj214_onTap_runningActionsCount == 0) {
	obj214_onTap_actionGroup1();
}
}













































};
obj214_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj214_onTap_activeActionGroupIndex = -1;
		$("#obj214").trigger("obj214_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 214) {
				console.warn("de-queueing event obj214." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj214").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj214_onTap_activeActionGroupIndex = 1;
	














































};
obj217_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj217_onTap_activeActionGroupIndex = -1;
		$("#obj217").trigger("obj217_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 217) {
				console.warn("de-queueing event obj217." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj217").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj217_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj240 
hide_219();
function hide_219() {
	var selector = "#obj240";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj217_onTap_runningActionsCount = obj217_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj217_onTap_runningActionsCount = window.obj217_onTap_runningActionsCount - 1;

if (window.obj217_onTap_runningActionsCount < 0) {
	window.obj217_onTap_runningActionsCount = 0;
} else if (window.obj217_onTap_runningActionsCount == 0) {
	obj217_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_219(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj217_onTap_runningActionsCount = window.obj217_onTap_runningActionsCount - 1;

if (window.obj217_onTap_runningActionsCount < 0) {
	window.obj217_onTap_runningActionsCount = 0;
} else if (window.obj217_onTap_runningActionsCount == 0) {
	obj217_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj217_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj217_onTap_activeActionGroupIndex = -1;
		$("#obj217").trigger("obj217_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 217) {
				console.warn("de-queueing event obj217." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj217").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj217_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj217 
hide_221();
function hide_221() {
	var selector = "#obj217";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj217_onTap_runningActionsCount = obj217_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj217_onTap_runningActionsCount = window.obj217_onTap_runningActionsCount - 1;

if (window.obj217_onTap_runningActionsCount < 0) {
	window.obj217_onTap_runningActionsCount = 0;
} else if (window.obj217_onTap_runningActionsCount == 0) {
	obj217_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_221(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj217_onTap_runningActionsCount = window.obj217_onTap_runningActionsCount - 1;

if (window.obj217_onTap_runningActionsCount < 0) {
	window.obj217_onTap_runningActionsCount = 0;
} else if (window.obj217_onTap_runningActionsCount == 0) {
	obj217_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj223
(function(){
	window.obj217_onTap_runningActionsCount = obj217_onTap_runningActionsCount + 1;


	var selector = "#obj223";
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
					window.obj217_onTap_runningActionsCount = window.obj217_onTap_runningActionsCount - 1;

if (window.obj217_onTap_runningActionsCount < 0) {
	window.obj217_onTap_runningActionsCount = 0;
} else if (window.obj217_onTap_runningActionsCount == 0) {
	obj217_onTap_actionGroup2();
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
				window.obj217_onTap_runningActionsCount = window.obj217_onTap_runningActionsCount - 1;

if (window.obj217_onTap_runningActionsCount < 0) {
	window.obj217_onTap_runningActionsCount = 0;
} else if (window.obj217_onTap_runningActionsCount == 0) {
	obj217_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj217_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj217_onTap_activeActionGroupIndex = -1;
		$("#obj217").trigger("obj217_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 217) {
				console.warn("de-queueing event obj217." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj217").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj217_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj205
(function(){
	window.obj217_onTap_runningActionsCount = obj217_onTap_runningActionsCount + 1;


	var selector = "#obj205";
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
					window.obj217_onTap_runningActionsCount = window.obj217_onTap_runningActionsCount - 1;

if (window.obj217_onTap_runningActionsCount < 0) {
	window.obj217_onTap_runningActionsCount = 0;
} else if (window.obj217_onTap_runningActionsCount == 0) {
	obj217_onTap_actionGroup3();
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
				window.obj217_onTap_runningActionsCount = window.obj217_onTap_runningActionsCount - 1;

if (window.obj217_onTap_runningActionsCount < 0) {
	window.obj217_onTap_runningActionsCount = 0;
} else if (window.obj217_onTap_runningActionsCount == 0) {
	obj217_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj217_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj217_onTap_activeActionGroupIndex = -1;
		$("#obj217").trigger("obj217_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 217) {
				console.warn("de-queueing event obj217." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj217").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj217_onTap_activeActionGroupIndex = 3;
	














































};
obj225_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj225_onTap_activeActionGroupIndex = -1;
		$("#obj225").trigger("obj225_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 225) {
				console.warn("de-queueing event obj225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj225_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj238
(function(){
	window.obj225_onTap_runningActionsCount = obj225_onTap_runningActionsCount + 1;


	var selector = "#obj238";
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
					window.obj225_onTap_runningActionsCount = window.obj225_onTap_runningActionsCount - 1;

if (window.obj225_onTap_runningActionsCount < 0) {
	window.obj225_onTap_runningActionsCount = 0;
} else if (window.obj225_onTap_runningActionsCount == 0) {
	obj225_onTap_actionGroup1();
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
				window.obj225_onTap_runningActionsCount = window.obj225_onTap_runningActionsCount - 1;

if (window.obj225_onTap_runningActionsCount < 0) {
	window.obj225_onTap_runningActionsCount = 0;
} else if (window.obj225_onTap_runningActionsCount == 0) {
	obj225_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj225_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj225_onTap_activeActionGroupIndex = -1;
		$("#obj225").trigger("obj225_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 225) {
				console.warn("de-queueing event obj225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj225_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj238 
playMovie_228();
function playMovie_228() {
	window.obj225_onTap_runningActionsCount = obj225_onTap_runningActionsCount + 1;

	var myVideo = $("#obj238")[0];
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
		    window.obj225_onTap_runningActionsCount = window.obj225_onTap_runningActionsCount - 1;

if (window.obj225_onTap_runningActionsCount < 0) {
	window.obj225_onTap_runningActionsCount = 0;
} else if (window.obj225_onTap_runningActionsCount == 0) {
	obj225_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj225_onTap_runningActionsCount = window.obj225_onTap_runningActionsCount - 1;

if (window.obj225_onTap_runningActionsCount < 0) {
	window.obj225_onTap_runningActionsCount = 0;
} else if (window.obj225_onTap_runningActionsCount == 0) {
	obj225_onTap_actionGroup2();
}
	}
}






































};
obj225_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj225_onTap_activeActionGroupIndex = -1;
		$("#obj225").trigger("obj225_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 225) {
				console.warn("de-queueing event obj225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj225_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj225 
hide_229();
function hide_229() {
	var selector = "#obj225";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj225_onTap_runningActionsCount = obj225_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj225_onTap_runningActionsCount = window.obj225_onTap_runningActionsCount - 1;

if (window.obj225_onTap_runningActionsCount < 0) {
	window.obj225_onTap_runningActionsCount = 0;
} else if (window.obj225_onTap_runningActionsCount == 0) {
	obj225_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_229(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj225_onTap_runningActionsCount = window.obj225_onTap_runningActionsCount - 1;

if (window.obj225_onTap_runningActionsCount < 0) {
	window.obj225_onTap_runningActionsCount = 0;
} else if (window.obj225_onTap_runningActionsCount == 0) {
	obj225_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj225_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj225_onTap_activeActionGroupIndex = -1;
		$("#obj225").trigger("obj225_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 225) {
				console.warn("de-queueing event obj225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj225_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj231
(function(){
	window.obj225_onTap_runningActionsCount = obj225_onTap_runningActionsCount + 1;


	var selector = "#obj231";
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
					window.obj225_onTap_runningActionsCount = window.obj225_onTap_runningActionsCount - 1;

if (window.obj225_onTap_runningActionsCount < 0) {
	window.obj225_onTap_runningActionsCount = 0;
} else if (window.obj225_onTap_runningActionsCount == 0) {
	obj225_onTap_actionGroup4();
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
				window.obj225_onTap_runningActionsCount = window.obj225_onTap_runningActionsCount - 1;

if (window.obj225_onTap_runningActionsCount < 0) {
	window.obj225_onTap_runningActionsCount = 0;
} else if (window.obj225_onTap_runningActionsCount == 0) {
	obj225_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj225_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj225_onTap_activeActionGroupIndex = -1;
		$("#obj225").trigger("obj225_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 225) {
				console.warn("de-queueing event obj225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj225_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		




































































































/*
 *
 *   obj1286: Event Touch Down
 *
 */

$("#obj1286").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1286_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1286_onTap is still running");
	return;
}
var obj1286_onTap_runningActionsCount = 0;
var obj1286_onTap_loopCount = 0;
obj1286_onTap_actionGroup0();
});


















/*
 *
 *   obj199: Event Touch Down
 *
 */

$("#obj199").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj199_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj199_onTap is still running");
	return;
}
var obj199_onTap_runningActionsCount = 0;
var obj199_onTap_loopCount = 0;
obj199_onTap_actionGroup0();
});


















/*
 *
 *   obj205: Event Touch Down
 *
 */

$("#obj205").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj205_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj205_onTap is still running");
	return;
}
var obj205_onTap_runningActionsCount = 0;
var obj205_onTap_loopCount = 0;
obj205_onTap_actionGroup0();
});





































/*
 *
 *   obj231: Event Touch Down
 *
 */

$("#obj231").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj231_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj231_onTap is still running");
	return;
}
var obj231_onTap_runningActionsCount = 0;
var obj231_onTap_loopCount = 0;
obj231_onTap_actionGroup0();
});


















/*
 *
 *   obj211: Event Touch Down
 *
 */

$("#obj211").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj211_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj211_onTap is still running");
	return;
}
var obj211_onTap_runningActionsCount = 0;
var obj211_onTap_loopCount = 0;
obj211_onTap_actionGroup0();
});


















/*
 *
 *   obj214: Event Touch Down
 *
 */

$("#obj214").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj214_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj214_onTap is still running");
	return;
}
var obj214_onTap_runningActionsCount = 0;
var obj214_onTap_loopCount = 0;
obj214_onTap_actionGroup0();
});


















/*
 *
 *   obj217: Event Touch Down
 *
 */

$("#obj217").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj217_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj217_onTap is still running");
	return;
}
var obj217_onTap_runningActionsCount = 0;
var obj217_onTap_loopCount = 0;
obj217_onTap_actionGroup0();
});


















/*
 *
 *   obj225: Event Touch Down
 *
 */

$("#obj225").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj225_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj225_onTap is still running");
	return;
}
var obj225_onTap_runningActionsCount = 0;
var obj225_onTap_loopCount = 0;
obj225_onTap_actionGroup0();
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
	
$("#obj1339").trigger('SCEventShow');
$("#obj223").trigger('SCEventShow');
$("#obj194").trigger('SCEventShow');
$("#obj1286").trigger('SCEventShow');
$("#obj199").trigger('SCEventShow');
$("#obj205").trigger('SCEventShow');
$("#obj202").trigger('SCEventShow');
$("#obj211").trigger('SCEventShow');
$("#obj214").trigger('SCEventShow');
$("#obj225").trigger('SCEventShow');
	

});