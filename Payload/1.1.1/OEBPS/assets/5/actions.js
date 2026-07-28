pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 244;
pubcoder.page.title = pubcoder.page.title || "5";
pubcoder.page.number = pubcoder.page.number || 5;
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
var obj1289_onTap_activeActionGroupIndex = -1;
var obj1289_onTap_runningActionsCount = 0;
var obj1289_onTap_loopCount = 0;
var obj255_onTap_activeActionGroupIndex = -1;
var obj255_onTap_runningActionsCount = 0;
var obj255_onTap_loopCount = 0;
var obj261_onTap_activeActionGroupIndex = -1;
var obj261_onTap_runningActionsCount = 0;
var obj261_onTap_loopCount = 0;
var obj287_onTap_activeActionGroupIndex = -1;
var obj287_onTap_runningActionsCount = 0;
var obj287_onTap_loopCount = 0;
var obj267_onTap_activeActionGroupIndex = -1;
var obj267_onTap_runningActionsCount = 0;
var obj267_onTap_loopCount = 0;
var obj270_onTap_activeActionGroupIndex = -1;
var obj270_onTap_runningActionsCount = 0;
var obj270_onTap_loopCount = 0;
var obj273_onTap_activeActionGroupIndex = -1;
var obj273_onTap_runningActionsCount = 0;
var obj273_onTap_loopCount = 0;
var obj281_onTap_activeActionGroupIndex = -1;
var obj281_onTap_runningActionsCount = 0;
var obj281_onTap_loopCount = 0;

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
		
