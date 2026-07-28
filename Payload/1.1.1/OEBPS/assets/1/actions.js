pubcoder.projectID = pubcoder.projectID || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.id = pubcoder.project.id || "D66DF1AE9383F146A594837259DDF8E7";
pubcoder.project.title = pubcoder.project.title || "Occupation ";
pubcoder.page.id = pubcoder.page.id || 1222;
pubcoder.page.title = pubcoder.page.title || "1";
pubcoder.page.number = pubcoder.page.number || 1;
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
var obj1240_onTap_activeActionGroupIndex = -1;
var obj1240_onTap_runningActionsCount = 0;
var obj1240_onTap_loopCount = 0;
var obj1249_onTap_activeActionGroupIndex = -1;
var obj1249_onTap_runningActionsCount = 0;
var obj1249_onTap_loopCount = 0;
var obj1246_onTap_activeActionGroupIndex = -1;
var obj1246_onTap_runningActionsCount = 0;
var obj1246_onTap_loopCount = 0;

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
		
obj1240_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1240_onTap_activeActionGroupIndex = -1;
		$("#obj1240").trigger("obj1240_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1240) {
				console.warn("de-queueing event obj1240." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1240").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1240_onTap_activeActionGroupIndex = 0;
	


//	action: show 
//	selector: #obj1256
(function(){
	window.obj1240_onTap_runningActionsCount = obj1240_onTap_runningActionsCount + 1;


	var selector = "#obj1256";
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
					window.obj1240_onTap_runningActionsCount = window.obj1240_onTap_runningActionsCount - 1;

if (window.obj1240_onTap_runningActionsCount < 0) {
	window.obj1240_onTap_runningActionsCount = 0;
} else if (window.obj1240_onTap_runningActionsCount == 0) {
	obj1240_onTap_actionGroup1();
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
				window.obj1240_onTap_runningActionsCount = window.obj1240_onTap_runningActionsCount - 1;

if (window.obj1240_onTap_runningActionsCount < 0) {
	window.obj1240_onTap_runningActionsCount = 0;
} else if (window.obj1240_onTap_runningActionsCount == 0) {
	obj1240_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1240_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1240_onTap_activeActionGroupIndex = -1;
		$("#obj1240").trigger("obj1240_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1240) {
				console.warn("de-queueing event obj1240." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1240").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1240_onTap_activeActionGroupIndex = 1;
	







//	action: playMovie
//	target: obj1256 
playMovie_1243();
function playMovie_1243() {
	window.obj1240_onTap_runningActionsCount = obj1240_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1256")[0];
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
		    window.obj1240_onTap_runningActionsCount = window.obj1240_onTap_runningActionsCount - 1;

if (window.obj1240_onTap_runningActionsCount < 0) {
	window.obj1240_onTap_runningActionsCount = 0;
} else if (window.obj1240_onTap_runningActionsCount == 0) {
	obj1240_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1240_onTap_runningActionsCount = window.obj1240_onTap_runningActionsCount - 1;

if (window.obj1240_onTap_runningActionsCount < 0) {
	window.obj1240_onTap_runningActionsCount = 0;
} else if (window.obj1240_onTap_runningActionsCount == 0) {
	obj1240_onTap_actionGroup2();
}
	}
}






































};
obj1240_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1240_onTap_activeActionGroupIndex = -1;
		$("#obj1240").trigger("obj1240_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1240) {
				console.warn("de-queueing event obj1240." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1240").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1240_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1240 
hide_1244();
function hide_1244() {
	var selector = "#obj1240";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1240_onTap_runningActionsCount = obj1240_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1240_onTap_runningActionsCount = window.obj1240_onTap_runningActionsCount - 1;

if (window.obj1240_onTap_runningActionsCount < 0) {
	window.obj1240_onTap_runningActionsCount = 0;
} else if (window.obj1240_onTap_runningActionsCount == 0) {
	obj1240_onTap_actionGroup3();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1244(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1240_onTap_runningActionsCount = window.obj1240_onTap_runningActionsCount - 1;

if (window.obj1240_onTap_runningActionsCount < 0) {
	window.obj1240_onTap_runningActionsCount = 0;
} else if (window.obj1240_onTap_runningActionsCount == 0) {
	obj1240_onTap_actionGroup3();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}












































};
obj1240_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1240_onTap_activeActionGroupIndex = -1;
		$("#obj1240").trigger("obj1240_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1240) {
				console.warn("de-queueing event obj1240." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1240").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1240_onTap_activeActionGroupIndex = 3;
	


//	action: show 
//	selector: #obj1249
(function(){
	window.obj1240_onTap_runningActionsCount = obj1240_onTap_runningActionsCount + 1;


	var selector = "#obj1249";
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
					window.obj1240_onTap_runningActionsCount = window.obj1240_onTap_runningActionsCount - 1;

if (window.obj1240_onTap_runningActionsCount < 0) {
	window.obj1240_onTap_runningActionsCount = 0;
} else if (window.obj1240_onTap_runningActionsCount == 0) {
	obj1240_onTap_actionGroup4();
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
				window.obj1240_onTap_runningActionsCount = window.obj1240_onTap_runningActionsCount - 1;

if (window.obj1240_onTap_runningActionsCount < 0) {
	window.obj1240_onTap_runningActionsCount = 0;
} else if (window.obj1240_onTap_runningActionsCount == 0) {
	obj1240_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();











































};
obj1240_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1240_onTap_activeActionGroupIndex = -1;
		$("#obj1240").trigger("obj1240_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1240) {
				console.warn("de-queueing event obj1240." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1240").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1240_onTap_activeActionGroupIndex = 4;
	














































};
obj1249_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1249_onTap_activeActionGroupIndex = -1;
		$("#obj1249").trigger("obj1249_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1249) {
				console.warn("de-queueing event obj1249." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1249").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1249_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1256 
hide_1252();
function hide_1252() {
	var selector = "#obj1256";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1249_onTap_runningActionsCount = obj1249_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1249_onTap_runningActionsCount = window.obj1249_onTap_runningActionsCount - 1;

if (window.obj1249_onTap_runningActionsCount < 0) {
	window.obj1249_onTap_runningActionsCount = 0;
} else if (window.obj1249_onTap_runningActionsCount == 0) {
	obj1249_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1252(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1249_onTap_runningActionsCount = window.obj1249_onTap_runningActionsCount - 1;

if (window.obj1249_onTap_runningActionsCount < 0) {
	window.obj1249_onTap_runningActionsCount = 0;
} else if (window.obj1249_onTap_runningActionsCount == 0) {
	obj1249_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: hide
//	selector: obj#obj1249 
hide_1253();
function hide_1253() {
	var selector = "#obj1249";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1249_onTap_runningActionsCount = obj1249_onTap_runningActionsCount + 1;

	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";

	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1249_onTap_runningActionsCount = window.obj1249_onTap_runningActionsCount - 1;

if (window.obj1249_onTap_runningActionsCount < 0) {
	window.obj1249_onTap_runningActionsCount = 0;
} else if (window.obj1249_onTap_runningActionsCount == 0) {
	obj1249_onTap_actionGroup1();
}
		}, 1);
		return;
	};

	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);

	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1253(), 100);
		return;
	}

	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1249_onTap_runningActionsCount = window.obj1249_onTap_runningActionsCount - 1;

if (window.obj1249_onTap_runningActionsCount < 0) {
	window.obj1249_onTap_runningActionsCount = 0;
} else if (window.obj1249_onTap_runningActionsCount == 0) {
	obj1249_onTap_actionGroup1();
}
	}, animationDurationMs);

	$(selector).addClass("animated " + animationType);

}
//	action: show 
//	selector: #obj1240
(function(){
	window.obj1249_onTap_runningActionsCount = obj1249_onTap_runningActionsCount + 1;


	var selector = "#obj1240";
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
					window.obj1249_onTap_runningActionsCount = window.obj1249_onTap_runningActionsCount - 1;

if (window.obj1249_onTap_runningActionsCount < 0) {
	window.obj1249_onTap_runningActionsCount = 0;
} else if (window.obj1249_onTap_runningActionsCount == 0) {
	obj1249_onTap_actionGroup1();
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
				window.obj1249_onTap_runningActionsCount = window.obj1249_onTap_runningActionsCount - 1;

if (window.obj1249_onTap_runningActionsCount < 0) {
	window.obj1249_onTap_runningActionsCount = 0;
} else if (window.obj1249_onTap_runningActionsCount == 0) {
	obj1249_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();






//	action: stopMovie 
//	target: obj1256 
stopMovie_1251();
function stopMovie_1251() {
	window.obj1249_onTap_runningActionsCount = obj1249_onTap_runningActionsCount + 1;

	var myVideo = $("#obj1256")[0];
	myVideo.pause();
	window.obj1249_onTap_runningActionsCount = window.obj1249_onTap_runningActionsCount - 1;

if (window.obj1249_onTap_runningActionsCount < 0) {
	window.obj1249_onTap_runningActionsCount = 0;
} else if (window.obj1249_onTap_runningActionsCount == 0) {
	obj1249_onTap_actionGroup1();
}
}




































};
obj1249_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1249_onTap_activeActionGroupIndex = -1;
		$("#obj1249").trigger("obj1249_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1249) {
				console.warn("de-queueing event obj1249." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1249").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1249_onTap_activeActionGroupIndex = 1;
	














































};
obj1246_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1246_onTap_activeActionGroupIndex = -1;
		$("#obj1246").trigger("obj1246_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1246) {
				console.warn("de-queueing event obj1246." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1246").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1246_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1248();
function goToPage_1248() {
	window.obj1246_onTap_runningActionsCount = obj1246_onTap_runningActionsCount + 1;

	$("#anchor16")[0].click();
	window.obj1246_onTap_runningActionsCount = window.obj1246_onTap_runningActionsCount - 1;

if (window.obj1246_onTap_runningActionsCount < 0) {
	window.obj1246_onTap_runningActionsCount = 0;
} else if (window.obj1246_onTap_runningActionsCount == 0) {
	obj1246_onTap_actionGroup1();
}
}













































};
obj1246_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1246_onTap_activeActionGroupIndex = -1;
		$("#obj1246").trigger("obj1246_onTap_ended");
		

		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1246) {
				console.warn("de-queueing event obj1246." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1246").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1246_onTap_activeActionGroupIndex = 1;
	














































};
		

		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		















































































































































































































































































/*
 *
 *   obj1240: Event Touch Down
 *
 */

$("#obj1240").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1240_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1240_onTap is still running");
	return;
}
var obj1240_onTap_runningActionsCount = 0;
var obj1240_onTap_loopCount = 0;
obj1240_onTap_actionGroup0();
});





































/*
 *
 *   obj1249: Event Touch Down
 *
 */

$("#obj1249").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1249_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1249_onTap is still running");
	return;
}
var obj1249_onTap_runningActionsCount = 0;
var obj1249_onTap_loopCount = 0;
obj1249_onTap_actionGroup0();
});


















/*
 *
 *   obj1246: Event Touch Down
 *
 */

$("#obj1246").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();

	if (window.obj1246_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1246_onTap is still running");
	return;
}
var obj1246_onTap_runningActionsCount = 0;
var obj1246_onTap_loopCount = 0;
obj1246_onTap_actionGroup0();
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
	
$("#obj1415").trigger('SCEventShow');
$("#obj1413").trigger('SCEventShow');
$("#obj1231").trigger('SCEventShow');
$("#obj1258").trigger('SCEventShow');
$("#obj1410").trigger('SCEventShow');
$("#obj1419").trigger('SCEventShow');
$("#obj1421").trigger('SCEventShow');
$("#obj1417").trigger('SCEventShow');
$("#obj1423").trigger('SCEventShow');
$("#obj1425").trigger('SCEventShow');
$("#obj1229").trigger('SCEventShow');
$("#obj1233").trigger('SCEventShow');
$("#obj1235").trigger('SCEventShow');
$("#obj1240").trigger('SCEventShow');
$("#obj1237").trigger('SCEventShow');
$("#obj1246").trigger('SCEventShow');
	

});