obj1289_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1289_onTap_activeActionGroupIndex = -1;
		$("#obj1289").trigger("obj1289_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1289) {
				console.warn("de-queueing event obj1289." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1289").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1289_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1291();
function goToPage_1291() {
	window.obj1289_onTap_runningActionsCount = obj1289_onTap_runningActionsCount + 1;

	$("#anchor41")[0].click();
	window.obj1289_onTap_runningActionsCount = window.obj1289_onTap_runningActionsCount - 1;

if (window.obj1289_onTap_runningActionsCount < 0) {
	window.obj1289_onTap_runningActionsCount = 0;
} else if (window.obj1289_onTap_runningActionsCount == 0) {
	obj1289_onTap_actionGroup1();
}
}













































};
obj1289_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1289_onTap_activeActionGroupIndex = -1;
		$("#obj1289").trigger("obj1289_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1289) {
				console.warn("de-queueing event obj1289." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1289").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1289_onTap_activeActionGroupIndex = 1;
	














































};
obj255_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj255_onTap_activeActionGroupIndex = -1;
		$("#obj255").trigger("obj255_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 255) {
				console.warn("de-queueing event obj255." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj255").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj255_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_257();
function goToPage_257() {
	window.obj255_onTap_runningActionsCount = obj255_onTap_runningActionsCount + 1;

	$("#anchor42")[0].click();
	window.obj255_onTap_runningActionsCount = window.obj255_onTap_runningActionsCount - 1;

if (window.obj255_onTap_runningActionsCount < 0) {
	window.obj255_onTap_runningActionsCount = 0;
} else if (window.obj255_onTap_runningActionsCount == 0) {
	obj255_onTap_actionGroup1();
}
}













































};
obj255_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj255_onTap_activeActionGroupIndex = -1;
		$("#obj255").trigger("obj255_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 255) {
				console.warn("de-queueing event obj255." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj255").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj255_onTap_activeActionGroupIndex = 1;
	














































};
obj261_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj261_onTap_activeActionGroupIndex = -1;
		$("#obj261").trigger("obj261_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 261) {
				console.warn("de-queueing event obj261." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj261").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj261_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj279 
hide_263();
function hide_263() {
	var selector = "#obj279";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj261_onTap_runningActionsCount = obj261_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj261_onTap_runningActionsCount = window.obj261_onTap_runningActionsCount - 1;

if (window.obj261_onTap_runningActionsCount < 0) {
	window.obj261_onTap_runningActionsCount = 0;
} else if (window.obj261_onTap_runningActionsCount == 0) {
	obj261_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_263(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj261_onTap_runningActionsCount = window.obj261_onTap_runningActionsCount - 1;

if (window.obj261_onTap_runningActionsCount < 0) {
	window.obj261_onTap_runningActionsCount = 0;
} else if (window.obj261_onTap_runningActionsCount == 0) {
	obj261_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj261_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj261_onTap_activeActionGroupIndex = -1;
		$("#obj261").trigger("obj261_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 261) {
				console.warn("de-queueing event obj261." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj261").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj261_onTap_activeActionGroupIndex = 1;
	


//	action: show 
//	selector: #obj296
(function(){
	window.obj261_onTap_runningActionsCount = obj261_onTap_runningActionsCount + 1;


	var selector = "#obj296";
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
					window.obj261_onTap_runningActionsCount = window.obj261_onTap_runningActionsCount - 1;

if (window.obj261_onTap_runningActionsCount < 0) {
	window.obj261_onTap_runningActionsCount = 0;
} else if (window.obj261_onTap_runningActionsCount == 0) {
	obj261_onTap_actionGroup2();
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
				window.obj261_onTap_runningActionsCount = window.obj261_onTap_runningActionsCount - 1;

if (window.obj261_onTap_runningActionsCount < 0) {
	window.obj261_onTap_runningActionsCount = 0;
} else if (window.obj261_onTap_runningActionsCount == 0) {
	obj261_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj261_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj261_onTap_activeActionGroupIndex = -1;
		$("#obj261").trigger("obj261_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 261) {
				console.warn("de-queueing event obj261." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj261").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj261_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj273
(function(){
	window.obj261_onTap_runningActionsCount = obj261_onTap_runningActionsCount + 1;


	var selector = "#obj273";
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
					window.obj261_onTap_runningActionsCount = window.obj261_onTap_runningActionsCount - 1;

if (window.obj261_onTap_runningActionsCount < 0) {
	window.obj261_onTap_runningActionsCount = 0;
} else if (window.obj261_onTap_runningActionsCount == 0) {
	obj261_onTap_actionGroup3();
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
				window.obj261_onTap_runningActionsCount = window.obj261_onTap_runningActionsCount - 1;

if (window.obj261_onTap_runningActionsCount < 0) {
	window.obj261_onTap_runningActionsCount = 0;
} else if (window.obj261_onTap_runningActionsCount == 0) {
	obj261_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj261_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj261_onTap_activeActionGroupIndex = -1;
		$("#obj261").trigger("obj261_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 261) {
				console.warn("de-queueing event obj261." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj261").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj261_onTap_activeActionGroupIndex = 3;
	

//	action: hide
//	selector: obj#obj261 
hide_266();
function hide_266() {
	var selector = "#obj261";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj261_onTap_runningActionsCount = obj261_onTap_runningActionsCount + 1;

	
	var animationType = "fadeOut";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj261_onTap_runningActionsCount = window.obj261_onTap_runningActionsCount - 1;

if (window.obj261_onTap_runningActionsCount < 0) {
	window.obj261_onTap_runningActionsCount = 0;
} else if (window.obj261_onTap_runningActionsCount == 0) {
	obj261_onTap_actionGroup4();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_266(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj261_onTap_runningActionsCount = window.obj261_onTap_runningActionsCount - 1;

if (window.obj261_onTap_runningActionsCount < 0) {
	window.obj261_onTap_runningActionsCount = 0;
} else if (window.obj261_onTap_runningActionsCount == 0) {
	obj261_onTap_actionGroup4();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj261_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj261_onTap_activeActionGroupIndex = -1;
		$("#obj261").trigger("obj261_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 261) {
				console.warn("de-queueing event obj261." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj261").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj261_onTap_activeActionGroupIndex = 4;
	














































};
obj287_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj287_onTap_activeActionGroupIndex = -1;
		$("#obj287").trigger("obj287_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 287) {
				console.warn("de-queueing event obj287." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj287").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj287_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj294 
hide_290();
function hide_290() {
	var selector = "#obj294";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj287_onTap_runningActionsCount = obj287_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj287_onTap_runningActionsCount = window.obj287_onTap_runningActionsCount - 1;

if (window.obj287_onTap_runningActionsCount < 0) {
	window.obj287_onTap_runningActionsCount = 0;
} else if (window.obj287_onTap_runningActionsCount == 0) {
	obj287_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_290(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj287_onTap_runningActionsCount = window.obj287_onTap_runningActionsCount - 1;

if (window.obj287_onTap_runningActionsCount < 0) {
	window.obj287_onTap_runningActionsCount = 0;
} else if (window.obj287_onTap_runningActionsCount == 0) {
	obj287_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj287 
hide_291();
function hide_291() {
	var selector = "#obj287";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj287_onTap_runningActionsCount = obj287_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj287_onTap_runningActionsCount = window.obj287_onTap_runningActionsCount - 1;

if (window.obj287_onTap_runningActionsCount < 0) {
	window.obj287_onTap_runningActionsCount = 0;
} else if (window.obj287_onTap_runningActionsCount == 0) {
	obj287_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_291(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj287_onTap_runningActionsCount = window.obj287_onTap_runningActionsCount - 1;

if (window.obj287_onTap_runningActionsCount < 0) {
	window.obj287_onTap_runningActionsCount = 0;
} else if (window.obj287_onTap_runningActionsCount == 0) {
	obj287_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj281
(function(){
	window.obj287_onTap_runningActionsCount = obj287_onTap_runningActionsCount + 1;


	var selector = "#obj281";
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
					window.obj287_onTap_runningActionsCount = window.obj287_onTap_runningActionsCount - 1;

if (window.obj287_onTap_runningActionsCount < 0) {
	window.obj287_onTap_runningActionsCount = 0;
} else if (window.obj287_onTap_runningActionsCount == 0) {
	obj287_onTap_actionGroup1();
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
				window.obj287_onTap_runningActionsCount = window.obj287_onTap_runningActionsCount - 1;

if (window.obj287_onTap_runningActionsCount < 0) {
	window.obj287_onTap_runningActionsCount = 0;
} else if (window.obj287_onTap_runningActionsCount == 0) {
	obj287_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj294 
stopMovie_289();
function stopMovie_289() {
	window.obj287_onTap_runningActionsCount = obj287_onTap_runningActionsCount + 1;

	var myVideo = $("#obj294")[0];
	myVideo.pause();
	window.obj287_onTap_runningActionsCount = window.obj287_onTap_runningActionsCount - 1;

if (window.obj287_onTap_runningActionsCount < 0) {
	window.obj287_onTap_runningActionsCount = 0;
} else if (window.obj287_onTap_runningActionsCount == 0) {
	obj287_onTap_actionGroup1();
}
}




































};
obj287_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj287_onTap_activeActionGroupIndex = -1;
		$("#obj287").trigger("obj287_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 287) {
				console.warn("de-queueing event obj287." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj287").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj287_onTap_activeActionGroupIndex = 1;
	














































};
obj267_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj267_onTap_activeActionGroupIndex = -1;
		$("#obj267").trigger("obj267_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 267) {
				console.warn("de-queueing event obj267." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj267").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj267_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_269();
function goToPage_269() {
	window.obj267_onTap_runningActionsCount = obj267_onTap_runningActionsCount + 1;

	$("#anchor43")[0].click();
	window.obj267_onTap_runningActionsCount = window.obj267_onTap_runningActionsCount - 1;

if (window.obj267_onTap_runningActionsCount < 0) {
	window.obj267_onTap_runningActionsCount = 0;
} else if (window.obj267_onTap_runningActionsCount == 0) {
	obj267_onTap_actionGroup1();
}
}













































};
obj267_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj267_onTap_activeActionGroupIndex = -1;
		$("#obj267").trigger("obj267_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 267) {
				console.warn("de-queueing event obj267." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj267").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj267_onTap_activeActionGroupIndex = 1;
	














































};
obj270_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj270_onTap_activeActionGroupIndex = -1;
		$("#obj270").trigger("obj270_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 270) {
				console.warn("de-queueing event obj270." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj270").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj270_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_272();
function goToPage_272() {
	window.obj270_onTap_runningActionsCount = obj270_onTap_runningActionsCount + 1;

	$("#anchor44")[0].click();
	window.obj270_onTap_runningActionsCount = window.obj270_onTap_runningActionsCount - 1;

if (window.obj270_onTap_runningActionsCount < 0) {
	window.obj270_onTap_runningActionsCount = 0;
} else if (window.obj270_onTap_runningActionsCount == 0) {
	obj270_onTap_actionGroup1();
}
}













































};
obj270_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj270_onTap_activeActionGroupIndex = -1;
		$("#obj270").trigger("obj270_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 270) {
				console.warn("de-queueing event obj270." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj270").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj270_onTap_activeActionGroupIndex = 1;
	














































};
obj273_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj273_onTap_activeActionGroupIndex = -1;
		$("#obj273").trigger("obj273_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 273) {
				console.warn("de-queueing event obj273." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj273").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj273_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj296 
hide_275();
function hide_275() {
	var selector = "#obj296";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj273_onTap_runningActionsCount = obj273_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj273_onTap_runningActionsCount = window.obj273_onTap_runningActionsCount - 1;

if (window.obj273_onTap_runningActionsCount < 0) {
	window.obj273_onTap_runningActionsCount = 0;
} else if (window.obj273_onTap_runningActionsCount == 0) {
	obj273_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_275(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj273_onTap_runningActionsCount = window.obj273_onTap_runningActionsCount - 1;

if (window.obj273_onTap_runningActionsCount < 0) {
	window.obj273_onTap_runningActionsCount = 0;
} else if (window.obj273_onTap_runningActionsCount == 0) {
	obj273_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj273_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj273_onTap_activeActionGroupIndex = -1;
		$("#obj273").trigger("obj273_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 273) {
				console.warn("de-queueing event obj273." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj273").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj273_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj273 
hide_277();
function hide_277() {
	var selector = "#obj273";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj273_onTap_runningActionsCount = obj273_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj273_onTap_runningActionsCount = window.obj273_onTap_runningActionsCount - 1;

if (window.obj273_onTap_runningActionsCount < 0) {
	window.obj273_onTap_runningActionsCount = 0;
} else if (window.obj273_onTap_runningActionsCount == 0) {
	obj273_onTap_actionGroup2();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_277(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj273_onTap_runningActionsCount = window.obj273_onTap_runningActionsCount - 1;

if (window.obj273_onTap_runningActionsCount < 0) {
	window.obj273_onTap_runningActionsCount = 0;
} else if (window.obj273_onTap_runningActionsCount == 0) {
	obj273_onTap_actionGroup2();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj279
(function(){
	window.obj273_onTap_runningActionsCount = obj273_onTap_runningActionsCount + 1;


	var selector = "#obj279";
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
					window.obj273_onTap_runningActionsCount = window.obj273_onTap_runningActionsCount - 1;

if (window.obj273_onTap_runningActionsCount < 0) {
	window.obj273_onTap_runningActionsCount = 0;
} else if (window.obj273_onTap_runningActionsCount == 0) {
	obj273_onTap_actionGroup2();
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
				window.obj273_onTap_runningActionsCount = window.obj273_onTap_runningActionsCount - 1;

if (window.obj273_onTap_runningActionsCount < 0) {
	window.obj273_onTap_runningActionsCount = 0;
} else if (window.obj273_onTap_runningActionsCount == 0) {
	obj273_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj273_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj273_onTap_activeActionGroupIndex = -1;
		$("#obj273").trigger("obj273_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 273) {
				console.warn("de-queueing event obj273." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj273").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj273_onTap_activeActionGroupIndex = 2;
	


//	action: show 
//	selector: #obj261
(function(){
	window.obj273_onTap_runningActionsCount = obj273_onTap_runningActionsCount + 1;


	var selector = "#obj261";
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
					window.obj273_onTap_runningActionsCount = window.obj273_onTap_runningActionsCount - 1;

if (window.obj273_onTap_runningActionsCount < 0) {
	window.obj273_onTap_runningActionsCount = 0;
} else if (window.obj273_onTap_runningActionsCount == 0) {
	obj273_onTap_actionGroup3();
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
				window.obj273_onTap_runningActionsCount = window.obj273_onTap_runningActionsCount - 1;

if (window.obj273_onTap_runningActionsCount < 0) {
	window.obj273_onTap_runningActionsCount = 0;
} else if (window.obj273_onTap_runningActionsCount == 0) {
	obj273_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj273_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj273_onTap_activeActionGroupIndex = -1;
		$("#obj273").trigger("obj273_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 273) {
				console.warn("de-queueing event obj273." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj273").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj273_onTap_activeActionGroupIndex = 3;
	














































};
obj281_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj281_onTap_activeActionGroupIndex = -1;
		$("#obj281").trigger("obj281_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 281) {
				console.warn("de-queueing event obj281." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj281").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj281_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj294
(function(){
	window.obj281_onTap_runningActionsCount = obj281_onTap_runningActionsCount + 1;


	var selector = "#obj294";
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
					window.obj281_onTap_runningActionsCount = window.obj281_onTap_runningActionsCount - 1;

if (window.obj281_onTap_runningActionsCount < 0) {
	window.obj281_onTap_runningActionsCount = 0;
} else if (window.obj281_onTap_runningActionsCount == 0) {
	obj281_onTap_actionGroup1();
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
				window.obj281_onTap_runningActionsCount = window.obj281_onTap_runningActionsCount - 1;

if (window.obj281_onTap_runningActionsCount < 0) {
	window.obj281_onTap_runningActionsCount = 0;
} else if (window.obj281_onTap_runningActionsCount == 0) {
	obj281_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj281_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj281_onTap_activeActionGroupIndex = -1;
		$("#obj281").trigger("obj281_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 281) {
				console.warn("de-queueing event obj281." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj281").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj281_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj294 
playMovie_284();
function playMovie_284() {
	window.obj281_onTap_runningActionsCount = obj281_onTap_runningActionsCount + 1;

	var myVideo = $("#obj294")[0];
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
		    window.obj281_onTap_runningActionsCount = window.obj281_onTap_runningActionsCount - 1;

if (window.obj281_onTap_runningActionsCount < 0) {
	window.obj281_onTap_runningActionsCount = 0;
} else if (window.obj281_onTap_runningActionsCount == 0) {
	obj281_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj281_onTap_runningActionsCount = window.obj281_onTap_runningActionsCount - 1;

if (window.obj281_onTap_runningActionsCount < 0) {
	window.obj281_onTap_runningActionsCount = 0;
} else if (window.obj281_onTap_runningActionsCount == 0) {
	obj281_onTap_actionGroup2();
}
	}
}






































};
obj281_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj281_onTap_activeActionGroupIndex = -1;
		$("#obj281").trigger("obj281_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 281) {
				console.warn("de-queueing event obj281." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj281").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj281_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj281 
hide_285();
function hide_285() {
	var selector = "#obj281";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj281_onTap_runningActionsCount = obj281_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj281_onTap_runningActionsCount = window.obj281_onTap_runningActionsCount - 1;

if (window.obj281_onTap_runningActionsCount < 0) {
	window.obj281_onTap_runningActionsCount = 0;
} else if (window.obj281_onTap_runningActionsCount == 0) {
	obj281_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_285(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj281_onTap_runningActionsCount = window.obj281_onTap_runningActionsCount - 1;

if (window.obj281_onTap_runningActionsCount < 0) {
	window.obj281_onTap_runningActionsCount = 0;
} else if (window.obj281_onTap_runningActionsCount == 0) {
	obj281_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj281_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj281_onTap_activeActionGroupIndex = -1;
		$("#obj281").trigger("obj281_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 281) {
				console.warn("de-queueing event obj281." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj281").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj281_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj287
(function(){
	window.obj281_onTap_runningActionsCount = obj281_onTap_runningActionsCount + 1;


	var selector = "#obj287";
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
					window.obj281_onTap_runningActionsCount = window.obj281_onTap_runningActionsCount - 1;

if (window.obj281_onTap_runningActionsCount < 0) {
	window.obj281_onTap_runningActionsCount = 0;
} else if (window.obj281_onTap_runningActionsCount == 0) {
	obj281_onTap_actionGroup4();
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
				window.obj281_onTap_runningActionsCount = window.obj281_onTap_runningActionsCount - 1;

if (window.obj281_onTap_runningActionsCount < 0) {
	window.obj281_onTap_runningActionsCount = 0;
} else if (window.obj281_onTap_runningActionsCount == 0) {
	obj281_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj281_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj281_onTap_activeActionGroupIndex = -1;
		$("#obj281").trigger("obj281_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 281) {
				console.warn("de-queueing event obj281." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj281").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj281_onTap_activeActionGroupIndex = 4;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		




































































































/*
 *
 *   obj1289: Event Touch Down
 *
 */

$("#obj1289").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1289_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1289_onTap is still running");
	return;
}
var obj1289_onTap_runningActionsCount = 0;
var obj1289_onTap_loopCount = 0;
obj1289_onTap_actionGroup0();
});


















/*
 *
 *   obj255: Event Touch Down
 *
 */

$("#obj255").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj255_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj255_onTap is still running");
	return;
}
var obj255_onTap_runningActionsCount = 0;
var obj255_onTap_loopCount = 0;
obj255_onTap_actionGroup0();
});


















/*
 *
 *   obj261: Event Touch Down
 *
 */

$("#obj261").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj261_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj261_onTap is still running");
	return;
}
var obj261_onTap_runningActionsCount = 0;
var obj261_onTap_loopCount = 0;
obj261_onTap_actionGroup0();
});





































/*
 *
 *   obj287: Event Touch Down
 *
 */

$("#obj287").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj287_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj287_onTap is still running");
	return;
}
var obj287_onTap_runningActionsCount = 0;
var obj287_onTap_loopCount = 0;
obj287_onTap_actionGroup0();
});


















/*
 *
 *   obj267: Event Touch Down
 *
 */

$("#obj267").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj267_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj267_onTap is still running");
	return;
}
var obj267_onTap_runningActionsCount = 0;
var obj267_onTap_loopCount = 0;
obj267_onTap_actionGroup0();
});


















/*
 *
 *   obj270: Event Touch Down
 *
 */

$("#obj270").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj270_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj270_onTap is still running");
	return;
}
var obj270_onTap_runningActionsCount = 0;
var obj270_onTap_loopCount = 0;
obj270_onTap_actionGroup0();
});


















/*
 *
 *   obj273: Event Touch Down
 *
 */

$("#obj273").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj273_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj273_onTap is still running");
	return;
}
var obj273_onTap_runningActionsCount = 0;
var obj273_onTap_loopCount = 0;
obj273_onTap_actionGroup0();
});


















/*
 *
 *   obj281: Event Touch Down
 *
 */

$("#obj281").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj281_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj281_onTap is still running");
	return;
}
var obj281_onTap_runningActionsCount = 0;
var obj281_onTap_loopCount = 0;
obj281_onTap_actionGroup0();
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
	
$("#obj1341").trigger('SCEventShow');
$("#obj279").trigger('SCEventShow');
$("#obj250").trigger('SCEventShow');
$("#obj1289").trigger('SCEventShow');
$("#obj255").trigger('SCEventShow');
$("#obj261").trigger('SCEventShow');
$("#obj258").trigger('SCEventShow');
$("#obj267").trigger('SCEventShow');
$("#obj270").trigger('SCEventShow');
$("#obj281").trigger('SCEventShow');
	

});